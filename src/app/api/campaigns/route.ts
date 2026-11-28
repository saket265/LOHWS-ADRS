import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendSMSNotification } from '@/lib/sms';

const BASELINE_CAMPAIGNS = [
  {
    id: 'LOHWS-CAMP-2026-101',
    title: "Emergency Open Heart Surgery for 7yo Priya Patel",
    slug: 'priya-patel-heart-surgery',
    applicantName: 'Ramesh Kumar Patel',
    applicantPhone: '+91 98765 43210',
    patientName: 'Priya Patel (Age 7)',
    hospitalName: 'Netaji Subhash Chandra Bose (NSCB) Medical College, Jabalpur',
    nearestLandmark: 'Near Ranjhi Bus Stand, Jabalpur',
    category: 'MEDICAL',
    targetAmount: 50000,
    raisedAmount: 31000,
    story:
      'Priya has severe congenital ventricular septal defect with cyanosis. Family survives on daily wage of ₹350. Urgent surgical patch closure and PICU medicines required.',
    isVerified: true,
    status: 'APPROVED',
    createdAt: new Date('2026-11-26T10:00:00Z'),
  },
  {
    id: 'LOHWS-CAMP-2026-102',
    title: '500 Thermal Fleece Blankets for Railway Station & Homeless Shelters',
    slug: 'winter-blankets-railway-shelter',
    applicantName: 'LOHWS Ground Chapter',
    applicantPhone: '+91 79998 54880',
    patientName: 'Homeless Families & Elderly',
    hospitalName: 'Jabalpur Railway Junction & Ranital',
    nearestLandmark: 'Railway Station Platform 1 & 6, Jabalpur',
    category: 'WINTER_AID',
    targetAmount: 80000,
    raisedAmount: 64000,
    story:
      'Night temperatures in Jabalpur reach 6°C. Distributing heavy fleece blankets directly on the ground to destitute elders and children.',
    isVerified: true,
    status: 'APPROVED',
    createdAt: new Date('2026-11-25T14:30:00Z'),
  },
];

// GET: Retrieve campaigns (all for Admin, approved only for public)
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const statusParam = searchParams.get('status');

    const whereClause: any = {};
    if (statusParam && statusParam !== 'ALL') {
      whereClause.status = statusParam;
    } else if (!statusParam) {
      whereClause.status = 'APPROVED';
    }

    const dbCampaigns = await prisma.campaign.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    // Merge with baseline for public display if database has few records
    let finalCampaigns = dbCampaigns;
    if (dbCampaigns.length === 0) {
      finalCampaigns = (statusParam === 'PENDING'
        ? []
        : BASELINE_CAMPAIGNS) as any;
    } else if (statusParam !== 'PENDING') {
      // Add baseline campaigns if not already present
      const existingSlugs = new Set(dbCampaigns.map((c) => c.slug));
      const missingBaseline = BASELINE_CAMPAIGNS.filter((b) => !existingSlugs.has(b.slug));
      finalCampaigns = [...dbCampaigns, ...missingBaseline] as any;
    }

    return NextResponse.json({ success: true, campaigns: finalCampaigns });
  } catch (error: any) {
    console.error('Error fetching campaigns:', error);
    return NextResponse.json({ success: true, campaigns: BASELINE_CAMPAIGNS });
  }
}

// POST: Public submission of a new fundraiser request
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      fullName,
      mobileNumber,
      address,
      nearestLandmark,
      category = 'MEDICAL',
      amountRequired,
      story,
      patientName,
      hospitalName,
      title,
      proofPhotos = [],
      verificationVideoUrl = null,
      documentUrls = [],
    } = body;

    const numAmount = parseFloat(amountRequired);
    if (!fullName || !mobileNumber || !nearestLandmark || !numAmount || numAmount <= 0) {
      return NextResponse.json(
        { error: 'Applicant name, mobile number, nearest landmark, and amount are mandatory.' },
        { status: 400 }
      );
    }

    const year = new Date().getFullYear();
    const randomSeq = Math.floor(1000 + Math.random() * 9000);
    const trackingCode = `LOHWS-CAMP-${year}-${randomSeq}`;

    const cleanTitle =
      title ||
      (category === 'MEDICAL'
        ? `Emergency Medical Assistance for ${patientName || fullName}`
        : `Community Relief Fundraiser for ${fullName}`);

    const baseSlug = cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40);
    const slug = `${baseSlug}-${randomSeq}`;

    // Normalize category to schema enum
    let dbCategory: 'MEDICAL' | 'EDUCATION' | 'EMERGENCY_RELIEF' | 'WINTER_AID' | 'OTHER' = 'MEDICAL';
    if (category === 'EDUCATION') dbCategory = 'EDUCATION';
    if (category === 'WINTER_AID') dbCategory = 'WINTER_AID';
    if (category === 'EMERGENCY_RELIEF') dbCategory = 'EMERGENCY_RELIEF';

    const cleanProofPhotos = Array.isArray(proofPhotos)
      ? proofPhotos.filter((p: any) => typeof p === 'string' && p.trim().length > 0)
      : [];
    const cleanDocUrls = Array.isArray(documentUrls)
      ? documentUrls.filter((d: any) => typeof d === 'string' && d.trim().length > 0)
      : [];

    const savedCampaign = await prisma.campaign.create({
      data: {
        id: trackingCode,
        title: cleanTitle,
        slug,
        category: dbCategory,
        targetAmount: numAmount,
        raisedAmount: 0,
        story: String(story || '').trim() || `Urgent assistance required in ${nearestLandmark}, Jabalpur.`,
        applicantName: String(fullName).trim(),
        applicantPhone: String(mobileNumber).trim(),
        applicantAddress: String(address || '').trim() || nearestLandmark,
        nearestLandmark: String(nearestLandmark).trim(),
        status: 'PENDING',
        isVerified: false,
        proofPhotos: cleanProofPhotos,
        verificationVideoUrl: verificationVideoUrl ? String(verificationVideoUrl) : null,
        documentUrls: cleanDocUrls,
      },
    });

    // 📱 SMS Notification Dispatched to User's Phone Number
    const smsMessage = `LOHWS Welfare: Your fundraiser request [${trackingCode}] for ₹${numAmount.toLocaleString(
      'en-IN'
    )} has been received. Our team will verify documents within 24 hours. Track status at: http://localhost:3000/campaigns`;

    await sendSMSNotification(mobileNumber, smsMessage);

    return NextResponse.json({
      success: true,
      trackingCode,
      campaign: savedCampaign,
      message: `Fundraiser request ${trackingCode} successfully registered. SMS confirmation sent to ${mobileNumber}.`,
    });
  } catch (error: any) {
    console.error('Error saving campaign request:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to submit campaign request' },
      { status: 500 }
    );
  }
}

// PATCH: Super Admin Approval or Rejection with SMS Dispatch
export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, action, rejectionReason } = body; // action: 'APPROVE' | 'REJECT'

    if (!id || !action) {
      return NextResponse.json(
        { error: 'Campaign ID and action (APPROVE/REJECT) are required.' },
        { status: 400 }
      );
    }

    const campaign = await prisma.campaign.findUnique({
      where: { id },
    });

    if (!campaign) {
      return NextResponse.json(
        { error: `Campaign with ID ${id} not found in database.` },
        { status: 404 }
      );
    }

    const newStatus = action === 'APPROVE' ? 'APPROVED' : 'REJECTED';
    const isVerified = action === 'APPROVE';

    const updated = await prisma.campaign.update({
      where: { id },
      data: {
        status: newStatus,
        isVerified,
        rejectionReason: action === 'REJECT' ? rejectionReason || 'Documents could not be verified' : null,
      },
    });

    // 📱 Send SMS Notification to User's Phone upon Super Admin Decision
    if (action === 'APPROVE') {
      const approvalSms = `LOHWS Alert: Congratulations! Your fundraiser [${updated.title}] for ₹${updated.targetAmount.toLocaleString(
        'en-IN'
      )} has been APPROVED by Super Admin and is now LIVE for public donations at http://localhost:3000/campaigns`;
      await sendSMSNotification(campaign.applicantPhone, approvalSms);
    } else {
      const rejectSms = `LOHWS Alert: Your fundraiser request [${id}] could not be approved at this time: ${rejectionReason || 'Incomplete verification documents'}. Contact LOHWS: 7999854880`;
      await sendSMSNotification(campaign.applicantPhone, rejectSms);
    }

    return NextResponse.json({
      success: true,
      campaign: updated,
      message:
        action === 'APPROVE'
          ? `Campaign ${id} Approved & Published! SMS notification dispatched to ${campaign.applicantPhone}.`
          : `Campaign ${id} marked as Rejected. Notice sent to applicant.`,
    });
  } catch (error: any) {
    console.error('Error updating campaign status:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to update campaign' },
      { status: 500 }
    );
  }
}
