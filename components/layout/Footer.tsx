'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Shield, Award, Truck, CheckCircle2, Phone, Mail, 
  MapPin, Heart, ArrowRight, Lock, Sparkles, AlertCircle 
} from 'lucide-react';
import { useNotification } from '@/lib/store/notificationsContext';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useNotification();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      showToast('success', 'Promo Code Unlocked!', 'Use code WELCOME15 at checkout for 15% off your first pet medication order.');
      setEmail('');
    } else {
      showToast('error', 'Invalid Email', 'Please provide a valid email address.');
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      {/* Top Veterinary Trust Badges */}
      <div className="border-b border-slate-800/80 bg-slate-900/50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-800/40 border border-slate-700/50">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex-shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Genuine Pharmacy</h4>
              <p className="text-xs text-slate-400 mt-0.5">Sourced directly from certified manufacturers & FDA/NADA licensed distributors.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-800/40 border border-slate-700/50">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20 flex-shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Express Cold-Chain Delivery</h4>
              <p className="text-xs text-slate-400 mt-0.5">Temperature-controlled packaging with live digital tracking on all orders.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-800/40 border border-slate-700/50">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Supervising DVM Pharmacists</h4>
              <p className="text-xs text-slate-400 mt-0.5">Every prescription is reviewed and double-checked by a licensed Doctor of Veterinary Medicine.</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-800/40 border border-slate-700/50">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex-shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Zero-Fee Auto Refills</h4>
              <p className="text-xs text-slate-400 mt-0.5">Subscribe & save 10% on routine medications. Cancel or pause anytime in 1 click.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg">
                <Shield className="w-6 h-6" />
              </div>
              <span className="text-xl font-black text-white">
                PetMediCare<span className="text-emerald-400">™</span> Pro
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The premier veterinary digital pharmacy for companion animals, equines, and exotics. Providing accessible, certified prescription dispensing, interactive dosage calculators, drug interaction safety, and 24/7 AI triage guidance.
            </p>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>24/7 Pharmacy Helpline: <strong className="text-white">+1 (800) 555-PETRX</strong></span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Pharmacist Inquiry: <strong className="text-white">rx@petmedicare.pro</strong></span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Licensed Central Dispensary: Dhaka & New York Hubs</span>
              </div>
            </div>
          </div>

          {/* Species Categories */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Browse by Pet
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/products?species=Dog" className="hover:text-emerald-400 transition-colors">🐶 Canine Medications</Link></li>
              <li><Link href="/products?species=Cat" className="hover:text-emerald-400 transition-colors">🐱 Feline Healthcare</Link></li>
              <li><Link href="/products?species=Bird" className="hover:text-emerald-400 transition-colors">🦜 Avian & Parrots</Link></li>
              <li><Link href="/products?species=Small Pet" className="hover:text-emerald-400 transition-colors">🐰 Rabbits & Small Pets</Link></li>
              <li><Link href="/products?species=Horse" className="hover:text-emerald-400 transition-colors">🐎 Equine & Joint Care</Link></li>
              <li><Link href="/products?species=Aquatic" className="hover:text-emerald-400 transition-colors">🐠 Fish & Aquatic Health</Link></li>
            </ul>
          </div>

          {/* Clinical Tools */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Veterinary Tools
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/dosage-calculator" className="hover:text-teal-400 transition-colors font-medium">⚡ Interactive Dose Calculator</Link></li>
              <li><Link href="/interaction-checker" className="hover:text-teal-400 transition-colors font-medium">⚠️ Drug Interaction Checker</Link></li>
              <li><Link href="/emergency-vet" className="hover:text-rose-400 transition-colors font-medium text-rose-400">🚨 24/7 AI Emergency Triage</Link></li>
              <li><Link href="/pets" className="hover:text-teal-400 transition-colors">🐾 PawPassport™ Pet Vault</Link></li>
              <li><Link href="/prescriptions" className="hover:text-teal-400 transition-colors">📋 Digital Rx Upload & Refills</Link></li>
              <li><Link href="/vet-consult" className="hover:text-teal-400 transition-colors">🩺 Tele-Vet Video Booking</Link></li>
              <li><Link href="/admin" className="hover:text-amber-400 transition-colors">👨‍⚕️ Pharmacist Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* Newsletter Signup & Coupon */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Get 15% Off
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Subscribe to get monthly flea/tick refill reminders and instant 15% discount coupon!
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="w-full py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Claim 15% Promo Code</span>
              </button>
            </form>
          </div>
        </div>

        {/* Payment Methods & Disclaimers */}
        <div className="border-t border-slate-800/80 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-slate-300">Accepted Payments & Billing:</span>
            <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded-md text-[11px] font-mono text-slate-200">Visa / Mastercard</span>
            <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded-md text-[11px] font-mono text-slate-200">Apple Pay & Google Pay</span>
            <span className="px-2 py-1 bg-pink-950/40 border border-pink-500/30 rounded-md text-[11px] font-mono text-pink-300 font-bold">bKash Direct</span>
            <span className="px-2 py-1 bg-orange-950/40 border border-orange-500/30 rounded-md text-[11px] font-mono text-orange-300 font-bold">Nagad Pay</span>
            <span className="px-2 py-1 bg-emerald-950/40 border border-emerald-500/30 rounded-md text-[11px] font-mono text-emerald-300">Cash on Delivery</span>
            <span className="px-2 py-1 bg-cyan-950/40 border border-cyan-500/30 rounded-md text-[11px] font-mono text-cyan-300">Pet Insurance Direct Claim</span>
          </div>

          <p className="text-[11px] text-slate-500">
            © 2026 PetMediCare™ Pro. All rights reserved. Registered Veterinary Pharmacy #984210.
          </p>
        </div>

        <div className="mt-4 p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-[10px] text-slate-500 leading-relaxed text-center">
          <strong className="text-slate-400">Veterinary Legal & Pharmacy Notice:</strong> Prescription medications (marked with Rx) require valid authorization from a state-licensed veterinarian. PetMediCare dispenses FDA/NADA approved animal pharmaceuticals under strict oversight of licensed doctors of veterinary medicine.
        </div>
      </div>
    </footer>
  );
};
