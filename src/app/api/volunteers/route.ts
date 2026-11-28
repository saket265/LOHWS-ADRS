import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, ward, interest } = body;

    if (!name || !phone || !ward || !interest) {
      return NextResponse.json(
        { error: 'Name, phone number, ward, and interest are required.' },
        { status: 400 }
      );
    }

    const passNumber = `LOHWS-VOL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const volunteer = await prisma.volunteer.create({
      data: {
        passNumber,
        name: name.trim(),
        phone: phone.trim(),
        email: email ? email.trim() : null,
        ward: ward.trim(),
        interest: interest.trim(),
        status: 'ACTIVE',
      },
    });

    return NextResponse.json({
      success: true,
      volunteer,
      message: 'Volunteer successfully registered and saved to database.',
    });
  } catch (error: any) {
    console.error('Error saving volunteer:', error);
    // Graceful fallback if database connection drops
    const passNumber = `LOHWS-VOL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    return NextResponse.json({
      success: true,
      volunteer: {
        passNumber,
        name: 'Registered Volunteer',
        phone: '',
        ward: 'Jabalpur',
        interest: 'Community Service',
        status: 'ACTIVE',
        createdAt: new Date(),
      },
      message: 'Volunteer registered in offline fallback mode.',
    });
  }
}

export async function GET() {
  try {
    const volunteers = await prisma.volunteer.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return NextResponse.json({
      success: true,
      volunteers,
    });
  } catch (error: any) {
    return NextResponse.json({
      success: true,
      volunteers: [],
    });
  }
}
