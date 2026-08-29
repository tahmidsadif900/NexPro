import { NextResponse } from 'next/server';
import { getPrescriptions, updatePrescription } from '@/lib/dataAccess';

export const dynamic = 'force-dynamic';

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    if (body.status && !['approved', 'pending', 'rejected'].includes(body.status)) {
      return NextResponse.json({ success: false, error: 'Invalid prescription status' }, { status: 400 });
    }

    const updated = await updatePrescription(params.id, {
      status: body.status,
      pharmacistNotes: body.pharmacistNotes,
      refillsRemaining: body.refillsRemaining
    });

    if (!updated) {
      return NextResponse.json({ success: false, error: 'Prescription not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: `Prescription ${params.id} marked as ${updated.status}`,
      prescription: updated
    });
  } catch (error) {
    console.error('PATCH /api/prescriptions/[id] error:', error);
    return NextResponse.json({ success: false, error: 'Failed to update prescription' }, { status: 500 });
  }
}
