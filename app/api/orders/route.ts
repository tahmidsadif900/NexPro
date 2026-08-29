import { NextResponse } from 'next/server';
import { getOrders, createOrder } from '@/lib/dataAccess';

export const dynamic = 'force-dynamic';

export async function GET() {
  const orders = await getOrders();
  return NextResponse.json({
    success: true,
    count: orders.length,
    orders
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const order = await createOrder(body);

    return NextResponse.json({
      success: true,
      message: 'Order created successfully and placed into pharmacy fulfillment queue',
      order
    }, { status: 201 });
  } catch (error) {
    console.error('POST /api/orders error:', error);
    return NextResponse.json({ success: false, error: 'Failed to create order' }, { status: 500 });
  }
}
