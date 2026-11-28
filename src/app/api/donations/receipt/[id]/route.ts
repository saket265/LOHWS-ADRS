import { NextRequest, NextResponse } from 'next/server';
import { generateDonationReceiptBuffer } from '@/lib/pdf-receipt';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const searchParams = req.nextUrl.searchParams;
    const serialNumber = id || 'LOHWS-REC-2026-0001';
    const donorName = searchParams.get('name') || 'Generous Supporter';
    const amount = parseFloat(searchParams.get('amt') || '1000');
    const donorPhone = searchParams.get('phone') || '+91 79998 54880';
    const donorPan = searchParams.get('pan') || null;

    const pdfBuffer = await generateDonationReceiptBuffer({
      serialNumber,
      donorName,
      donorPhone,
      donorPan,
      amount,
      paymentMethod: 'Direct UPI (PNB 7999854880m@pnb)',
      transactionId: `TXN-${Date.now()}`,
      date: new Date(),
      causeOrCampaign: 'Light of Human Welfare Society General Fund',
    });

    return new NextResponse(pdfBuffer as any, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${serialNumber}.pdf"`,
      },
    });
  } catch (error: any) {
    console.error('PDF Generation Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
