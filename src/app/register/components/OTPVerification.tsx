'use client';

import { useState, useRef, useEffect } from 'react';
import { Icon } from "@iconify/react";

interface OTPVerificationProps {
  onNext: () => void;
  phoneNumber?: string;
}

export default function OTPVerification({ onNext, phoneNumber }: OTPVerificationProps) {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(60); // 60 second countdown for resend
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  
  // Initialize refs array
  useEffect(() => {
    inputRefs.current = inputRefs.current.slice(0, 6);
  }, []);
  
  // Countdown for resend button
  useEffect(() => {
    if (countdown > 0 && !canResend) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0 && !canResend) {
      setCanResend(true);
    }
  }, [countdown, canResend]);
  
  const handleChange = (index: number, value: string) => {
    // Only allow numbers
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    // Take only the last character if multiple are pasted
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    
    // Move to next input if current one is filled
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };
  
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Move to previous input on backspace if current is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
  
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    
    // Check if pasted content is a number and has correct length
    if (!/^\d+$/.test(pastedData)) return;
    
    const digits = pastedData.slice(0, 6).split('');
    const newOtp = [...otp];
    
    digits.forEach((digit, index) => {
      if (index < 6) {
        newOtp[index] = digit;
      }
    });
    
    setOtp(newOtp);
    
    // Focus the next empty input or the last one if all filled
    const lastFilledIndex = Math.min(digits.length - 1, 5);
    if (lastFilledIndex < 5) {
      inputRefs.current[lastFilledIndex + 1]?.focus();
    } else {
      inputRefs.current[5]?.focus();
    }
  };
  
  const handleResendOTP = async () => {
    if (!canResend || !phoneNumber) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Call our API to resend the OTP
      const response = await fetch('/api/otp/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to resend verification code');
      }
      
      // Reset countdown and disable resend button
      setCountdown(60);
      setCanResend(false);
      setIsLoading(false);
    } catch (err: any) {
      setError(err.message || 'Failed to resend verification code. Please try again.');
      setIsLoading(false);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    // Check if all OTP digits are filled
    if (otp.some(digit => digit === '')) {
      setError('Please enter the complete verification code');
      return;
    }
    
    // Check if phone number is available
    if (!phoneNumber) {
      setError('Phone number is missing. Please go back and try again');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Combine OTP digits
      const otpString = otp.join('');
      
      // Call our API to verify the OTP
      const response = await fetch('/api/otp/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          phoneNumber, 
          otp: otpString
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        // Handle specific error messages from the API
        throw new Error(data.message || 'Invalid verification code');
      }
      
      // If successful, move to next step
      onNext();
    } catch (err: any) {
      // Provide specific guidance based on error
      let errorMessage = err.message || 'Verification failed. Please try again.';
      
      // Check for common errors and provide better guidance
      if (errorMessage.includes('Invalid OTP')) {
        errorMessage = 'The code you entered is incorrect. Please check and try again.';
      } else if (errorMessage.includes('expired')) {
        errorMessage = 'The verification code has expired. Please request a new code.';
      }
      
      setError(errorMessage);
      setIsLoading(false);
    }
  };
  
  return (
    <div className="bg-white rounded-lg p-6 w-full">
      <h1 className="text-2xl font-bold text-center mb-4">We have sent an OTP!</h1>
      <p className="text-gray-600 text-center mb-6">
        Please enter the 6-digit verification code sent to <br />
        <span className="font-semibold">{phoneNumber}</span>
      </p>
      
      <p className="text-xs text-gray-500 text-center mb-4">
        We've sent a verification code to your phone number.<br />
        If you don't receive it within 60 seconds, you can request a new code.
      </p>
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-500 rounded-md flex items-center">
          <Icon icon="mdi:alert-circle" className="mr-2" width={20} />
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="flex justify-center gap-2 mb-6">
          {[...Array(6)].map((_, index) => (
            <input
              key={index}
              ref={(el: HTMLInputElement | null): void => { inputRefs.current[index] = el }}
              type="text"
              maxLength={1}
              value={otp[index]}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              disabled={isLoading}
            />
          ))}
        </div>
        
        <div className="text-center mb-6">
          <p className="text-sm text-gray-600 mb-2">
            {canResend ? "Didn't receive the code?" : `Resend code in ${countdown}s`}
          </p>
          <button
            type="button"
            onClick={handleResendOTP}
            disabled={!canResend || isLoading}
            className={`text-blue-500 hover:text-blue-700 font-medium 
              ${(!canResend || isLoading) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Resend Code
          </button>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors
            ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isLoading ? 'Verifying...' : 'Next'}
        </button>
      </form>
    </div>
  );
}