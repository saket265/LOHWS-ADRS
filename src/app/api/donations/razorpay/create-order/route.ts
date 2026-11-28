import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createRazorpayOrder } from '@/lib/razorpay';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      amount,
      donorName,
      donorPhone,
      donorEmail,
      donorPan,
      allocation = 'Child Education & Free School Kits',
      campaignId,
    } = body;

    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      return NextResponse.json(
        { error: 'A valid donation amount is required.' },
        { status: 400 }
      );
    }

    if (!donorName || !donorPhone) {
      return NextResponse.json(
        { error: 'Donor name and mobile number are required.' },
        { status: 400 }
      );
    }

    const year = new Date().getFullYear();
    const randomSeq = Math.floor(1000 + Math.random() * 9000);
    const serialNumber = `LOHWS-REC-${year}-${randomSeq}`;

    // Create order with Razorpay SDK
    const order = await createRazorpayOrder({
      amountInINR: numAmount,
      receiptNumber: serialNumber,
      notes: {
        donorName: String(donorName).trim(),
        donorPhone: String(donorPhone).trim(),
        donorPan: donorPan ? String(donorPan).trim().toUpperCase() : '',
        allocation: String(allocation),
        society: 'Light of Human Welfare Society (Regd: 04/14/01/19962)',
      },
    });

    // Save pending donation record in Neon PostgreSQL
    try {
      await prisma.donation.create({
        data: {
          serialNumber,
          amount: numAmount,
          donorName: String(donorName).trim(),
          donorPhone: String(donorPhone).trim(),
          donorEmail: donorEmail ? String(donorEmail).trim() : null,
          donorPan: donorPan ? String(donorPan).trim().toUpperCase() : null,
          paymentMethod: 'RAZORPAY',
          paymentStatus: 'PENDING',
          transactionId: order.orderId,
          campaignId: campaignId || null,
        },
      });
    } catch (dbErr) {
      console.warn('Database note: order created, pending sync:', dbErr);
    }

    return NextResponse.json({
      success: true,
      orderId: order.orderId,
      amount: order.amount,
      currency: order.currency,
      keyId: order.keyId,
      serialNumber,
      allocation,
      isMock: order.isMock,
    });
  } catch (error: any) {
    console.error('Error creating Razorpay order:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to initiate secure Razorpay order.' },
      { status: 500 }
    );
  }
}
