'use client';

import React, { useState } from 'react';
import { 
  Stethoscope, Star, Clock, Calendar, CheckCircle2, 
  Video, PhoneCall, ShieldCheck, Sparkles 
} from 'lucide-react';
import { VET_DOCTORS } from '@/lib/data/vetsData';
import { useCurrency } from '@/lib/store/currencyContext';
import { useNotification } from '@/lib/store/notificationsContext';

export default function VetConsultPage() {
  const { formatPrice } = useCurrency();
  const { showToast } = useNotification();

  const [selectedVet, setSelectedVet] = useState(VET_DOCTORS[0]);
  const [selectedSlot, setSelectedSlot] = useState(selectedVet.availableSlots[0]);
  const [isBooked, setIsBooked] = useState(false);
  const [petName, setPetName] = useState('Maximus');

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBooked(true);
    showToast('success', 'Tele-Consultation Booked!', `Appointment with ${selectedVet.name} for ${petName} is confirmed for ${selectedSlot}.`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-900 text-xs font-bold">
          <Stethoscope className="w-4 h-4 text-cyan-600" />
          <span>Licensed Veterinary Tele-Medicine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Book Online Veterinary Tele-Consultation
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          10-minute HD video or audio appointments with licensed companion animal veterinarians for prescription renewals, second opinions, and allergy care.
        </p>
      </div>

      {/* Grid: Doctors & Booking */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Doctor Selection */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
            Select Your Attending Veterinarian:
          </h3>

          <div className="space-y-3">
            {VET_DOCTORS.map(vet => (
              <div
                key={vet.id}
                onClick={() => {
                  setSelectedVet(vet);
                  setSelectedSlot(vet.availableSlots[0]);
                }}
                className={`p-5 rounded-3xl border cursor-pointer transition-all flex items-start gap-4 ${
                  selectedVet.id === vet.id
                    ? 'border-cyan-600 bg-cyan-50/50 ring-2 ring-cyan-500/20 shadow-md'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <img
                  src={vet.avatar}
                  alt={vet.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
                />

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-extrabold text-slate-900">{vet.name}</h4>
                    <span className="text-xs font-black text-cyan-800 font-mono">
                      {formatPrice(vet.consultationFee)}
                    </span>
                  </div>

                  <p className="text-xs text-cyan-700 font-bold">{vet.specialization}</p>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{vet.bio}</p>

                  <div className="flex items-center gap-3 pt-1 text-xs text-slate-600">
                    <span className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {vet.rating}
                    </span>
                    <span>•</span>
                    <span>{vet.experienceYears} Years Exp</span>
                    <span>•</span>
                    <span className="text-emerald-700 font-semibold font-mono">{vet.clinic}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Appointment Time & Video Simulator */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
            Appointment Details with {selectedVet.name.split(',')[0]}
          </h3>

          {!isBooked ? (
            <form onSubmit={handleBooking} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pet Patient Name:</label>
                <input
                  type="text"
                  required
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Available Time Slot:</label>
                <div className="grid grid-cols-2 gap-2">
                  {selectedVet.availableSlots.map(slot => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all ${
                        selectedSlot === slot
                          ? 'bg-cyan-700 text-white shadow-xs'
                          : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>10-Minute Consultation:</span>
                  <span className="font-bold text-slate-900">{formatPrice(selectedVet.consultationFee)}</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Digital Prescription Slip:</span>
                  <span>INCLUDED</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-cyan-600 to-teal-700 hover:from-cyan-700 hover:to-teal-800 text-white font-extrabold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Video className="w-4 h-4 text-cyan-200" />
                <span>Confirm Tele-Consultation Appointment</span>
              </button>
            </form>
          ) : (
            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200 text-center space-y-3 animate-in fade-in">
              <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-extrabold text-emerald-950">Appointment Confirmed!</h4>
              <p className="text-xs text-emerald-800">
                You are scheduled with <strong>{selectedVet.name}</strong> for <strong>{petName}</strong> at <strong>{selectedSlot}</strong>.
              </p>
              <div className="p-3 bg-white rounded-xl border border-emerald-200 font-mono text-xs text-slate-700">
                Video Room URL: <span className="text-cyan-700 font-bold">https://meet.petmedicare.pro/room-vet-8849</span>
              </div>
              <button
                onClick={() => setIsBooked(false)}
                className="text-xs font-bold text-emerald-700 hover:underline"
              >
                Book another consultation
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
