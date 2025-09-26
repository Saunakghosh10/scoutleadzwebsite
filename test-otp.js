// Simple test script to check OTP functionality
const { createOTP, verifyOTP } = require('./src/models/otp.ts');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: './.env.local' });

async function testOTP() {
  try {
    console.log('Testing OTP functionality...');

    const testPhone = '+1234567890';
    const testOTP = '123456';

    console.log(`Creating OTP for ${testPhone}...`);
    const result = await createOTP(testPhone, testOTP);
    console.log('OTP created successfully:', result);

    console.log(`Verifying OTP for ${testPhone}...`);
    const verified = await verifyOTP(testPhone, testOTP);
    console.log('OTP verified successfully:', verified);

    console.log('✅ OTP functionality is working!');
  } catch (error) {
    console.error('❌ OTP test failed:', error);
  }
}

testOTP();