import React from 'react';
import { ShieldCheck, Award, Stethoscope, Truck, Lock, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>Pharmacy License #VET-PHARM-2026-8891</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          About PetMediCare™ Pro Veterinary Dispensary
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          The certified digital veterinary healthcare network dedicated to making authentic pharmaceuticals accessible, safe, and transparent for companion animals and exotics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <Award className="w-8 h-8 text-emerald-600 mb-2" />
          <h3 className="text-base font-extrabold text-slate-900">100% Genuine Batches</h3>
          <p className="text-xs text-slate-500 leading-relaxed">Direct manufacturer partnerships with Zoetis, Merck Animal Health, Elanco, Boehringer Ingelheim, and Nutramax.</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <Truck className="w-8 h-8 text-teal-600 mb-2" />
          <h3 className="text-base font-extrabold text-slate-900">Cold-Chain Temperature</h3>
          <p className="text-xs text-slate-500 leading-relaxed">Strict continuous 2°C - 8°C cold monitoring for vaccines, monoclonal antibodies, and sensitive topical liquids.</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
          <Stethoscope className="w-8 h-8 text-cyan-600 mb-2" />
          <h3 className="text-base font-extrabold text-slate-900">Licensed DVM Oversight</h3>
          <p className="text-xs text-slate-500 leading-relaxed">Every prescription is verified against patient pet weight, age, breed, and drug-drug interactions before labeling.</p>
        </div>
      </div>
    </div>
  );
}
