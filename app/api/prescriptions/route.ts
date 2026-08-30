import { NextResponse } from 'next/server';
import { getPrescriptions, savePrescription } from '@/lib/dataAccess';
import { Prescription } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const prescriptions = await getPrescriptions();
    return NextResponse.json({
      success: true,
      count: prescriptions.length,
      prescriptions
    });
  } catch (error) {
    console.error('GET /api/prescriptions error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch prescriptions' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rx: Prescription = {
      ...body,
      id: body.id || `rx-${Date.now()}`,
      status: body.status || 'pending',
      uploadedAt: body.uploadedAt || new Date().toISOString(),
      refillsAllowed: body.refillsAllowed ?? 3,
      refillsRemaining: body.refillsRemaining ?? 3,
      medications: body.medications || [{ name: 'Veterinary Prescribed Rx', dosage: 'As directed', frequency: 'Daily', duration: '30 Days', refillsLeft: 3 }]
    } as Prescription;

    await savePrescription(rx);

    return NextResponse.json({
      success: true,
      message: 'Prescription received and queued for pharmacist verification',
      prescription: rx
    }, { status: 201 });
  } catch (error) {
    console.error('POST /api/prescriptions error:', error);
    return NextResponse.json({ success: false, error: 'Failed to submit prescription' }, { status: 500 });
  }
}
