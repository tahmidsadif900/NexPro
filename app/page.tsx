'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, Sparkles, Stethoscope, Calculator, 
  AlertTriangle, Truck, Clock, Star, ArrowRight, 
  Heart, CheckCircle2, ChevronRight, Dog, Cat, Bird, 
  Flame, Award, Lock, Zap 
} from 'lucide-react';
import { VET_DOCTORS } from '@/lib/data/vetsData';
import { INITIAL_REVIEWS } from '@/lib/data/samplePets';
import { ProductCard } from '@/components/products/ProductCard';
import { useCurrency } from '@/lib/store/currencyContext';
import { useCart } from '@/lib/store/cartContext';
import { useProducts } from '@/lib/hooks/useProducts';

export default function HomePage() {
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();
  const { products: liveProducts } = useProducts();

  // Flash Sale Countdown Timer (Simulated)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Quick Hero Dosage Selector State
  const [heroSpecies, setHeroSpecies] = useState<'Dog' | 'Cat' | 'Bird'>('Dog');
  const [heroWeight, setHeroWeight] = useState<number>(18);

  const featuredProducts = liveProducts.filter(p => p.featured).slice(0, 4);
  const flashSaleProducts = liveProducts.filter(p => p.flashSale).slice(0, 4);

  return (
    <div className="space-y-16 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-950 via-slate-900 to-slate-950 text-white pt-10 pb-20 px-4 sm:px-6 lg:px-8 border-b border-teal-900/40">
        
        {/* Background glow ornaments */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>FDA/NADA Licensed Veterinary Digital Dispensary</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              Trusted Pet Medicines <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                Dispensed With Love & Care
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              Genuine veterinary pharmaceuticals for dogs, cats, birds, and small pets. Supervised by licensed DVM veterinarians, cold-chain temperature tracked, and delivered express to your doorstep.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="px-7 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold rounded-2xl text-sm shadow-xl shadow-emerald-600/30 hover:scale-105 transition-all flex items-center gap-2"
              >
                <span>Browse 40+ Verified Medicines</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/dosage-calculator"
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-2xl text-sm transition-all flex items-center gap-2"
              >
                <Calculator className="w-4 h-4 text-teal-300" />
                <span>Pet Dosage Calculator</span>
              </Link>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-left">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-emerald-400">100%</p>
                <p className="text-xs text-slate-400">Authentic Batch Seal</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-cyan-400">&lt; 24h</p>
                <p className="text-xs text-slate-400">Cold-Chain Delivery</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-amber-400">4.96 ★</p>
                <p className="text-xs text-slate-400">From 10,000+ Pet Parents</p>
              </div>
            </div>
          </div>

          {/* Right Hero Interactive Widget: Instant Dose Finder */}
          <div className="lg:col-span-5 bg-slate-900/90 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-teal-500/30 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Instant Pet Dose Finder</h3>
                  <p className="text-[11px] text-slate-400">Calculate prevention dosage by weight</p>
                </div>
              </div>
              <span className="text-[10px] uppercase font-bold bg-emerald-400/20 text-emerald-300 px-2 py-0.5 rounded-full">
                Interactive
              </span>
            </div>

            {/* Species Selector */}
            <div className="grid grid-cols-3 gap-2">
              {(['Dog', 'Cat', 'Bird'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setHeroSpecies(s)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    heroSpecies === s
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  {s === 'Dog' && <Dog className="w-3.5 h-3.5" />}
                  {s === 'Cat' && <Cat className="w-3.5 h-3.5" />}
                  {s === 'Bird' && <Bird className="w-3.5 h-3.5" />}
                  <span>{s}</span>
                </button>
              ))}
            </div>

            {/* Weight Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-slate-300">
                <span>Pet Body Weight:</span>
                <span className="font-mono font-bold text-emerald-400">{heroWeight} kg ({(heroWeight * 2.2).toFixed(1)} lbs)</span>
              </div>
              <input
                type="range"
                min="1"
                max={heroSpecies === 'Bird' ? 2 : 60}
                value={heroWeight}
                onChange={(e) => setHeroWeight(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* Calculated Result Box */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
              <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider block">
                Recommended Prevention Schedule:
              </span>
              <h4 className="text-base font-extrabold text-white">
                {heroSpecies === 'Dog'
                  ? heroWeight > 20 ? 'Bravecto 1000mg Chew (20 - 40 kg)' : 'Bravecto 500mg Chew (10 - 20 kg)'
                  : heroSpecies === 'Cat'
                  ? 'Revolution Plus Medium Cats (Orange Tube)'
                  : 'Avi-Cal Avian Calcium & D3 Drops'}
              </h4>
              <p className="text-xs text-slate-400">
                {heroSpecies === 'Dog'
                  ? '1 Chewable every 12 weeks for continuous flea and tick protection.'
                  : heroSpecies === 'Cat'
                  ? '1 Topical tube monthly against heartworms, fleas, ticks, and mites.'
                  : '5ml per 250ml clean daily drinking water.'}
              </p>
            </div>

            <Link
              href={`/products?species=${heroSpecies}`}
              className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>View Compatible Medications for {heroSpecies}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SPECIES QUICK SELECTOR STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
            Explore Healthcare by Species
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Choose Your Pet Category
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { name: 'Dogs', icon: Dog, count: '24 Medications', color: 'from-amber-500/10 to-orange-500/10 border-amber-200 text-amber-900', query: 'Dog' },
            { name: 'Cats', icon: Cat, count: '18 Medications', color: 'from-teal-500/10 to-emerald-500/10 border-teal-200 text-teal-900', query: 'Cat' },
            { name: 'Birds', icon: Bird, count: '8 Supplements', color: 'from-cyan-500/10 to-blue-500/10 border-cyan-200 text-cyan-900', query: 'Bird' },
            { name: 'Rabbits & Small', icon: Heart, count: '7 GI & Dental', color: 'from-purple-500/10 to-pink-500/10 border-purple-200 text-purple-900', query: 'Small Pet' },
            { name: 'Equine / Horse', icon: Award, count: '6 Joint & Mobility', color: 'from-emerald-500/10 to-teal-500/10 border-emerald-200 text-emerald-900', query: 'Horse' },
            { name: 'Aquatic & Fish', icon: ShieldCheck, count: '5 Antibiotics', color: 'from-blue-500/10 to-indigo-500/10 border-blue-200 text-blue-900', query: 'Aquatic' },
          ].map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={`/products?species=${cat.query}`}
                className={`p-5 rounded-2xl bg-gradient-to-b ${cat.color} border hover:shadow-lg hover:scale-105 transition-all text-center flex flex-col items-center justify-center gap-2 group`}
              >
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-slate-800" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">{cat.name}</h3>
                <p className="text-[11px] text-slate-500">{cat.count}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FLASH SALE WITH COUNTDOWN TIMER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-rose-950 text-white rounded-3xl p-6 sm:p-8 border border-rose-900/50 shadow-2xl">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 border-b border-rose-900/60 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <Flame className="w-6 h-6 text-rose-500 animate-bounce" />
                <h2 className="text-xl sm:text-2xl font-black">
                  Flash Pharmacy Sale • Limited Batches
                </h2>
              </div>
              <p className="text-xs text-rose-200 mt-1">
                Save up to 20% on top veterinary flea, tick, and arthritis treatments.
              </p>
            </div>

            {/* Countdown Clock */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-rose-300 uppercase">Ends in:</span>
              <div className="flex items-center gap-1 font-mono text-sm font-black">
                <span className="bg-rose-900/80 px-2.5 py-1 rounded-lg border border-rose-700">
                  {String(timeLeft.hours).padStart(2, '0')}h
                </span>
                <span>:</span>
                <span className="bg-rose-900/80 px-2.5 py-1 rounded-lg border border-rose-700">
                  {String(timeLeft.minutes).padStart(2, '0')}m
                </span>
                <span>:</span>
                <span className="bg-rose-900/80 px-2.5 py-1 rounded-lg border border-rose-700">
                  {String(timeLeft.seconds).padStart(2, '0')}s
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-slate-900">
            {flashSaleProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED VETERINARY MEDICATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
              Top Recommended by Veterinarians
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Essential Healthcare & Treatments
            </h2>
          </div>

          <Link
            href="/products"
            className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
          >
            <span>View all 40+ Medicines</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 24/7 AI EMERGENCY VET & TRIAGE SPOTLIGHT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-rose-500/30 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-400/30">
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
              <span>Instant Pet Emergency Guidance</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-black leading-tight">
              Is Your Pet Showing Symptoms? <br />
              <span className="text-rose-400">Ask Our 24/7 AI Veterinary Triage</span>
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed">
              Instant evaluation for chocolate ingestion, sudden vomiting, limping, flea allergies, or toxic plant exposure. Get immediate severity ratings (🟢 Safe, 🟡 Schedule Visit, 🔴 Emergency Hospital) within seconds.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/emergency-vet"
                className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-extrabold rounded-2xl text-xs shadow-lg transition-all flex items-center gap-2"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                <span>Start AI Emergency Triage Now</span>
              </Link>

              <Link
                href="/interaction-checker"
                className="px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-2xl text-xs transition-all flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Check Drug Contraindications</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VETERINARIAN DOCTORS SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">
            Licensed Veterinary Team
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Meet Our On-Duty Veterinarians
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-lg mx-auto">
            Our supervising DVM doctors review all prescriptions and are available for 10-minute digital tele-consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VET_DOCTORS.map(vet => (
            <div key={vet.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100">
                  <img
                    src={vet.avatar}
                    alt={vet.name}
                    className="w-full h-full object-cover"
                  />
                  {vet.isOnline && (
                    <span className="absolute bottom-2.5 right-2.5 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Online Now
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">{vet.name}</h4>
                  <p className="text-xs text-emerald-700 font-semibold mt-0.5">{vet.specialization}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{vet.clinic}</p>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1 text-amber-500 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{vet.rating}</span>
                  </div>
                  <span>{vet.experienceYears} Years Exp</span>
                </div>
              </div>

              <Link
                href="/vet-consult"
                className="mt-4 w-full py-2 bg-slate-900 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl text-center transition-colors shadow-xs"
              >
                Book Tele-Consult ({formatPrice(vet.consultationFee)})
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* VERIFIED REVIEWS & PAW TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              10,000+ Happy Tails
            </span>
            <h2 className="text-2xl sm:text-3xl font-black mt-1">
              Loved by Pets, Trusted by Pet Parents
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INITIAL_REVIEWS.map(r => (
              <div key={r.id} className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/60 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-2">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <h4 className="text-xs font-bold text-white leading-snug">"{r.title}"</h4>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{r.comment}</p>
                </div>

                <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-[11px] text-slate-400">
                  <div>
                    <strong className="text-white block">{r.userName}</strong>
                    <span>{r.petName}</span>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded text-[10px]">
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
