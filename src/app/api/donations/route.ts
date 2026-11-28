import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET all donations for Admin Desk
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');

    const where: any = {};
    if (status && status !== 'ALL') {
      where.paymentStatus = status;
    }

    const donations = await prisma.donation.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: 100,
    });

    return NextResponse.json({ success: true, donations });
  } catch (error: any) {
    console.error('Error fetching donations:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to load donations' },
      { status: 500 }
    );
  }
}

// PATCH - Super Admin action to Approve or Reject a donation UTR
export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, serialNumber, action } = body; // action: 'APPROVE' | 'REJECT'

    if (!id && !serialNumber) {
      return NextResponse.json(
        { error: 'Donation ID or Serial Number is required.' },
        { status: 400 }
      );
    }

    const newStatus = action === 'APPROVE' ? 'COMPLETED' : 'FAILED';

    const updated = await prisma.donation.update({
      where: id ? { id } : { serialNumber },
      data: {
        paymentStatus: newStatus,
      },
    });

    return NextResponse.json({
      success: true,
      donation: updated,
      message:
        action === 'APPROVE'
          ? 'Donation UTR verified & approved against PNB ledger. Official receipt unlocked!'
          : 'Donation marked as rejected / fake UTR.',
    });
  } catch (error: any) {
    console.error('Error updating donation status:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to update donation status' },
      { status: 500 }
    );
  }
}
