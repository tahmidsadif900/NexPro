import { NextResponse } from 'next/server';
import { INITIAL_PRODUCTS } from '@/lib/data/initialProducts';

export async function GET() {
  const totalProducts = INITIAL_PRODUCTS.length;
  const inStockProducts = INITIAL_PRODUCTS.filter(p => p.inStock).length;
  const rxProducts = INITIAL_PRODUCTS.filter(p => p.isRxRequired).length;
  const lowStockCount = INITIAL_PRODUCTS.filter(p => p.stockCount < 60).length;

  return NextResponse.json({
    success: true,
    stats: {
      totalRevenueUSD: 148920.50,
      monthlyRevenueGrowth: 24.8,
      totalOrdersCompleted: 1420,
      activePrescriptions: 342,
      pendingRxVerifications: 3,
      totalProducts,
      inStockProducts,
      rxProducts,
      lowStockCount,
      satisfactionRate: 99.4,
      avgDeliveryHours: 18.5,
    }
  });
}
