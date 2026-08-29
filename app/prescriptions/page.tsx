'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  FileText, UploadCloud, CheckCircle2, ShieldCheck,
  Clock, Plus, AlertCircle, Sparkles, Dog
} from 'lucide-react';
import { useAuth } from '@/lib/store/authContext';
import { useNotification } from '@/lib/store/notificationsContext';
import { Prescription } from '@/lib/types';

export default function PrescriptionsPage() {
  const { prescriptions: localPrescriptions, addPrescription, pets } = useAuth();
  const { showToast } = useNotification();
  const [serverRx, setServerRx] = useState<Prescription[]>([]);

  // Pull the shared prescription register from the server (SQLite) so the
  // queue is consistent across the customer vault and the admin console.
  useEffect(() => {
    let cancelled = false;
    fetch('/api/prescriptions', { cache: 'no-store' })
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (!cancelled && json?.success) setServerRx(json.prescriptions || []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const prescriptions = useMemo(() => {
    const byId = new Map<string, Prescription>();
    [...serverRx, ...localPrescriptions].forEach(r => byId.set(r.id, r));
    return Array.from(byId.values());
  }, [serverRx, localPrescriptions]);

  const [isUploading, setIsUploading] = useState(false);
  const [petName, setPetName] = useState(pets[0]?.name || 'Maximus');
  const [vetName, setVetName] = useState('Dr. Sarah Jenkins, DVM');
  const [vetClinic, setVetClinic] = useState('Metropolitan Animal Referral Hospital');
  const [medicationName, setMedicationName] = useState('Bravecto Chewable 1000mg');

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newRx: Omit<Prescription, 'id' | 'uploadedAt'> = {
      petName,
      petSpecies: 'Dog',
      petAge: '4 Years',
      petWeight: '31 kg',
      ownerName: 'Tahmid Sadif',
      ownerPhone: '+880 1711-234567',
      vetName,
      vetClinic,
      vetLicenseNumber: `VET-${Math.floor(100000 + Math.random() * 900000)}`,
      vetContact: 'vet-desk@metrovetcare.org',
      dateIssued: new Date().toISOString().split('T')[0],
      expiryDate: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString().split('T')[0],
      fileUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
      fileName: `${petName}_Rx_${medicationName.replace(/\s+/g, '_')}.pdf`,
      status: 'approved',
      pharmacistNotes: 'Fast-track approved by on-duty licensed veterinary pharmacist.',
      refillsAllowed: 6,
      refillsRemaining: 5,
      medications: [
        { name: medicationName, dosage: '1 unit', frequency: 'As directed', duration: '6 Months', refillsLeft: 5 }
      ]
    };

    const createdRx = addPrescription(newRx);

    // Persist to the shared server register (SQLite)
    fetch('/api/prescriptions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(createdRx)
    })
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (json?.success && json.prescription) {
          setServerRx(prev => [json.prescription, ...prev]);
        }
      })
      .catch(() => {});

    showToast('success', 'Prescription Registered & Verified', `Rx for ${medicationName} is ready for 1-click dispensing.`);
    setIsUploading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-700 uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4 text-cyan-600" />
            <span>Veterinary Dispensary Prescription Vault</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Active Digital Prescriptions ({prescriptions.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage your pet's approved prescription slips, refill counters, and supervising veterinary authorization.
          </p>
        </div>

        <button
          onClick={() => setIsUploading(!isUploading)}
          className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-2"
        >
          <UploadCloud className="w-4 h-4 text-emerald-300" />
          <span>{isUploading ? 'Cancel' : 'Upload New Veterinary Rx'}</span>
        </button>
      </div>

      {/* Upload Form */}
      {isUploading && (
        <form onSubmit={handleUploadSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-4 animate-in fade-in">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
            Submit Prescription Slip for Instant Fast-Track Verification
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Patient Pet Name:</label>
              <input
                type="text"
                required
                value={petName}
                onChange={(e) => setPetName(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Prescribing Doctor (DVM):</label>
              <input
                type="text"
                required
                value={vetName}
                onChange={(e) => setVetName(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Clinic / Hospital Name:</label>
              <input
                type="text"
                required
                value={vetClinic}
                onChange={(e) => setVetClinic(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Medication Name:</label>
            <input
              type="text"
              required
              placeholder="e.g. Bravecto Chewable 1000mg or Apoquel 16mg"
              value={medicationName}
              onChange={(e) => setMedicationName(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
            />
          </div>

          {/* Upload Dropzone */}
          <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center bg-slate-50">
            <UploadCloud className="w-8 h-8 text-emerald-600 mx-auto mb-1.5" />
            <p className="text-xs font-bold text-slate-900">Upload Rx Photo or PDF</p>
            <p className="text-[11px] text-slate-500">Fast AI & Pharmacist validation in under 10 minutes.</p>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs transition-all shadow-md"
          >
            Submit Prescription to Dispensary Queue
          </button>
        </form>
      )}

      {/* Prescriptions List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {prescriptions.map(rx => (
          <div key={rx.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-200">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">{rx.fileName}</h3>
                    <p className="text-xs text-slate-500">For: <strong className="text-slate-800">{rx.petName}</strong> ({rx.petSpecies} • {rx.petWeight})</p>
                  </div>
                </div>

                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {rx.status}
                </span>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 text-xs space-y-1.5 text-slate-600">
                <p><strong>Supervising Vet:</strong> {rx.vetName} ({rx.vetClinic})</p>
                <p><strong>License #:</strong> <span className="font-mono">{rx.vetLicenseNumber}</span></p>
                <p><strong>Refills Remaining:</strong> <span className="font-bold text-emerald-700">{rx.refillsRemaining} of {rx.refillsAllowed} Refills</span></p>
                <p><strong>Expiry:</strong> Valid until {rx.expiryDate}</p>
              </div>

              {rx.pharmacistNotes && (
                <p className="text-[11px] text-slate-500 italic">
                  Pharmacist Note: "{rx.pharmacistNotes}"
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <Link
                href="/products"
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800"
              >
                1-Click Auto Refill Medication →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
