'use client';

import React, { useState } from 'react';
import { 
  AlertTriangle, ShieldCheck, CheckCircle2, 
  Info, AlertOctagon, Sparkles, Plus, Trash2, ArrowRight 
} from 'lucide-react';
import { DRUG_INTERACTIONS } from '@/lib/data/interactionsData';
import { INITIAL_PRODUCTS } from '@/lib/data/initialProducts';

export default function InteractionCheckerPage() {
  const [selectedMeds, setSelectedMeds] = useState<string[]>([
    'Rimadyl (Carprofen)',
    'Metacam (Meloxicam)'
  ]);

  const allAvailableMeds = [
    'Rimadyl (Carprofen)',
    'Metacam (Meloxicam)',
    'Prednisone / Corticosteroids',
    'Vetmedin (Pimobendan)',
    'Furosemide (Lasix)',
    'Clavamox (Amoxicillin-Clavulanate)',
    'Pro-Pectalin Probiotics',
    'Apoquel (Oclacitinib)',
    'Cytopoint (Lokivetmab)',
    'Bravecto (Fluralaner)',
    'Simparica Trio',
    'Gabapentin',
    'Denamarin (SAMe)',
    'Galliprant'
  ];

  const handleAddMed = (med: string) => {
    if (!selectedMeds.includes(med) && selectedMeds.length < 5) {
      setSelectedMeds(prev => [...prev, med]);
    }
  };

  const handleRemoveMed = (med: string) => {
    setSelectedMeds(prev => prev.filter(m => m !== med));
  };

  // Find all pairwise interactions
  const detectedInteractions = [];
  for (let i = 0; i < selectedMeds.length; i++) {
    for (let j = i + 1; j < selectedMeds.length; j++) {
      const med1 = selectedMeds[i].toLowerCase();
      const med2 = selectedMeds[j].toLowerCase();

      const found = DRUG_INTERACTIONS.find(interaction => {
        const d1 = interaction.drug1.toLowerCase();
        const d2 = interaction.drug2.toLowerCase();
        return (med1.includes(d1.split(' ')[0]) && med2.includes(d2.split(' ')[0])) ||
               (med2.includes(d1.split(' ')[0]) && med1.includes(d2.split(' ')[0]));
      });

      if (found) {
        detectedInteractions.push(found);
      }
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <span>Veterinary Clinical Pharmacology</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Pet Drug Interaction Checker
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Cross-reference companion animal pharmaceuticals, NSAIDs, steroids, antibiotics, and supplements to prevent fatal contraindications.
        </p>
      </div>

      {/* Main Selector & Evaluation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Active Medicine List */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
            Selected Medications ({selectedMeds.length})
          </h3>

          <div className="space-y-2">
            {selectedMeds.map(med => (
              <div
                key={med}
                className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between text-xs font-bold text-slate-900"
              >
                <span>{med}</span>
                <button
                  onClick={() => handleRemoveMed(med)}
                  className="text-slate-400 hover:text-rose-600 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Add Medicine Dropdown */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-700">
              Add Another Medication to Test:
            </label>
            <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
              {allAvailableMeds.filter(m => !selectedMeds.includes(m)).map(m => (
                <button
                  key={m}
                  onClick={() => handleAddMed(m)}
                  className="text-[11px] font-semibold bg-slate-100 hover:bg-emerald-50 hover:text-emerald-900 hover:border-emerald-300 border border-slate-200 px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>{m}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Clinical Interaction Analysis */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
            Clinical Safety Report
          </h3>

          {detectedInteractions.length === 0 ? (
            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-200 text-emerald-900 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>No Severe Direct Contraindications Detected</span>
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                The selected combination has no known high-risk fatal collisions in our veterinary database. However, always space antibiotics and oral probiotics by 2 to 3 hours, and administer NSAIDs strictly with meals.
              </p>
            </div>
          ) : (
            detectedInteractions.map(interaction => {
              const isSevere = interaction.severity === 'Severe Contraindication';
              const isCaution = interaction.severity === 'Caution / Monitor';

              return (
                <div
                  key={interaction.id}
                  className={`p-6 rounded-3xl border shadow-sm space-y-3 ${
                    isSevere
                      ? 'bg-rose-50 border-rose-200 text-rose-950'
                      : isCaution
                      ? 'bg-amber-50 border-amber-200 text-amber-950'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-rose-200/50 pb-2">
                    <span className="font-extrabold text-xs">
                      {interaction.drug1} + {interaction.drug2}
                    </span>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      isSevere ? 'bg-rose-600 text-white' : isCaution ? 'bg-amber-500 text-slate-950' : 'bg-emerald-600 text-white'
                    }`}>
                      {interaction.severity}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{interaction.effect}</h4>
                    <p className="text-xs mt-1 text-slate-700 leading-relaxed">{interaction.clinicalAdvice}</p>
                  </div>

                  <div className="text-[11px] font-semibold text-slate-500">
                    Species Affected: {interaction.speciesAffected.join(', ')}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
