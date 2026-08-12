import { NextResponse } from 'next/server';
import { Prescription } from '@/lib/types';

let currentPrescriptions: Prescription[] = [
  {
    id: 'rx-2026-001',
    petName: 'Maximus (Max)',
    petSpecies: 'Dog',
    petAge: '4 Years',
    petWeight: '31.5 kg',
    ownerName: 'Tahmid Sadif',
    ownerPhone: '+880 1711-234567',
    vetName: 'Dr. Sarah Jenkins, DVM',
    vetClinic: 'Metropolitan Veterinary Referral Center',
    vetLicenseNumber: 'VET-NY-984210',
    vetContact: 'vet-sarah@metrovetclinic.com',
    dateIssued: '2026-06-15',
    expiryDate: '2027-06-15',
    fileUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    fileName: 'Max_Apoquel_Veterinary_Rx_2026.pdf',
    status: 'approved',
    pharmacistNotes: 'Verified with Dr. Jenkins clinic.',
    refillsAllowed: 6,
    refillsRemaining: 4,
    medications: [
      { name: 'Apoquel 16mg Tablets', dosage: '1 tablet once daily', frequency: 'Daily with breakfast', duration: '6 Months', refillsLeft: 4 }
    ],
    uploadedAt: '2026-06-16T10:30:00Z'
  }
];

export async function GET() {
  return NextResponse.json({
    success: true,
    prescriptions: currentPrescriptions
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newRx: Prescription = {
      ...body,
      id: `rx-${Date.now()}`,
      status: body.status || 'pending',
      uploadedAt: new Date().toISOString(),
      refillsAllowed: body.refillsAllowed || 3,
      refillsRemaining: body.refillsRemaining || 3,
      medications: body.medications || [{ name: 'Veterinary Prescribed Rx', dosage: 'As directed', frequency: 'Daily', duration: '30 Days', refillsLeft: 3 }]
    };

    currentPrescriptions.unshift(newRx);

    return NextResponse.json({
      success: true,
      message: 'Prescription uploaded to pharmacy queue for fast verification',
      prescription: newRx
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to upload' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, status, pharmacistNotes } = body;
    
    currentPrescriptions = currentPrescriptions.map(rx => rx.id === id ? {
      ...rx,
      status,
      pharmacistNotes: pharmacistNotes || (status === 'approved' ? 'Verified by supervising pharmacist.' : 'Rejected due to illegible signature or expired license.')
    } : rx);

    return NextResponse.json({
      success: true,
      message: `Prescription ${id} set to ${status}`
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update prescription' }, { status: 500 });
  }
}
