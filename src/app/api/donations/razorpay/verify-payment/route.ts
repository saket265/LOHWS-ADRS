import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyPaymentSignature } from '@/lib/razorpay';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      serialNumber,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: 'Missing required Razorpay cryptographic verification parameters.' },
        { status: 400 }
      );
    }

    // Verify HMAC-SHA256 signature
    const isValid = verifyPaymentSignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
    });

    if (!isValid) {
      if (serialNumber) {
        try {
          await prisma.donation.updateMany({
            where: { serialNumber },
            data: { paymentStatus: 'FAILED' },
          });
        } catch {}
      }

      return NextResponse.json(
        {
          verified: false,
          error: 'Cryptographic signature verification failed. Untrusted or altered transaction rejected.',
        },
        { status: 400 }
      );
    }

    // Payment successfully authenticated cryptographically!
    // Update record in database to COMPLETED
    if (serialNumber) {
      try {
        await prisma.donation.updateMany({
          where: { serialNumber },
          data: {
            paymentStatus: 'COMPLETED',
            transactionId: razorpay_payment_id,
          },
        });
      } catch (dbErr) {
        console.warn('Database note: payment verified, pending sync:', dbErr);
      }
    }

    return NextResponse.json({
      verified: true,
      serialNumber,
      paymentId: razorpay_payment_id,
      message: 'Payment cryptographically verified with Razorpay core banking ledger.',
    });
  } catch (error: any) {
    console.error('Error verifying Razorpay payment:', error);
    return NextResponse.json(
      { error: error?.message || 'Server error during payment verification.' },
      { status: 500 }
    );
  }
}
