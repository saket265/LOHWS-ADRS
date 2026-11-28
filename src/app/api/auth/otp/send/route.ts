import { NextResponse } from 'next/server';
import { sendSMSOTP } from '@/lib/sms';

export async function POST(req: Request) {
  try {
    const { phone, purpose = 'LOGIN' } = await req.json();

    if (!phone || phone.length < 10) {
      return NextResponse.json({ error: 'Valid Indian mobile number is required' }, { status: 400 });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Send via SMS Service (or mock in development)
    const result = await sendSMSOTP(phone, otp);

    return NextResponse.json({
      success: true,
      message: 'OTP sent successfully to ' + phone,
      // For development convenience, return mockOtp
      mockOtp: process.env.NODE_ENV !== 'production' ? otp : undefined,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
