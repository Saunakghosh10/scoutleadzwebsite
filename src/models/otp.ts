import { query } from '@/lib/db';
import 'server-only';

// OTP verification type definition
export interface OTPVerification {
  id?: number;
  phone_number: string;
  otp_code: string;
  expires_at: Date;
  created_at?: Date;
  verified?: boolean;
}

// Function to create a new OTP verification record
export async function createOTP(phoneNumber: string, otpCode: string, expiresInMinutes = 10) {
  try {
    // Calculate expiry time
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + expiresInMinutes);
    
    // Delete any existing OTP for this phone number
    await query(
      'DELETE FROM otp_verifications WHERE phone_number = $1',
      [phoneNumber]
    );
    
    // Create a new OTP record
    const result = await query(
      `INSERT INTO otp_verifications (phone_number, otp_code, expires_at, created_at, verified) 
       VALUES ($1, $2, $3, NOW(), false) 
       RETURNING id, phone_number, otp_code, expires_at, created_at, verified`,
      [phoneNumber, otpCode, expiresAt]
    );
    
    return result.rows[0];
  } catch (error) {
    console.error('Error creating OTP verification:', error);
    throw error;
  }
}

// Function to verify an OTP
export async function verifyOTP(phoneNumber: string, otpCode: string) {
  try {
    // Get the latest OTP for the phone number
    const result = await query(
      `SELECT * FROM otp_verifications 
       WHERE phone_number = $1 AND otp_code = $2 AND expires_at > NOW() AND verified = false
       ORDER BY created_at DESC LIMIT 1`,
      [phoneNumber, otpCode]
    );
    
    if (result.rows.length === 0) {
      return null; // No valid OTP found
    }
    
    // Mark the OTP as verified
    const verifiedResult = await query(
      `UPDATE otp_verifications 
       SET verified = true 
       WHERE id = $1 
       RETURNING id, phone_number, otp_code, expires_at, created_at, verified`,
      [result.rows[0].id]
    );
    
    return verifiedResult.rows[0];
  } catch (error) {
    console.error('Error verifying OTP:', error);
    throw error;
  }
}

// Function to check if a phone number is verified
export async function isPhoneNumberVerified(phoneNumber: string) {
  try {
    const result = await query(
      `SELECT EXISTS(
        SELECT 1 FROM otp_verifications 
        WHERE phone_number = $1 AND verified = true
        LIMIT 1
      ) as is_verified`,
      [phoneNumber]
    );
    
    return result.rows[0].is_verified;
  } catch (error) {
    console.error('Error checking phone verification status:', error);
    throw error;
  }
}

// Export the OTP functions
export default {
  createOTP,
  verifyOTP,
  isPhoneNumberVerified
}; 