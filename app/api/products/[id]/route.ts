import { NextResponse } from 'next/server';
import { INITIAL_PRODUCTS } from '@/lib/data/initialProducts';
import { Product } from '@/lib/types';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const product = INITIAL_PRODUCTS.find(p => p.id === id);

  if (!product) {
    return NextResponse.json({ success: false, error: 'Product not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, product });
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    
    // In-memory update
    const index = INITIAL_PRODUCTS.findIndex(p => p.id === id);
    if (index > -1) {
      INITIAL_PRODUCTS[index] = { ...INITIAL_PRODUCTS[index], ...body };
    }

    return NextResponse.json({
      success: true,
      message: 'Product updated successfully',
      product: { ...INITIAL_PRODUCTS[index], ...body }
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const index = INITIAL_PRODUCTS.findIndex(p => p.id === id);
  if (index > -1) {
    INITIAL_PRODUCTS.splice(index, 1);
  }
  return NextResponse.json({ success: true, message: 'Product deleted from inventory' });
}
