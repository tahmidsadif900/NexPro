'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck, ShoppingCart, Stethoscope, FileText, Truck,
  Calculator, DollarSign, KeyRound, Palette, Boxes, CreditCard,
  Rocket, CheckCircle2, ChevronRight, Lock
} from 'lucide-react';

const FEATURES = [
  {
    icon: ShoppingCart,
    title: 'Online Storefront',
    desc: 'Medicine catalog, search & filters, cart, multi-currency checkout with card, bKash, Nagad & Cash-on-Delivery — plus a PDF tax invoice on every order.'
  },
  {
    icon: Stethoscope,
    title: 'Pharmacist / Admin Console',
    desc: 'Revenue analytics, inventory management (add medicines, stock, delete), batch & expiry tracking and the full order fulfillment pipeline.'
  },
  {
    icon: FileText,
    title: 'Prescription (Rx) System',
    desc: 'Customers upload vet slips, you approve or reject in one click. Refill counters are tracked automatically.'
  },
  {
    icon: Truck,
    title: 'Order Tracking',
    desc: 'Every order gets a tracking number your customers can check from any device — cold-chain style status steps included.'
  },
  {
    icon: Calculator,
    title: 'Clinical Tool Suite',
    desc: 'Dosage calculator, drug-interaction checker, 24/7 AI emergency triage and tele-vet consultation booking.'
  },
  {
    icon: DollarSign,
    title: 'Multi-Currency Billing',
    desc: 'USD, Bangladeshi Taka (৳), Euro & Pound — customers see prices in their own currency instantly.'
  }
];

const FIRST_STEPS = [
  { icon: KeyRound, title: 'Change the admin password', desc: 'Register your own account at /auth/register (or reset via the forgot-password flow) so only you hold the console keys.' },
  { icon: Palette, title: 'Make it yours', desc: 'Store name, colors and logo live in app/layout.tsx, components/layout/Navbar.tsx and Footer.tsx.' },
  { icon: Boxes, title: 'Load your real catalog', desc: 'The seeded medicines are samples. Add your own in /admin → Inventory — price, stock, Rx requirement, everything.' },
  { icon: CreditCard, title: 'Connect your payments', desc: 'Point bKash / Nagad / card / insurance billing to your own merchant accounts in the checkout flow.' },
  { icon: Rocket, title: 'Place a test order', desc: 'Buy a sample medicine yourself end-to-end, then fulfil it from /admin → Orders. When it feels right — go live.' }
];

export default function WelcomePage() {
  const [email, setEmail] = useState('admin@petmedicare.pro');
  const [password, setPassword] = useState('Admin@123');
  const [copied, setCopied] = useState(false);

  const copyCredentials = async () => {
    try {
      await navigator.clipboard.writeText(`admin@petmedicare.pro  /  Admin@123`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Top bar */}
      <nav className="border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-sm font-black">
              P
            </div>
            <span className="text-sm font-extrabold tracking-tight">PetMediCare Pro</span>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
              YOUR STORE IS LIVE
            </span>
          </div>
          <Link
            href="/"
            className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1"
          >
            Visit store <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-10 text-center space-y-5 relative">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
          <div className="absolute top-10 right-1/4 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold mb-5">
            <ShieldCheck className="w-4 h-4" />
            <span>You just became a pharmacy owner</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Welcome. Your pet medicine<br className="sm:hidden" /> store is ready.
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto mt-4">
            Everything is already running — storefront, checkout, prescriptions,
            inventory and analytics. No software to install, nothing to configure
            to start. Log in below and take the keys.
          </p>
        </div>

        {/* Admin access card */}
        <div className="relative max-w-md mx-auto bg-white/[0.04] border border-white/10 backdrop-blur rounded-3xl p-6 text-left space-y-4 shadow-2xl">
          <div className="flex items-center gap-2 text-emerald-400">
            <Lock className="w-4 h-4" />
            <span className="text-xs font-extrabold uppercase tracking-wider">Owner / Admin Access</span>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Password</label>
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <Link
              href="/auth/login"
              className="flex-1 text-center px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl text-xs font-extrabold transition-all shadow-lg"
            >
              Log in to the Console →
            </Link>
            <button
              onClick={copyCredentials}
              className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-slate-300 transition-all"
            >
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>

          <p className="text-[10px] text-slate-500 leading-relaxed">
            ⚠️ Before you open the store to the public, register your own account
            at <span className="font-mono text-slate-400">/auth/register</span> and
            stop using these default credentials.
          </p>
        </div>
      </div>

      {/* What's inside */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <h2 className="text-xs font-extrabold text-slate-500 uppercase tracking-[0.2em] text-center">
          What you just bought
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-white/[0.03] border border-white/10 rounded-3xl p-5 space-y-2 hover:border-emerald-500/30 transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold">{f.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* First 5 minutes */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <h2 className="text-xs font-extrabold text-slate-500 uppercase tracking-[0.2em] text-center">
          Your first five minutes
        </h2>
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl divide-y divide-white/5">
          {FIRST_STEPS.map((s, i) => (
            <div key={s.title} className="flex items-start gap-4 p-5">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center text-xs font-black flex-shrink-0">
                {i + 1}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <s.icon className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <h3 className="text-sm font-extrabold">{s.title}</h3>
                </div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            <span className="font-bold text-slate-300">Everything runs from one URL.</span>{' '}
            No installs, no servers to configure — the whole platform (store + database)
            is hosted for you.
          </p>
          <Link
            href="/"
            className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            I'm ready — open my store
          </Link>
        </div>
      </div>
    </div>
  );
}
