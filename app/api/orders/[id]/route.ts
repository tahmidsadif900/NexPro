import { NextResponse } from 'next/server';
import { getOrder, updateOrder } from '@/lib/dataAccess';
import { OrderStatus } from '@/lib/types';

export const dynamic = 'force-dynamic';

const VALID_STATUSES: OrderStatus[] = [
  'placed',
  'pharmacist_review',
  'approved',
  'dispensed',
  'out_for_delivery',
  'delivered',
  'cancelled'
];

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const order = await getOrder(params.id);
  if (!order) {
    return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true, order });
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    if (body.orderStatus && !VALID_STATUSES.includes(body.orderStatus)) {
      return NextResponse.json({ success: false, error: 'Invalid order status' }, { status: 400 });
    }

    const updated = await updateOrder(params.id, {
      orderStatus: body.orderStatus,
      paymentStatus: body.paymentStatus,
      dispensedDate: body.dispensedDate,
      pharmacistSignature: body.pharmacistSignature
    });

    if (!updated) {
      return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: `Order ${params.id} status updated to ${body.orderStatus || updated.orderStatus}`,
      order: updated
    });
  } catch (error) {
    console.error('PUT /api/orders/[id] error:', error);
    return NextResponse.json({ success: false, error: 'Failed to update order' }, { status: 500 });
  }
}
