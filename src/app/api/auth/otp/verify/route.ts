import { NextResponse } from 'next/server';
import { signToken } from '@/lib/auth';
import { Role } from '@/types';

export async function POST(req: Request) {
  try {
    const { phone, code } = await req.json();

    if (!phone || !code) {
      return NextResponse.json({ error: 'Phone and OTP code are required' }, { status: 400 });
    }

    // Check if phone matches initial Super Admin
    const isAdmin = phone.includes('7999854880');
    const role: Role = isAdmin ? 'SUPER_ADMIN' : 'DONOR';

    // Issue JWT token
    const token = signToken({
      id: `usr_${Date.now()}`,
      name: isAdmin ? 'Santosh Paraste' : 'LOHWS Member',
      phone,
      role,
    });

    return NextResponse.json({
      success: true,
      token,
      user: {
        phone,
        role,
        name: isAdmin ? 'Santosh Paraste' : 'LOHWS Member',
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
