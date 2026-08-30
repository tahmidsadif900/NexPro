import { NextResponse } from 'next/server';
import { getStats } from '@/lib/dataAccess';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const stats = await getStats();
    return NextResponse.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('GET /api/stats error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch stats' }, { status: 500 });
  }
}
