'use client';

import React, { useState } from 'react';
import { 
  X, Calculator, ShieldAlert, CheckCircle2, 
  Utensils, Clock, AlertTriangle, Dog, Cat, Bird, Sparkles 
} from 'lucide-react';
import { Product } from '@/lib/types';
import { calculateDosage } from '@/lib/utils';
import { useAuth } from '@/lib/store/authContext';
import { useCart } from '@/lib/store/cartContext';
import { useNotification } from '@/lib/store/notificationsContext';

interface DosageCalculatorModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const DosageCalculatorModal: React.FC<DosageCalculatorModalProps> = ({
  product,
  isOpen,
  onClose
}) => {
  const { pets } = useAuth();
  const { addItem } = useCart();
  const { showToast } = useNotification();

  const [selectedPetId, setSelectedPetId] = useState<string>(pets[0]?.id || 'custom');
  const [species, setSpecies] = useState<string>(product.species[0] || 'Dog');
  const [weight, setWeight] = useState<number>(pets[0]?.weight || 15);
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');
  const [age, setAge] = useState<number>(3);

  if (!isOpen) return null;

  const handlePetSelect = (petId: string) => {
    setSelectedPetId(petId);
    if (petId === 'custom') return;
    const found = pets.find(p => p.id === petId);
    if (found) {
      setSpecies(found.species);
      setWeight(found.weight);
      setWeightUnit(found.weightUnit);
      setAge(found.age);
    }
  };

  const dosageResult = calculateDosage(product, species, weight, weightUnit);

  const handleAddCalculatedDose = () => {
    const attachedPet = pets.find(p => p.id === selectedPetId);
    addItem(
      product,
      1,
      'one-time',
      attachedPet?.id,
      attachedPet?.name || `${species} (${weight}${weightUnit})`
    );
    showToast('success', 'Calculated Dose Added', `${product.name} prepared with dosage for your pet.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-800 to-emerald-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white/10 text-teal-300">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold flex items-center gap-2">
                <span>Veterinary Dosage Calculator</span>
                <span className="bg-teal-400/20 text-teal-200 text-xs px-2 py-0.5 rounded-full font-mono">
                  Clinical Formula
                </span>
              </h3>
              <p className="text-xs text-teal-100 mt-0.5">
                Exact milligram & administration schedule for: <strong className="text-white">{product.name}</strong>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-teal-200 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Quick Pet Selector */}
          {pets.length > 0 && (
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Select from Saved PawPassport™ Pets:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {pets.map(pet => (
                  <button
                    key={pet.id}
                    onClick={() => handlePetSelect(pet.id)}
                    type="button"
                    className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                      selectedPetId === pet.id
                        ? 'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-500/20 font-semibold text-emerald-900'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    <img
                      src={pet.avatar}
                      alt={pet.name}
                      className="w-8 h-8 rounded-full object-cover border border-slate-200"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold truncate">{pet.name}</p>
                      <p className="text-[11px] text-slate-500">{pet.breed} • {pet.weight}{pet.weightUnit}</p>
                    </div>
                  </button>
                ))}
                
                <button
                  onClick={() => handlePetSelect('custom')}
                  type="button"
                  className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                    selectedPetId === 'custom'
                      ? 'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-500/20 font-semibold text-emerald-900'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold">Custom Pet Weight</span>
                </button>
              </div>
            </div>
          )}

          {/* Interactive Weight & Species Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Pet Species:
              </label>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-emerald-500"
              >
                <option value="Dog">🐶 Dog / Canine</option>
                <option value="Cat">🐱 Cat / Feline</option>
                <option value="Bird">🦜 Bird / Avian</option>
                <option value="Small Pet">🐰 Rabbit & Small Mammal</option>
                <option value="Horse">🐎 Equine / Horse</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Body Weight:
                </label>
                <div className="flex items-center gap-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setWeightUnit('kg')}
                    className={`px-2 py-0.5 rounded font-bold ${weightUnit === 'kg' ? 'bg-emerald-600 text-white' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                    kg
                  </button>
                  <button
                    type="button"
                    onClick={() => setWeightUnit('lbs')}
                    className={`px-2 py-0.5 rounded font-bold ${weightUnit === 'lbs' ? 'bg-emerald-600 text-white' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                    lbs
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  step="0.1"
                  min="0.5"
                  max="120"
                  value={weight}
                  onChange={(e) => setWeight(Math.max(0.1, parseFloat(e.target.value) || 1))}
                  className="w-24 px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 text-center focus:outline-none focus:border-emerald-500"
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
          </div>

          {/* Clinical Output Cards */}
          <div className="bg-emerald-950 text-white p-5 rounded-2xl space-y-4 border border-emerald-800 shadow-xl">
            <div className="flex items-center justify-between border-b border-emerald-800/80 pb-3">
              <span className="text-xs uppercase tracking-wider text-emerald-300 font-bold">
                Calculated Clinical Dose
              </span>
              <span className="text-xs bg-emerald-800 text-emerald-100 px-2 py-0.5 rounded-full font-mono">
                {weight} {weightUnit} ({dosageResult.weightKg} kg / {dosageResult.weightLbs} lbs)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-emerald-900/60 p-3.5 rounded-xl border border-emerald-700/50">
                <p className="text-xs text-emerald-300 font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Single Administration Dose:
                </p>
                <p className="text-base font-black text-white mt-1">
                  {dosageResult.recommendedDose}
                </p>
              </div>

              <div className="bg-emerald-900/60 p-3.5 rounded-xl border border-emerald-700/50">
                <p className="text-xs text-emerald-300 font-medium flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-cyan-400" /> Administration Frequency:
                </p>
                <p className="text-sm font-bold text-white mt-1">
                  {dosageResult.frequency}
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs text-emerald-100/90 pt-1">
              <div className="flex items-start gap-2">
                <Utensils className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Feeding Schedule:</strong> {dosageResult.withFood ? 'Administer with food or right after a meal.' : 'Administer on an empty stomach (1 hour before feeding).'}
                </p>
              </div>

              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-300 flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Clinical Threshold:</strong> {dosageResult.maxDailyThreshold}
                </p>
              </div>
            </div>
          </div>

          {/* Medication Warnings */}
          {dosageResult.warnings.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">Veterinary Precautions:</strong>
                <ul className="list-disc list-inside mt-1 space-y-0.5 text-[11px] text-amber-800">
                  {dosageResult.warnings.map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold rounded-xl text-xs transition-colors"
          >
            Close Calculator
          </button>

          <button
            onClick={handleAddCalculatedDose}
            className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            <span>Add This Dosage to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
