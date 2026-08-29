import { NextResponse } from 'next/server';
import { getProducts, saveProduct } from '@/lib/dataAccess';
import { Product } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q')?.toLowerCase() || '';
    const species = searchParams.get('species');
    const category = searchParams.get('category');
    const rx = searchParams.get('rx');
    const sort = searchParams.get('sort');

    const all = await getProducts();
    let filtered = [...all];

    if (query) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.genericName.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.tags || []).some((t: string) => t.toLowerCase().includes(query))
      );
    }

    if (species && species !== 'All') {
      filtered = filtered.filter(p => (p.species || []).includes(species as any));
    }

    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (rx !== null && rx !== undefined && rx !== '') {
      const isRx = rx === 'true';
      filtered = filtered.filter(p => p.isRxRequired === isRx);
    }

    if (sort) {
      if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
      else if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
      else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
      else if (sort === 'popular') filtered.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return NextResponse.json({
      success: true,
      count: filtered.length,
      total: all.length,
      products: filtered
    });
  } catch (error) {
    console.error('GET /api/products error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const product: Product = {
      ...body,
      id: body.id || `custom-med-${Date.now()}`,
      sku: body.sku || `SKU-${Date.now().toString().slice(-6)}`,
      rating: body.rating ?? 5.0,
      reviewCount: body.reviewCount ?? 1,
      inStock: (body.stockCount ?? 0) > 0,
      tags: body.tags || ['New Release', 'Veterinary Approved']
    } as Product;

    await saveProduct(product);

    return NextResponse.json({
      success: true,
      message: 'Medication added successfully to dispensary catalog',
      product
    }, { status: 201 });
  } catch (error) {
    console.error('POST /api/products error:', error);
    return NextResponse.json({ success: false, error: 'Failed to create product' }, { status: 500 });
  }
}
