import { NextResponse } from 'next/server';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { fieldOfficerId, visitNotes, geotaggedPhotos, recommendation } = await req.json();

    if (!visitNotes || !recommendation) {
      return NextResponse.json(
        { error: 'Visit notes and recommendation verdict are mandatory' },
        { status: 400 }
      );
    }

    console.log(
      `[FIELD VERIFICATION REPORT] Request: ${id} | Officer: ${fieldOfficerId || 'Officer-1'} | Verdict: ${recommendation}`
    );

    return NextResponse.json({
      success: true,
      message: `Verification report saved for request ${id}. Verdict: ${recommendation}`,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
