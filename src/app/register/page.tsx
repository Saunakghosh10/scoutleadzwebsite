'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Icon } from "@iconify/react";
import PhoneVerification from './components/PhoneVerification';
import OTPVerification from './components/OTPVerification';
import GoalSelection from './components/GoalSelection';
import RequirementSubmission from './components/RequirementSubmission';
import BusinessDetails from './components/BusinessDetails';
import LogoUpload from './components/LogoUpload';
import AccountSetup from './components/AccountSetup';
import Congratulations from './components/Congratulations';

// Loading fallback component
function RegisterLoading() {
  return (
    <div className="w-full max-w-md bg-white rounded-lg p-6 flex justify-center">
      <p>Loading...</p>
    </div>
  );
}

// Component with search params
function RegisterForm() {
  const searchParams = useSearchParams();
  
  // Check if we should show the final step directly (from auth redirect)
  const showFinalStep = searchParams.get('step') === 'finalStep';
  // Get the name parameter if it exists
  const urlUserName = searchParams.get('name') || '';
  
  const [step, setStep] = useState(showFinalStep ? 7 : 1);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [userGoal, setUserGoal] = useState(showFinalStep ? 'client' : '');
  const [userName, setUserName] = useState(urlUserName || '');
  const [companyDetails, setCompanyDetails] = useState<{
    company_name: string;
    website: string;
    offerings: string;
    industry: string;
  } | null>(null);
  const [requirementDetails, setRequirementDetails] = useState<{
    requirement_description: string;
    budget: string;
  } | null>(null);
  
  // Function to handle step changes
  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  
  // Function to handle phone number submission
  const handlePhoneSubmit = (phone: string) => {
    setPhoneNumber(phone);
    nextStep();
  };
  
  // Function to handle OTP verification completion
  const handleOTPVerification = () => {
    // If OTP verification is successful, move to the next step
    nextStep();
  };
  
  // Function to handle goal selection
  const handleGoalSubmit = (goal: string) => {
    setUserGoal(goal);
    nextStep();
  };
  
  // Function to handle business details submission
  const handleBusinessDetails = (details: {
    company_name: string;
    website: string;
    offerings: string;
    industry: string;
  }) => {
    setCompanyDetails(details);
    nextStep();
  };
  
  // Function to handle requirement submission
  const handleRequirementSubmission = (details: {
    requirement_description: string;
    budget: string;
  }) => {
    setRequirementDetails(details);
    nextStep();
  };
  
  // Function to handle account setup completion
  const handleAccountSetup = async (fullName: string) => {
    setUserName(fullName);
    
    try {
      // Just move to next step since registration is already handled in AccountSetup
      nextStep();
    } catch (error) {
      console.error('Error in account setup:', error);
    }
  };
  
  // Determine if we should show the congratulations page
  const showCongratulations = 
    (step === 7 && userGoal === 'client') || 
    (step === 8 && userGoal === 'vendor') || 
    showFinalStep;
  
  return (
    <div className="w-full max-w-md">
      {/* Back button - hide on congratulations page */}
      {step > 1 && step < 8 && !showFinalStep && (
        <button 
          onClick={prevStep}
          className="mb-6 flex items-center text-gray-600 hover:text-blue-500"
        >
          <Icon icon="mdi:arrow-left" className="mr-2" width={20} />
          Back
        </button>
      )}
      
      {/* Registration steps */}
      {step === 1 && <PhoneVerification onNext={handlePhoneSubmit} />}
      {step === 2 && <OTPVerification onNext={handleOTPVerification} phoneNumber={phoneNumber} />}
      {step === 3 && <GoalSelection onNext={handleGoalSubmit} />}
      {step === 4 && userGoal === 'vendor' && <RequirementSubmission onNext={handleRequirementSubmission} />}
      {step === 4 && userGoal === 'client' && <BusinessDetails onNext={handleBusinessDetails} userGoal={userGoal} />}
      {step === 5 && userGoal === 'vendor' && <BusinessDetails onNext={handleBusinessDetails} userGoal={userGoal} />}
      {step === 5 && userGoal === 'client' && <LogoUpload onNext={nextStep} onSkip={nextStep} />}
      {step === 6 && userGoal === 'vendor' && <LogoUpload onNext={nextStep} onSkip={nextStep} />}
      {step === 6 && userGoal === 'client' && 
        <AccountSetup 
          onComplete={handleAccountSetup} 
          handleUserName={setUserName} 
          nextStep={nextStep}
          companyDetails={companyDetails}
          phoneNumber={phoneNumber}
        />
      }
      {step === 7 && userGoal === 'vendor' && 
        <AccountSetup 
          onComplete={handleAccountSetup} 
          handleUserName={setUserName} 
          nextStep={nextStep}
          companyDetails={companyDetails}
          requirementDetails={requirementDetails}
          phoneNumber={phoneNumber}
        />
      }
      
      {/* Only show one Congratulations component */}
      {showCongratulations && <Congratulations userName={userName} />}
    </div>
  );
}

// Main register page component with suspense boundary
export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <Suspense fallback={<RegisterLoading />}>
        <RegisterForm />
      </Suspense>
    </div>
  );
}