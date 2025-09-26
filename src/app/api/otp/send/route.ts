import { NextResponse } from 'next/server';
import { createOTP } from '../../../../models/otp';

const BOT_BASE_URL = process.env.BOT_BASE_URL || 'http://localhost:5000';

// Function to generate a random 6-digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(req: Request) {
  try {
    console.log('[OTP SEND] Starting OTP send process');

    const body = await req.json();
    const { phoneNumber } = body;
    console.log('[OTP SEND] Received phone number:', phoneNumber);

    if (!phoneNumber) {
      console.log('[OTP SEND] Error: Phone number not provided');
      return NextResponse.json(
        { success: false, message: 'Phone number is required' },
        { status: 400 }
      );
    }

    // Generate a 6-digit OTP
    const otp = generateOTP();
    console.log('[OTP SEND] Generated OTP:', otp);

    // Format phone number for bot's WhatsApp endpoint
    const phoneNumberFormatted = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;

    // Prepare request for bot's send-otp endpoint
    const botRequest = {
      phone_number: `whatsapp:${phoneNumberFormatted}`,
      otp_message: `Your Scoutleadz verification code is: ${otp}`
    };

    console.log('[OTP SEND] Calling bot at:', BOT_BASE_URL, 'with:', botRequest);

    // Call bot's send-otp endpoint
    const botResponse = await fetch(`${BOT_BASE_URL}/send-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(botRequest),
    });

    if (!botResponse.ok) {
      const errorData = await botResponse.json().catch(() => ({}));
      console.error('Bot send-otp failed:', errorData);
      return NextResponse.json({ success: false, message: 'Failed to send OTP via bot' }, { status: 500 });
    }

    const botResult = await botResponse.json();

    if (botResult.status !== 'success') {
      console.error('Bot send-otp returned non-success status:', botResult);
      return NextResponse.json({ success: false, message: 'Failed to send OTP via bot' }, { status: 500 });
    }

    // Store OTP in database
    await createOTP(phoneNumber, otp);
    console.log('[OTP SEND] OTP stored successfully');

    return NextResponse.json({
      success: true,
      message: 'OTP sent successfully',
      phoneNumber
    });
  } catch (error) {
    console.error('Error sending OTP:', error);

    return NextResponse.json(
      { success: false, message: 'Failed to send OTP. Please try again later.' },
      { status: 500 }
    );
  }
}