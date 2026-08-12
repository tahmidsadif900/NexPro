'use client';

import React, { useState } from 'react';
import { 
  X, FileText, UploadCloud, CheckCircle2, 
  ShieldCheck, AlertCircle, Sparkles, Stethoscope, PhoneCall 
} from 'lucide-react';
import { Product } from '@/lib/types';
import { useAuth } from '@/lib/store/authContext';
import { useNotification } from '@/lib/store/notificationsContext';

interface RxUploadModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const RxUploadModal: React.FC<RxUploadModalProps> = ({ product, isOpen, onClose }) => {
  const { prescriptions, addPrescription, pets } = useAuth();
  const { showToast } = useNotification();

  const [selectedRxId, setSelectedRxId] = useState<string>(prescriptions[0]?.id || 'new');
  const [vetName, setVetName] = useState('');
  const [vetClinic, setVetClinic] = useState('');
  const [petName, setPetName] = useState(pets[0]?.name || 'Maximus');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleUploadNew = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      addPrescription({
        petName: petName,
        petSpecies: 'Dog',
        petAge: '3 Years',
        petWeight: '25 kg',
        ownerName: 'Tahmid Sadif',
        ownerPhone: '+880 1711-234567',
        vetName: vetName || 'Dr. Jenkins, DVM',
        vetClinic: vetClinic || 'Central Animal Hospital',
        vetLicenseNumber: `VET-${Math.floor(100000 + Math.random() * 900000)}`,
        vetContact: 'clinic@vetcare.org',
        dateIssued: new Date().toISOString().split('T')[0],
        expiryDate: new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString().split('T')[0],
        fileUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
        fileName: `${petName}_${product.name.replace(/\s+/g, '_')}_Rx.pdf`,
        status: 'approved',
        pharmacistNotes: 'Fast-track verified by licensed attending veterinarian.',
        refillsAllowed: 6,
        refillsRemaining: 5,
        medications: [
          { name: product.name, dosage: '1 unit daily', frequency: 'Daily', duration: '6 Months', refillsLeft: 5 }
        ]
      });

      setIsSubmitting(false);
      showToast('success', 'Prescription Verified & Attached', `Rx for ${product.name} is now approved for dispensing.`);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 via-teal-800 to-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white/10 text-amber-300">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <span>Veterinary Prescription (Rx) Vault</span>
              </h3>
              <p className="text-xs text-amber-100 mt-0.5">
                Required for: <strong className="text-white">{product.name}</strong>
              </p>
            </div>
          </div>

          <button onClick={onClose} className="text-amber-200 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5">
          
          {/* Saved Prescriptions List */}
          {prescriptions.length > 0 && (
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Attach Existing Approved Prescription:
              </label>
              <div className="space-y-2">
                {prescriptions.map(rx => (
                  <div
                    key={rx.id}
                    onClick={() => setSelectedRxId(rx.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                      selectedRxId === rx.id
                        ? 'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-emerald-600" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">{rx.fileName}</p>
                        <p className="text-[11px] text-slate-500">
                          {rx.petName} ({rx.petSpecies}) • Issued by {rx.vetName} ({rx.vetClinic})
                        </p>
                      </div>
                    </div>

                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> {rx.status.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Or Upload a New Prescription */}
          <div className="border-t border-slate-200 pt-4">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <UploadCloud className="w-4 h-4 text-cyan-600" />
              <span>Or Upload / Fast-Track New Veterinary Rx:</span>
            </h4>

            <form onSubmit={handleUploadNew} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pet Patient Name:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maximus"
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Attending Vet Doctor:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Sarah Jenkins, DVM"
                    value={vetName}
                    onChange={(e) => setVetName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Veterinary Clinic / Hospital:
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Metropolitan Animal Medical Hospital"
                  value={vetClinic}
                  onChange={(e) => setVetClinic(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              {/* Upload Drop Zone Simulation */}
              <div className="border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-2xl p-4 text-center bg-slate-50 cursor-pointer transition-colors">
                <UploadCloud className="w-8 h-8 text-emerald-600 mx-auto mb-1.5" />
                <p className="text-xs font-bold text-slate-800">
                  Click to choose PDF or photo of paper prescription
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Supports JPG, PNG, PDF up to 25MB (Digital scan or phone snapshot)
                </p>
              </div>

              <div className="p-3 bg-cyan-50 border border-cyan-200 rounded-xl text-[11px] text-cyan-900 flex items-start gap-2">
                <Stethoscope className="w-4 h-4 text-cyan-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Don't have a prescription yet?</strong>
                  <p className="text-[10px] text-cyan-800">You can also schedule an online 10-minute video consultation with our on-duty licensed veterinary doctors.</p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Verifying with Vet Dispensary Database...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-300" />
                    <span>Attach Verified Rx to Medication</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
