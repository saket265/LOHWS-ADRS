import crypto from 'crypto';
import Razorpay from 'razorpay';

export function isRazorpayConfigured(): boolean {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  return Boolean(
    keyId &&
    keySecret &&
    !keyId.includes('placeholder') &&
    !keySecret.includes('placeholder')
  );
}

export function getRazorpayClient(): Razorpay | null {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!isRazorpayConfigured()) {
    return null;
  }

  return new Razorpay({
    key_id: keyId!,
    key_secret: keySecret!,
  });
}

export interface CreateOrderParams {
  amountInINR: number;
  receiptNumber: string;
  notes?: Record<string, string>;
}

export interface RazorpayOrderResult {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  isMock: boolean;
}

export async function createRazorpayOrder({
  amountInINR,
  receiptNumber,
  notes = {},
}: CreateOrderParams): Promise<RazorpayOrderResult> {
  const client = getRazorpayClient();
  const amountInPaise = Math.round(amountInINR * 100);

  if (client) {
    const order = await client.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: receiptNumber,
      notes,
    });

    return {
      orderId: order.id,
      amount: Number(order.amount),
      currency: order.currency || 'INR',
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID || '',
      isMock: false,
    };
  }

  // Graceful fallback for local development when keys are placeholders
  const mockOrderId = `order_test_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  return {
    orderId: mockOrderId,
    amount: amountInPaise,
    currency: 'INR',
    keyId: 'rzp_test_placeholder',
    isMock: true,
  };
}

export function verifyPaymentSignature({
  orderId,
  paymentId,
  signature,
}: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  if (!isRazorpayConfigured()) {
    // In mock mode, check that both fields are provided
    return Boolean(orderId && paymentId && signature.startsWith('mock_sig_'));
  }

  const secret = process.env.RAZORPAY_KEY_SECRET!;
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  return expectedSignature === signature;
}
