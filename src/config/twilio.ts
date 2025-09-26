// This file centralizes Twilio configuration and ensures environment variables are loaded correctly

// Default values are only used for fallback if environment variables are not set
// In production, these should always come from actual environment variables
const accountSidFromEnv = process.env.TWILIO_ACCOUNT_SID;
const authTokenFromEnv = process.env.TWILIO_AUTH_TOKEN;
const phoneNumberFromEnv = process.env.TWILIO_PHONE_NUMBER;
const mockModeFromEnv = process.env.MOCK_OTP_VERIFICATION;

console.log('[TWILIO CONFIG] Environment variables loaded:', {
  accountSid: accountSidFromEnv ? 'SET' : 'NOT SET',
  authToken: authTokenFromEnv ? 'SET' : 'NOT SET',
  phoneNumber: phoneNumberFromEnv ? 'SET' : 'NOT SET',
  mockMode: mockModeFromEnv
});

export const twilioConfig = {
  accountSid: accountSidFromEnv,
  authToken: authTokenFromEnv,
  phoneNumber: phoneNumberFromEnv,
  mockMode: mockModeFromEnv === 'true'
};

if (!accountSidFromEnv || !authTokenFromEnv || !phoneNumberFromEnv) {
  console.warn('[TWILIO CONFIG] WARNING: Using fallback Twilio credentials. These may be demo/test values and may not work for real SMS sending.');
  console.warn('[TWILIO CONFIG] Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER environment variables.');
}

// Validate the configuration
if (!twilioConfig.accountSid || !twilioConfig.authToken || !twilioConfig.phoneNumber) {
  console.error('[TWILIO CONFIG] ERROR: Twilio configuration is incomplete. OTP functionality will not work correctly.');
} else {
  console.log('[TWILIO CONFIG] Configuration loaded successfully');
}

export default twilioConfig; 