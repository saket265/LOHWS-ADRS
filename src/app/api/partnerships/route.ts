import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { partnershipType, name, phone, email, city, message } = body;

    if (!name || !phone || !email || !city) {
      return NextResponse.json(
        { error: 'Name, phone, email, and city are required fields.' },
        { status: 400 }
      );
    }

    const inquiry = await prisma.partnershipInquiry.create({
      data: {
        partnershipType: partnershipType || 'Open a Branch',
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city: city.trim(),
        message: message ? message.trim() : null,
        status: 'PENDING',
      },
    });

    return NextResponse.json({
      success: true,
      inquiry,
      message: 'Partnership inquiry successfully submitted and recorded in database.',
    });
  } catch (error: any) {
    console.error('Error recording partnership inquiry:', error);
    return NextResponse.json(
      { error: 'Failed to record partnership inquiry in database.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const inquiries = await prisma.partnershipInquiry.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
    });

    return NextResponse.json({
      success: true,
      inquiries,
    });
  } catch (error: any) {
    console.error('Error fetching partnership inquiries:', error);
    return NextResponse.json({
      success: true,
      inquiries: [],
    });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, status, adminNotes } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'Inquiry ID is required for update.' },
        { status: 400 }
      );
    }

    const updated = await prisma.partnershipInquiry.update({
      where: { id },
      data: {
        ...(status && { status }),
        ...(adminNotes !== undefined && { adminNotes }),
      },
    });

    return NextResponse.json({
      success: true,
      inquiry: updated,
    });
  } catch (error: any) {
    console.error('Error updating partnership inquiry:', error);
    return NextResponse.json(
      { error: 'Failed to update partnership inquiry.' },
      { status: 500 }
    );
  }
}
