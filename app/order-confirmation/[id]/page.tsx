'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Order } from '@/lib/types';
import { 
  CheckCircle2, Download, Printer, ShieldCheck, 
  Truck, Clock, MapPin, FileText, ArrowRight, Sparkles, Dog 
} from 'lucide-react';
import { useAuth } from '@/lib/store/authContext';
import { useCurrency } from '@/lib/store/currencyContext';
import { downloadInvoicePDF, formatDateTime } from '@/lib/utils';
import { InvoiceModal } from '@/components/checkout/InvoiceModal';

export default function OrderConfirmationPage() {
  const params = useParams();
  const id = params?.id as string;
  const { orders } = useAuth();
  const { config, formatPrice } = useCurrency();
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [serverOrder, setServerOrder] = useState<Order | null>(null);
  const [checkingServer, setCheckingServer] = useState(true);

  const localOrder = orders.find(o => o.id === id);

  // If the order is not in this browser session (e.g. the page was
  // reloaded or opened on another device), fetch it from the server DB.
  useEffect(() => {
    if (localOrder) return;
    let cancelled = false;
    fetch(`/api/orders/${id}`, { cache: 'no-store' })
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (!cancelled && json?.success && json.order) setServerOrder(json.order);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setCheckingServer(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id, localOrder]);

  const order = localOrder || serverOrder;

  if (!order) {
    if (checkingServer) {
      return (
        <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
          <div className="w-10 h-10 mx-auto border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
          <p className="text-sm font-bold text-slate-500">Verifying order with the dispensary…</p>
        </div>
      );
    }
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Order Record Not Found</h2>
        <p className="text-xs text-slate-500">The order number might be processing in dispensary queue.</p>
        <Link href="/" className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold inline-block">
          Return to Home →
        </Link>
      </div>
    );
  }

  const handleDownloadPDF = () => {
    downloadInvoicePDF(order, config.symbol);
  };

  const steps = [
    { title: 'Order Placed', desc: 'Received in system', done: true },
    { title: 'Pharmacist Review', desc: 'DVM dosage verification', done: true },
    { title: 'Dispensed & Sealed', desc: 'Cold-chain packed', done: order.orderStatus !== 'placed' },
    { title: 'Out for Delivery', desc: 'Temperature tracked', done: order.orderStatus === 'out_for_delivery' || order.orderStatus === 'delivered' },
    { title: 'Delivered', desc: 'Safe pet care', done: order.orderStatus === 'delivered' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Banner Celebration */}
      <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-emerald-950 text-white p-8 rounded-3xl shadow-2xl border border-teal-700/40 text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9 text-emerald-400" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-black">
          Veterinary Order Confirmed & Queued!
        </h1>

        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
          Thank you for choosing PetMediCare. Your order <strong className="text-emerald-300 font-mono">#{order.orderNumber}</strong> has been transferred to our licensed dispensary for cold-chain packaging.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <button
            onClick={handleDownloadPDF}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-emerald-200" />
            <span>Download Official PDF Invoice</span>
          </button>

          <button
            onClick={() => setIsInvoiceModalOpen(true)}
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-xl text-xs transition-all flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            <span>View Printable Slip</span>
          </button>
        </div>
      </div>

      {/* Live Order Status Tracker */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
              Live Fulfillment Status
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 font-mono">
              Tracking: <strong className="text-emerald-700">{order.trackingNumber}</strong>
            </p>
          </div>

          <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
            {order.orderStatus.replace('_', ' ')}
          </span>
        </div>

        {/* Horizontal Stepper */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center space-y-1.5 p-2 rounded-xl bg-slate-50 border border-slate-100">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                step.done ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
              }`}>
                {step.done ? '✓' : idx + 1}
              </div>
              <p className="text-xs font-bold text-slate-900">{step.title}</p>
              <p className="text-[10px] text-slate-400 leading-tight">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Order Itemized Summary */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
        <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
          Dispensed Medications ({order.items.length} Products)
        </h3>

        <div className="divide-y divide-slate-100">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-4 first:pt-0 flex items-start gap-4">
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-16 h-16 rounded-2xl object-cover border border-slate-200 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-900">{item.product.name}</h4>
                <p className="text-xs text-slate-500">{item.product.genericName} • {item.product.packSize}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-600">
                  <span>Qty: <strong>{item.quantity}</strong></span>
                  <span>Plan: <strong>{item.refillFrequency}</strong></span>
                </div>
              </div>
              <span className="text-sm font-extrabold font-mono text-slate-900">
                {formatPrice(item.product.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        {/* Financial Totals */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal:</span>
            <span className="font-semibold text-slate-900">{formatPrice(order.subtotal)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-emerald-700 font-semibold">
              <span>Savings & Coupon Discount:</span>
              <span>-{formatPrice(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-slate-600">
            <span>Cold-Chain Express Shipping:</span>
            <span className="font-semibold text-slate-900">{order.shipping === 0 ? 'FREE' : formatPrice(order.shipping)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Veterinary Tax (5%):</span>
            <span className="font-semibold text-slate-900">{formatPrice(order.tax)}</span>
          </div>
          <div className="flex justify-between text-sm font-extrabold text-slate-900 border-t border-slate-200 pt-2">
            <span>Total Paid:</span>
            <span className="text-emerald-700 font-black">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Invoice Modal */}
      {isInvoiceModalOpen && (
        <InvoiceModal
          order={order}
          isOpen={isInvoiceModalOpen}
          onClose={() => setIsInvoiceModalOpen(false)}
        />
      )}
    </div>
  );
}
