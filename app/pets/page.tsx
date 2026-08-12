'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Dog, Cat, Bird, Plus, Trash2, Edit3, 
  ShieldCheck, Heart, AlertCircle, Calendar, Sparkles, Check 
} from 'lucide-react';
import { useAuth } from '@/lib/store/authContext';
import { useNotification } from '@/lib/store/notificationsContext';
import { PetProfile } from '@/lib/types';

export default function PetsPage() {
  const { pets, addPet, deletePet } = useAuth();
  const { showToast } = useNotification();

  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<'Dog' | 'Cat' | 'Bird' | 'Small Pet' | 'Horse'>('Dog');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState(3);
  const [weight, setWeight] = useState(20);
  const [weightUnit, setWeightUnit] = useState<'kg' | 'lbs'>('kg');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [isNeutered, setIsNeutered] = useState(true);
  const [allergies, setAllergies] = useState('');
  const [chronicConditions, setChronicConditions] = useState('');
  const [currentMedications, setCurrentMedications] = useState('');

  const handleCreatePet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addPet({
      name,
      species,
      breed: breed || `${species} Breed`,
      age,
      ageUnit: 'years',
      weight,
      weightUnit,
      gender,
      isNeutered,
      allergies: allergies ? allergies.split(',').map(s => s.trim()) : [],
      chronicConditions: chronicConditions ? chronicConditions.split(',').map(s => s.trim()) : [],
      currentMedications: currentMedications ? currentMedications.split(',').map(s => s.trim()) : [],
      avatar: species === 'Dog'
        ? 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80'
        : species === 'Cat'
        ? 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80'
        : 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=400&q=80'
    });

    showToast('success', 'Pet Passport Created!', `${name} added to PawPassport™ health registry.`);
    setIsAdding(false);
    setName('');
    setBreed('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">
            <Dog className="w-4 h-4 text-emerald-600" />
            <span>PawPassport™ Digital Health Vault</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            My Registered Pets ({pets.length})
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Store medical profiles, allergies, chronic conditions, and attach automatic weight-based dosing.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>{isAdding ? 'Cancel' : 'Add New Pet Profile'}</span>
        </button>
      </div>

      {/* Add Pet Form */}
      {isAdding && (
        <form onSubmit={handleCreatePet} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-4 animate-in fade-in">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
            Register New Pet Patient Profile
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Pet Name:</label>
              <input
                type="text"
                required
                placeholder="e.g. Bella"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Species:</label>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value as any)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
              >
                <option value="Dog">🐶 Dog / Canine</option>
                <option value="Cat">🐱 Cat / Feline</option>
                <option value="Bird">🦜 Bird / Parrot</option>
                <option value="Small Pet">🐰 Rabbit / Small Pet</option>
                <option value="Horse">🐎 Equine / Horse</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Breed:</label>
              <input
                type="text"
                placeholder="e.g. Golden Retriever"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Weight ({weightUnit}):</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.1"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
                />
                <button
                  type="button"
                  onClick={() => setWeightUnit(weightUnit === 'kg' ? 'lbs' : 'kg')}
                  className="px-3 py-2 bg-slate-200 text-slate-800 rounded-xl text-xs font-bold"
                >
                  {weightUnit}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Age (Years):</label>
              <input
                type="number"
                step="0.5"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Gender:</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Known Drug/Food Allergies (comma separated):</label>
              <input
                type="text"
                placeholder="e.g. Beef Protein, Penicillin"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Chronic Conditions (comma separated):</label>
              <input
                type="text"
                placeholder="e.g. Canine Atopic Dermatitis, Hip Dysplasia"
                value={chronicConditions}
                onChange={(e) => setChronicConditions(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs transition-all shadow-md"
          >
            Save Pet Passport Profile
          </button>
        </form>
      )}

      {/* Pet Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map(pet => (
          <div key={pet.id} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={pet.avatar}
                    alt={pet.name}
                    className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">{pet.name}</h3>
                    <p className="text-xs text-slate-500">{pet.breed} • {pet.species}</p>
                    <span className="inline-block mt-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {pet.weight} {pet.weightUnit} • {pet.age} {pet.ageUnit}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => deletePet(pet.id)}
                  className="text-slate-400 hover:text-rose-600 p-1"
                  title="Remove Pet"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Allergies & Conditions Badges */}
              <div className="space-y-2 text-xs">
                {pet.allergies.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Allergies:</span>
                    <div className="flex flex-wrap gap-1 mt-0.5">
                      {pet.allergies.map((a, i) => (
                        <span key={i} className="bg-rose-50 text-rose-800 text-[10px] font-semibold px-2 py-0.5 rounded-md border border-rose-200">
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {pet.chronicConditions.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Chronic Conditions:</span>
                    <div className="flex flex-wrap gap-1 mt-0.5">
                      {pet.chronicConditions.map((c, i) => (
                        <span key={i} className="bg-teal-50 text-teal-800 text-[10px] font-semibold px-2 py-0.5 rounded-md border border-teal-200">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <Link
                href={`/dosage-calculator`}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
              >
                <span>Calculate Dose for {pet.name} →</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
