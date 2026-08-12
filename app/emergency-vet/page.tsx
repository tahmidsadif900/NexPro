'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  AlertOctagon, Zap, PhoneCall, ShieldAlert, 
  Send, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Dog, Cat 
} from 'lucide-react';
import { TRIAGE_KNOWLEDGE } from '@/lib/data/triageKnowledge';

export default function EmergencyVetPage() {
  const [query, setQuery] = useState('');
  const [petSpecies, setPetSpecies] = useState('Dog');
  const [petWeight, setPetWeight] = useState(25);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleEvaluate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsEvaluating(true);

    try {
      const res = await fetch('/api/ai-vet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, petSpecies, petWeight })
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      console.error(e);
    }
    setIsEvaluating(false);
  };

  const quickSymptoms = [
    'Dog ate chocolate brownie',
    'Cat straining in litter box crying',
    'Dog has fleas and severe itching',
    'Sudden vomiting yellow foam',
    'Dog ate grapes / raisins',
    'Limping and joint stiffness'
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Banner Emergency Header */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-rose-950 text-white p-8 rounded-3xl border border-rose-800/60 shadow-2xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-400/30">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span>24/7 Veterinary Emergency Triage Network</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black leading-tight">
          AI Emergency Vet & Symptom Evaluation
        </h1>

        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Immediate triage guidance for pet poisoning, acute gastrointestinal distress, urethral obstruction, or trauma. Evaluated against certified veterinary critical care protocols.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-rose-300">
            <PhoneCall className="w-4 h-4 text-rose-400" />
            <span>Pet Poison Helpline: <strong>+1 (800) 213-6680</strong></span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300">
            <ShieldAlert className="w-4 h-4 text-emerald-400" />
            <span>On-Duty Dispensary Pharmacist: <strong>Online</strong></span>
          </div>
        </div>
      </div>

      {/* Main Interactive Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Symptom Input Form */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
            Describe What Happened to Your Pet
          </h3>

          <form onSubmit={handleEvaluate} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pet Species:</label>
                <select
                  value={petSpecies}
                  onChange={(e) => setPetSpecies(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
                >
                  <option value="Dog">🐶 Dog / Canine</option>
                  <option value="Cat">🐱 Cat / Feline</option>
                  <option value="Bird">🦜 Bird / Parrot</option>
                  <option value="Rabbit">🐰 Rabbit / Small Pet</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Body Weight (kg):</label>
                <input
                  type="number"
                  value={petWeight}
                  onChange={(e) => setPetWeight(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Enter Symptoms or Ingested Substance:
              </label>
              <textarea
                rows={4}
                required
                placeholder="e.g. My 25kg Golden Retriever ate dark chocolate brownie 30 minutes ago, or cat is crying in the litter box without peeing..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full p-3.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
              />
            </div>

            {/* Quick Prompts */}
            <div>
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Common Emergency Scenarios:
              </label>
              <div className="flex flex-wrap gap-1.5">
                {quickSymptoms.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="text-[11px] bg-slate-100 hover:bg-rose-50 hover:text-rose-900 border border-slate-200 px-2.5 py-1 rounded-lg transition-colors text-slate-700"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isEvaluating}
              className="w-full py-3.5 bg-gradient-to-r from-rose-600 to-red-700 hover:from-rose-700 hover:to-red-800 text-white font-extrabold rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-2"
            >
              {isEvaluating ? (
                <span>Analyzing Clinical Veterinary Triage...</span>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-amber-300" />
                  <span>Evaluate Emergency Severity Now</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column: AI Triage Output */}
        <div className="lg:col-span-6 space-y-5">
          {result ? (
            <div className={`p-6 sm:p-7 rounded-3xl border shadow-xl space-y-4 ${
              result.triageLevel === 'EMERGENCY_NOW'
                ? 'bg-rose-950 text-white border-rose-700'
                : result.triageLevel === 'VET_VISIT_SOON'
                ? 'bg-amber-950 text-white border-amber-700'
                : 'bg-emerald-950 text-white border-emerald-700'
            }`}>
              {/* Severity Banner */}
              <div className="flex items-center justify-between border-b border-white/20 pb-3">
                <span className="text-xs uppercase tracking-wider font-extrabold">
                  Triage Result
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                  result.triageLevel === 'EMERGENCY_NOW'
                    ? 'bg-rose-500 text-white animate-pulse'
                    : result.triageLevel === 'VET_VISIT_SOON'
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-emerald-400 text-slate-950'
                }`}>
                  {result.triageLevel === 'EMERGENCY_NOW' ? '🔴 Critical Emergency' : result.triageLevel === 'VET_VISIT_SOON' ? '🟡 Schedule Vet Visit' : '🟢 Safe Home Care'}
                </span>
              </div>

              <div className="space-y-2 text-xs leading-relaxed text-slate-200">
                <p className="font-bold text-white text-sm whitespace-pre-line">{result.responseText}</p>
              </div>

              {/* Immediate Actions */}
              {result.recommendations?.length > 0 && (
                <div className="bg-white/10 p-4 rounded-2xl border border-white/10 space-y-2">
                  <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                    Immediate Life-Saving Checklist:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-100">
                    {result.recommendations.map((rec: string, i: number) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Suggested Meds */}
              {result.suggestedMedications?.length > 0 && (
                <div className="pt-2">
                  <span className="text-xs font-bold text-emerald-300 block mb-2">
                    Relevant Pharmacological Solutions:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {result.suggestedMedications.map((med: string, i: number) => (
                      <Link
                        key={i}
                        href={`/products?q=${encodeURIComponent(med)}`}
                        className="text-xs bg-white text-slate-900 font-bold px-3 py-1.5 rounded-xl hover:bg-emerald-100 transition-colors shadow-xs"
                      >
                        {med} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Zap className="w-8 h-8 text-rose-500" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Waiting for symptom input</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Type what substance your pet ingested or symptoms observed to generate an instant clinical triage report.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
