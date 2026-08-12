import { NextResponse } from 'next/server';
import { Order } from '@/lib/types';

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();

    return NextResponse.json({
      success: true,
      message: `Order ${id} status updated to ${body.orderStatus}`,
      updatedStatus: body.orderStatus
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update order' }, { status: 500 });
  }
}
