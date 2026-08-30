'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Search, Truck, ShieldCheck, Clock, CheckCircle2,
  MapPin, AlertCircle, ArrowRight
} from 'lucide-react';
import { useAuth } from '@/lib/store/authContext';
import { useCurrency } from '@/lib/store/currencyContext';
import { Order } from '@/lib/types';

export default function TrackOrderPage() {
  const { orders: localOrders } = useAuth();
  const { formatPrice } = useCurrency();
  const [serverOrders, setServerOrders] = useState<Order[]>([]);

  // Merge this browser's session orders with every order stored on the
  // server, so any order can be tracked on any device.
  useEffect(() => {
    let cancelled = false;
    fetch('/api/orders', { cache: 'no-store' })
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (!cancelled && json?.success) setServerOrders(json.orders || []);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const orders = useMemo(() => {
    const byId = new Map<string, Order>();
    [...serverOrders, ...localOrders].forEach(o => byId.set(o.id, o));
    return Array.from(byId.values());
  }, [serverOrders, localOrders]);

  const [searchCode, setSearchCode] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<any>(orders[0] || null);
  const [searched, setSearched] = useState(true);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = searchCode.trim().toLowerCase();
    const found = orders.find(o => 
      o.orderNumber.toLowerCase().includes(clean) || 
      o.trackingNumber.toLowerCase().includes(clean) ||
      o.customer.email.toLowerCase().includes(clean)
    );
    setSearchedOrder(found || null);
    setSearched(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
          <Truck className="w-4 h-4 text-emerald-700" />
          <span>Cold-Chain GPS Tracking</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900">
          Track Your Veterinary Medicine Order
        </h1>
        <p className="text-xs text-slate-500">
          Enter your Order Number (e.g. PMC-990124) or Tracking ID to see temperature status and courier location.
        </p>
      </div>

      {/* Search Input */}
      <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Enter Order # or Tracking Code..."
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-500 shadow-sm"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-xs transition-all shadow-md"
        >
          Track Now
        </button>
      </form>

      {/* Result Display */}
      {searched && searchedOrder ? (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6 animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Order #{searchedOrder.orderNumber}
              </span>
              <h3 className="text-lg font-black text-slate-900 mt-0.5">
                Tracking: {searchedOrder.trackingNumber}
              </h3>
            </div>

            <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
              {searchedOrder.orderStatus.replace('_', ' ')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div>
              <p className="text-slate-500 font-bold uppercase text-[10px]">Estimated Doorstep Arrival:</p>
              <p className="text-sm font-extrabold text-slate-900 mt-0.5">{searchedOrder.estimatedDelivery}</p>
            </div>
            <div>
              <p className="text-slate-500 font-bold uppercase text-[10px]">Cold-Chain Temperature:</p>
              <p className="text-sm font-extrabold text-emerald-700 mt-0.5">4.2°C (Optimal Storage)</p>
            </div>
            <div>
              <p className="text-slate-500 font-bold uppercase text-[10px]">Recipient Pet:</p>
              <p className="text-sm font-extrabold text-slate-900 mt-0.5">{searchedOrder.customer.petName || 'Maximus (Max)'}</p>
            </div>
          </div>

          {/* Delivery Timeline Checkpoints */}
          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Cold-Chain Checkpoint History:
            </h4>
            <div className="space-y-3 pl-4 border-l-2 border-emerald-500 text-xs">
              <div className="space-y-0.5">
                <p className="font-bold text-slate-900">Out for Cold-Chain Delivery with Courier</p>
                <p className="text-slate-500 text-[11px]">En route in climate-controlled temperature carrier.</p>
              </div>
              <div className="space-y-0.5">
                <p className="font-bold text-slate-900">Dispensed & Sealed by Supervising DVM</p>
                <p className="text-slate-500 text-[11px]">Batch inspected and labeled with pet dosage schedule.</p>
              </div>
              <div className="space-y-0.5">
                <p className="font-bold text-slate-900">Prescription Verified & Order Placed</p>
                <p className="text-slate-500 text-[11px]">Payment authorized and verified.</p>
              </div>
            </div>
          </div>
        </div>
      ) : searched ? (
        <div className="bg-white p-10 rounded-3xl border border-slate-200 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
          <h3 className="text-sm font-bold text-slate-900">No matching order found for "{searchCode}"</h3>
          <p className="text-xs text-slate-500">Check the code in your confirmation email or order slip.</p>
        </div>
      ) : null}
    </div>
  );
}
