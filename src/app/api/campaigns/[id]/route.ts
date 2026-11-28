import { NextResponse } from 'next/server';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  return NextResponse.json({
    success: true,
    campaign: {
      id,
      title: "Help Ramesh's Daughter with Surgery Costs",
      category: 'MEDICAL',
      status: 'APPROVED',
      targetAmount: 50000,
      raisedAmount: 31000,
    },
  });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { status, reason } = await req.json();

    console.log(`[CAMPAIGN STATUS UPDATED] ID: ${id} -> Status: ${status} (Reason: ${reason || 'N/A'})`);

    return NextResponse.json({
      success: true,
      message: `Campaign ${id} status updated to ${status}`,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
