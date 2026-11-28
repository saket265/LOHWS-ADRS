import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { applicantName, applicantPhone, address, nearestLandmark, assistanceType, hardshipStory } = body;

    if (!applicantName || !applicantPhone || !nearestLandmark || !hardshipStory) {
      return NextResponse.json(
        { error: 'Name, phone, nearest landmark, and story are required' },
        { status: 400 }
      );
    }

    const trackingCode = `LOHWS-REQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    return NextResponse.json({
      success: true,
      trackingCode,
      message: 'Beneficiary request submitted. A field volunteer will contact you.',
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
