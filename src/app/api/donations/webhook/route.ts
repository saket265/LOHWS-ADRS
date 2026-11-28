import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const payload = await req.json();

    // Verify webhook signature in production
    const event = payload.event;

    if (event === 'payment.captured') {
      const payment = payload.payload.payment.entity;
      const amount = payment.amount / 100; // Razorpay sends in paise
      const phone = payment.contact;
      const email = payment.email;
      const orderId = payment.order_id;

      console.log(`[PAYMENT CAPTURED] ₹${amount} received from ${phone} (${email}) for order ${orderId}`);
      // Here: update campaign progress & generate receipt
    }

    return NextResponse.json({ status: 'ok' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
