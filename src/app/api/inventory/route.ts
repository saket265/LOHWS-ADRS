import { NextResponse } from 'next/server';

export async function GET() {
  const stock = [
    { id: 'inv-1', category: 'BLANKETS', itemName: 'Double Fleece Winter Blankets', quantityInStock: 1250, damagedCount: 5, warehouseLocation: 'Jabalpur Main Depot' },
    { id: 'inv-2', category: 'SCHOOL_BAGS', itemName: 'Elementary School Bags & Kits', quantityInStock: 320, damagedCount: 0, warehouseLocation: 'Ranjhi Coaching Center' },
    { id: 'inv-3', category: 'FOOD_RATIONS', itemName: 'Emergency Dry Grocery Kits (10kg)', quantityInStock: 140, damagedCount: 2, warehouseLocation: 'Jabalpur Main Depot' },
  ];

  return NextResponse.json({ success: true, stock });
}

export async function POST(req: Request) {
  try {
    const { itemName, category, quantity, warehouseLocation } = await req.json();

    if (!itemName || !quantity) {
      return NextResponse.json({ error: 'Item name and quantity required' }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: `Stock updated: ${quantity} units of ${itemName} added to ${warehouseLocation || 'Main Depot'}`,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
