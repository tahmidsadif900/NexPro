'use client';

import React, { useState } from 'react';
import { 
  Calculator, ShieldAlert, CheckCircle2, Utensils, 
  Clock, AlertTriangle, Dog, Cat, Bird, Sparkles, ArrowRight 
} from 'lucide-react';
import { INITIAL_PRODUCTS } from '@/lib/data/initialProducts';
import { calculateDosage } from '@/lib/utils';
import { useCart } from '@/lib/store/cartContext';
import { useNotification } from '@/lib/store/notificationsContext';
import { useProducts } from '@/lib/hooks/useProducts';

export default function DosageCalculatorPage() {
  const { addItem } = useCart();
  const { showToast } = useNotification();
  const { products: liveProducts } = useProducts();

  const [selectedProductId, setSelectedProductId] = useState<string>(INITIAL_PRODUCTS[0].id);
  const [species, setSpecies] = useState<'Dog' | 'Cat' | 'Bird' | 'Small Pet' | 'Horse'>('Dog');
  const [weight, setWeight] = useState<number>(20);
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');
  const [age, setAge] = useState<number>(4);

  const selectedProduct = liveProducts.find(p => p.id === selectedProductId) || liveProducts[0];
  const dosageResult = calculateDosage(selectedProduct, species, weight, weightUnit);

  const handleAddCalculatedMed = () => {
    addItem(
      selectedProduct,
      1,
      'one-time',
      undefined,
      `${species} (${weight}${weightUnit})`
    );
    showToast('success', 'Dosage Added to Cart', `${selectedProduct.name} dosage schedule placed into your cart.`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
          <Calculator className="w-4 h-4 text-emerald-700" />
          <span>Interactive Veterinary Dosing Formula</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Pet Medication Dosage Calculator
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Calculate safe, weight-adjusted milligrams, administration schedules, feeding guidelines, and safety thresholds for your pets.
        </p>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Inputs Form */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs space-y-5">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
            1. Pet Parameters & Medicine Choice
          </h3>

          {/* Select Medication */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Select Veterinary Medication:
            </label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500"
            >
              {liveProducts.map(p => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.genericName})
                </option>
              ))}
            </select>
          </div>

          {/* Species */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Pet Species:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Dog', 'Cat', 'Bird', 'Small Pet', 'Horse'] as const).map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpecies(s)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    species === s
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{s}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Body Weight Input & Slider */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700">
                Body Weight:
              </label>
              <div className="flex items-center gap-1 text-xs">
                <button
                  type="button"
                  onClick={() => setWeightUnit('kg')}
                  className={`px-2 py-0.5 rounded font-bold ${weightUnit === 'kg' ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}
                >
                  kg
                </button>
                <button
                  type="button"
                  onClick={() => setWeightUnit('lbs')}
                  className={`px-2 py-0.5 rounded font-bold ${weightUnit === 'lbs' ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}
                >
                  lbs
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="number"
                step="0.5"
                min="0.5"
                max="120"
                value={weight}
                onChange={(e) => setWeight(Math.max(0.1, parseFloat(e.target.value) || 1))}
                className="w-24 px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-center text-slate-900"
              />
              <input
                type="range"
                min="1"
                max={weightUnit === 'kg' ? 60 : 130}
                step="0.5"
                value={weight}
                onChange={(e) => setWeight(parseFloat(e.target.value))}
                className="flex-1 accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Pet Age */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Pet Age: {age} Years
            </label>
            <input
              type="range"
              min="0.5"
              max="20"
              step="0.5"
              value={age}
              onChange={(e) => setAge(parseFloat(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Right Output Card */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-gradient-to-b from-teal-950 via-slate-900 to-slate-950 text-white p-7 rounded-3xl border border-teal-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-teal-800/80 pb-3">
              <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                Calculated Clinical Schedule
              </span>
              <span className="text-xs bg-teal-800/60 text-teal-200 px-2.5 py-0.5 rounded-full font-mono">
                {weight} {weightUnit} ({dosageResult.weightKg} kg / {dosageResult.weightLbs} lbs)
              </span>
            </div>

            <div className="space-y-3">
              <div className="bg-teal-900/40 p-4 rounded-2xl border border-teal-700/50">
                <p className="text-xs text-teal-300 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Prescribed Dose:
                </p>
                <p className="text-lg font-black text-white mt-1">
                  {dosageResult.recommendedDose}
                </p>
              </div>

              <div className="bg-teal-900/40 p-4 rounded-2xl border border-teal-700/50">
                <p className="text-xs text-teal-300 font-semibold flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-cyan-400" /> Dosing Interval:
                </p>
                <p className="text-sm font-bold text-white mt-1">
                  {dosageResult.frequency}
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-teal-800/60">
              <div className="flex items-start gap-2">
                <Utensils className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                <p><strong>Feeding:</strong> {dosageResult.withFood ? 'Give with food to reduce GI upset.' : 'Give on an empty stomach 1 hour prior to meals.'}</p>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                <p><strong>Safety Threshold:</strong> {dosageResult.maxDailyThreshold}</p>
              </div>
            </div>

            <button
              onClick={handleAddCalculatedMed}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-200" />
              <span>Add Calculated Dose to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
