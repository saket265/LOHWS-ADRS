import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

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
      paymentMethod = 'UPI_DIRECT',
      campaignId,
      utr,
    } = body;

    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0 || !donorName || !donorPhone) {
      return NextResponse.json(
        { error: 'Amount, donor name, and mobile number are required.' },
        { status: 400 }
      );
    }

    // Strict Indian Banking UPI UTR Validation:
    // UPI UTR / RRN (Retrieval Reference Number) is ALWAYS exactly 12 numeric digits.
    if (utr) {
      const cleanUtr = String(utr).trim();
      if (!/^\d{12}$/.test(cleanUtr)) {
        return NextResponse.json(
          {
            error:
              'Invalid UPI UTR. Indian banking reference numbers (UTR / RRN) must be exactly 12 numeric digits (e.g. 432198765432).',
          },
          { status: 400 }
        );
      }

      // Check for duplicate UTR submission in PostgreSQL
      try {
        const existing = await prisma.donation.findFirst({
          where: { transactionId: cleanUtr },
        });

        if (existing) {
          return NextResponse.json(
            {
              error: `This UTR (${cleanUtr}) has already been recorded on ${new Date(
                existing.createdAt
              ).toLocaleDateString()}. Duplicate submission is not permitted.`,
            },
            { status: 409 }
          );
        }
      } catch (checkErr) {
        console.warn('Duplicate check warning:', checkErr);
      }
    }

    const year = new Date().getFullYear();
    const randomSeq = Math.floor(1000 + Math.random() * 9000);
    const serialNumber = `LOHWS-REC-${year}-${randomSeq}`;

    // Save pending bank reconciliation pledge in PostgreSQL database
    try {
      await prisma.donation.create({
        data: {
          serialNumber,
          amount: numAmount,
          donorName: String(donorName).trim(),
          donorPhone: String(donorPhone).trim(),
          donorEmail: donorEmail ? String(donorEmail).trim() : null,
          donorPan: donorPan ? String(donorPan).trim().toUpperCase() : null,
          paymentMethod: 'UPI_DIRECT',
          paymentStatus: 'PENDING',
          transactionId: utr ? String(utr).trim() : null,
          campaignId: campaignId || null,
        },
      });
    } catch (dbErr) {
      console.warn('Database note: donation created with warning:', dbErr);
    }

    const accountDetails = {
      accountHolder: 'LIGHT OF HUMAN WELFARE SOCIETY',
      bankName: 'Punjab National Bank (PNB)',
      branch: 'VFJ Branch, Jabalpur',
      accountNumber: '3243000100142903',
      ifscCode: 'PUNB0324300',
      panNumber: 'AABAL8461L',
      regNumber: '04/14/01/19962',
      upiId: '7999854880m@pnb',
      helplines: ['9039216040', '8989729309', '7021262455', '9755668920', '7999854880'],
      upiIntentUrl: `upi://pay?pa=7999854880m@pnb&pn=LIGHT%20OF%20HUMAN%20WELFARE%20SOCIETY&am=${numAmount}&cu=INR&tn=LOHWS%20Donation%20${serialNumber}`,
    };

    return NextResponse.json({
      success: true,
      serialNumber,
      amount: numAmount,
      donorName,
      donorPhone,
      allocation,
      utr: utr ? String(utr).trim() : null,
      accountDetails,
      status: 'PENDING_RECONCILIATION',
      message:
        'Donation reference registered. Awaiting bank statement reconciliation against PNB VFJ account.',
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
