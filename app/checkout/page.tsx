'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ShieldCheck, Lock, Truck, CreditCard, 
  Smartphone, CheckCircle2, AlertCircle, ArrowLeft, 
  Sparkles, Dog, FileText 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '@/lib/store/cartContext';
import { useCurrency } from '@/lib/store/currencyContext';
import { useAuth } from '@/lib/store/authContext';
import { useNotification } from '@/lib/store/notificationsContext';
import { PaymentCardForm } from '@/components/checkout/PaymentCardForm';
import { MobilePaymentForm } from '@/components/checkout/MobilePaymentForm';
import { PaymentMethod, Order } from '@/lib/types';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    couponCode,
    clearCart,
    hasRxItems
  } = useCart();

  const { formatPrice, currency, config } = useCurrency();
  const { user, pets, prescriptions, addOrder } = useAuth();
  const { showToast } = useNotification();

  // Form States
  const [fullName, setFullName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [city, setCity] = useState(user.city);
  const [postalCode, setPostalCode] = useState(user.postalCode);
  const [country, setCountry] = useState(user.country);
  const [selectedPet, setSelectedPet] = useState(pets[0]?.name || 'Maximus (Max)');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderNotes, setOrderNotes] = useState('');

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
          <Truck className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-900">Your Cart is Empty</h2>
        <p className="text-xs text-slate-500">Please add medications to your dispensary cart before proceeding to checkout.</p>
        <Link href="/products" className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs inline-block shadow-md">
          Browse Medications →
        </Link>
      </div>
    );
  }

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (e) {}
  };

  const handleOrderSubmission = (paymentDetails?: any) => {
    setIsProcessing(true);

    const orderNumber = `${Math.floor(100000 + Math.random() * 900000)}`;
    const trackingNumber = `TRK-PETMED-${Math.floor(10000000 + Math.random() * 90000000)}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      customer: {
        fullName,
        email,
        phone,
        address,
        city,
        postalCode,
        country,
        petName: selectedPet
      },
      items: [...items],
      subtotal,
      discount,
      couponCode: couponCode || undefined,
      shipping,
      tax,
      total,
      currency,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      orderStatus: 'placed',
      prescriptionId: hasRxItems ? (prescriptions[0]?.id || 'rx-2026-001') : undefined,
      prescriptionStatus: hasRxItems ? 'verified' : 'not_required',
      orderNotes,
      trackingNumber,
      estimatedDelivery: 'Within 24 - 48 Hours Cold-Chain Express',
      pharmacistSignature: 'Dr. Sarah Jenkins, DVM #984210'
    };

    setTimeout(async () => {
      // Persist the order on the server (SQLite) so it appears in the
      // admin fulfillment pipeline and order tracking immediately.
      let finalOrder: Order = newOrder;
      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newOrder)
        });
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.order) finalOrder = json.order;
        }
      } catch {
        // Offline tolerance — keep the order in the local session
      }

      addOrder(finalOrder);
      clearCart();
      triggerConfetti();
      showToast('success', 'Order Placed Successfully!', `Order #${finalOrder.orderNumber} is now sent to veterinary dispensary.`);
      setIsProcessing(false);
      router.push(`/order-confirmation/${finalOrder.id}`);
    }, 1200);
  };

  const handleCODSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleOrderSubmission();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <Link href="/products" className="text-xs font-bold text-slate-500 hover:text-emerald-700 flex items-center gap-1 mb-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Secure Veterinary Checkout
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>256-Bit SSL Encrypted</span>
        </div>
      </div>

      {/* Main Grid: Details + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Delivery & Payment Details */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Step 1: Pet Guardian & Delivery Address */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">1</span>
              <span>Delivery & Pet Guardian Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Legal Name:</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number:</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email for Invoices & Rx Confirmation:</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Street Address:</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">City:</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Postal Code:</label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Country:</label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Selected Pet */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Primary Pet Recipient:</label>
              <select
                value={selectedPet}
                onChange={(e) => setSelectedPet(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
              >
                {pets.map(p => (
                  <option key={p.id} value={p.name}>
                    🐾 {p.name} ({p.species} • {p.weight}{p.weightUnit})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Step 2: Payment Selector */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5">
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">2</span>
              <span>Choose Payment Gateway</span>
            </h3>

            {/* Method Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <CreditCard className="w-5 h-5 text-emerald-600" />
                <span className="text-xs">Credit Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('bkash')}
                className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                  paymentMethod === 'bkash'
                    ? 'border-pink-600 bg-pink-50 text-pink-950 font-bold ring-2 ring-pink-500/20'
                    : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Smartphone className="w-5 h-5 text-pink-600" />
                <span className="text-xs">bKash Direct</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('nagad')}
                className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                  paymentMethod === 'nagad'
                    ? 'border-orange-600 bg-orange-50 text-orange-950 font-bold ring-2 ring-orange-500/20'
                    : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Smartphone className="w-5 h-5 text-orange-600" />
                <span className="text-xs">Nagad Direct</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-slate-50/50 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Truck className="w-5 h-5 text-emerald-700" />
                <span className="text-xs">Cash on Delivery</span>
              </button>
            </div>

            {/* Active Payment Form */}
            <div className="pt-2">
              {paymentMethod === 'card' && (
                <PaymentCardForm
                  onComplete={handleOrderSubmission}
                  isProcessing={isProcessing}
                />
              )}

              {(paymentMethod === 'bkash' || paymentMethod === 'nagad' || paymentMethod === 'insurance') && (
                <MobilePaymentForm
                  method={paymentMethod}
                  amountInUSD={total}
                  onComplete={handleOrderSubmission}
                  isProcessing={isProcessing}
                />
              )}

              {paymentMethod === 'cod' && (
                <form onSubmit={handleCODSubmit} className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                  <div className="flex items-start gap-3">
                    <Truck className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">Cash on Delivery (COD) Enabled</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Pay in cash upon doorstep delivery by cold-chain courier. Ensure exact cash amount: <strong>{formatPrice(total)}</strong>.
                      </p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
                  >
                    {isProcessing ? (
                      <span>Placing Order in Pharmacy Queue...</span>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                        <span>Confirm Cash on Delivery Order</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5 sticky top-24">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
            Dispensary Order Breakdown ({items.length} Items)
          </h3>

          <div className="space-y-3 max-h-72 overflow-y-auto divide-y divide-slate-100 pr-1">
            {items.map(item => (
              <div key={item.product.id} className="pt-3 first:pt-0 flex items-start gap-3">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 truncate">{item.product.name}</h4>
                  <p className="text-[11px] text-slate-500">Qty: {item.quantity} • {item.refillFrequency}</p>
                  {item.attachedPetName && (
                    <span className="text-[10px] text-emerald-700 font-semibold block">
                      For: {item.attachedPetName}
                    </span>
                  )}
                </div>
                <span className="text-xs font-bold font-mono text-slate-900">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-semibold text-slate-900">{formatPrice(subtotal)}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Savings & Promo Discount:</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Cold-Chain Express Shipping:</span>
              <span className="font-semibold text-slate-900">
                {shipping === 0 ? <strong className="text-emerald-700">FREE</strong> : formatPrice(shipping)}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Veterinary Sales Tax (5%):</span>
              <span className="font-semibold text-slate-900">{formatPrice(tax)}</span>
            </div>

            <div className="flex justify-between text-base font-extrabold text-slate-900 border-t border-slate-200 pt-3">
              <span>Total Payable:</span>
              <span className="text-emerald-700 font-black">{formatPrice(total)}</span>
            </div>
          </div>

          {/* Pharmacy Trust Seal */}
          <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-700 flex-shrink-0" />
            <p className="text-[11px] leading-snug">
              Every package is sealed under pharmacist oversight with full batch traceability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
