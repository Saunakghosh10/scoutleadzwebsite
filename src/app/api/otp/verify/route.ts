import { NextResponse } from 'next/server';
import { verifyOTP } from '../../../../models/otp';

export async function POST(req: Request) {
  try {
    console.log('[OTP VERIFY] Starting OTP verification process');
    const body = await req.json();
    const { phoneNumber, otp } = body;
    console.log('[OTP VERIFY] Received phone number:', phoneNumber, 'OTP:', otp);

    if (!phoneNumber || !otp) {
      console.log('[OTP VERIFY] Error: Phone number or OTP not provided');
      return NextResponse.json(
        { success: false, message: 'Phone number and OTP are required' },
        { status: 400 }
      );
    }

    const verifiedOtp = await verifyOTP(phoneNumber, otp);

    if (!verifiedOtp) {
      console.log('[OTP VERIFY] Invalid OTP');
      return NextResponse.json(
        { success: false, message: 'Invalid OTP' },
        { status: 400 }
      );
    }

    // OTP verified successfully
    console.log('[OTP VERIFY] OTP verification completed successfully');

    return NextResponse.json({
      success: true,
      message: 'OTP verified successfully',
      phoneNumber
    });
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to verify OTP' },
      { status: 500 }
    );
  }
}