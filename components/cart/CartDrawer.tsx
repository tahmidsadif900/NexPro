'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  X, ShoppingBag, Trash2, Plus, Minus, ShieldCheck, 
  Sparkles, ArrowRight, Truck, Tag, RefreshCw, CheckCircle2, Dog 
} from 'lucide-react';
import { useCart } from '@/lib/store/cartContext';
import { useCurrency } from '@/lib/store/currencyContext';
import { useNotification } from '@/lib/store/notificationsContext';

export const CartDrawer: React.FC = () => {
  const router = useRouter();
  const {
    items,
    removeItem,
    updateQuantity,
    updateRefill,
    subtotal,
    discount,
    couponDiscount,
    autoRefillDiscount,
    couponCode,
    couponApplied,
    couponError,
    applyCoupon,
    removeCoupon,
    shipping,
    tax,
    total,
    freeShippingThreshold,
    amountNeededForFreeShipping,
    hasRxItems,
    isCartDrawerOpen,
    closeCartDrawer
  } = useCart();

  const { formatPrice } = useCurrency();
  const { showToast } = useNotification();

  const [inputCoupon, setInputCoupon] = useState('');

  if (!isCartDrawerOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCoupon.trim()) {
      const success = applyCoupon(inputCoupon.trim());
      if (success) {
        showToast('success', 'Coupon Applied!', `Promo code ${inputCoupon.toUpperCase()} added successfully.`);
        setInputCoupon('');
      } else {
        showToast('error', 'Coupon Error', 'Please try WELCOME15 or VET2026');
      }
    }
  };

  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const proceedToCheckout = () => {
    closeCartDrawer();
    router.push('/checkout');
  };

  return (
    <div className="fixed inset-0 z-[999] overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCartDrawer}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-slate-900 shadow-2xl flex flex-col border-l border-slate-200 dark:border-slate-800 transition-colors duration-300">
          
          {/* Drawer Header */}
          <div className="p-4 bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold">Dispensary Cart</h3>
                <p className="text-xs text-slate-300">
                  {items.length} unique medicine{items.length === 1 ? '' : 's'}
                </p>
              </div>
            </div>

            <button
              onClick={closeCartDrawer}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-emerald-50 dark:bg-emerald-950/50 p-3 border-b border-emerald-100 dark:border-emerald-900/50">
            <div className="flex items-center justify-between text-xs text-emerald-900 dark:text-emerald-300 font-semibold mb-1.5">
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                {amountNeededForFreeShipping === 0 ? (
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">🎉 You unlocked FREE Express Cold-Chain Delivery!</span>
                ) : (
                  <span>Add <strong className="text-emerald-700 dark:text-emerald-400">{formatPrice(amountNeededForFreeShipping)}</strong> more for FREE Shipping!</span>
                )}
              </div>
              <span className="font-mono text-[11px] text-emerald-800 dark:text-emerald-300">{progressPercent}%</span>
            </div>
            <div className="w-full bg-emerald-200/80 dark:bg-emerald-900 rounded-full h-2 overflow-hidden">
              <div
                className="bg-emerald-600 dark:bg-emerald-400 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 divide-y divide-slate-100 dark:divide-slate-800">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Your cart is currently empty</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xs mx-auto">
                    Explore our veterinary pharmacy catalog for verified dog, cat, bird, and small pet medications.
                  </p>
                </div>
                <button
                  onClick={() => {
                    closeCartDrawer();
                    router.push('/products');
                  }}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md transition-all"
                >
                  Browse Medications →
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="pt-4 first:pt-0 space-y-2">
                  <div className="flex items-start gap-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-xl object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <Link
                          href={`/products/${item.product.id}`}
                          onClick={closeCartDrawer}
                          className="text-xs font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 line-clamp-2 leading-snug"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-slate-400 hover:text-rose-500 p-1 flex-shrink-0"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.product.packSize} • {formatPrice(item.product.price)} each
                      </p>

                      {item.attachedPetName && (
                        <div className="inline-flex items-center gap-1 mt-1 bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-[10px] font-bold px-1.5 py-0.5 rounded">
                          <Dog className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                          <span>For: {item.attachedPetName}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quantity & Auto-Refill Controls */}
                  <div className="flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-800/80 p-2 rounded-xl border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-6 h-6 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-slate-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-6 h-6 rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Auto-Refill Frequency Switch */}
                    <div className="flex items-center gap-1 text-[10px]">
                      <select
                        value={item.refillFrequency}
                        onChange={(e) => updateRefill(item.product.id, e.target.value as any)}
                        className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="one-time">One-Time Purchase</option>
                        <option value="30-days">Auto-Refill (30 Days - 10% Off)</option>
                        <option value="60-days">Auto-Refill (60 Days - 10% Off)</option>
                        <option value="90-days">Auto-Refill (90 Days - 10% Off)</option>
                      </select>
                    </div>

                    <div className="text-right font-extrabold text-xs text-slate-900 dark:text-white">
                      {formatPrice(item.product.price * item.quantity)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer & Total Summary */}
          {items.length > 0 && (
            <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 space-y-3">
              
              {/* Coupon Form */}
              {couponApplied ? (
                <div className="bg-emerald-100/70 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-700 p-2.5 rounded-xl flex items-center justify-between text-xs text-emerald-900 dark:text-emerald-300 font-semibold">
                  <div className="flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    <span>Coupon <strong>{couponCode}</strong> Active!</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-rose-600 dark:text-rose-400 hover:underline text-[11px] font-bold"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code (e.g. WELCOME15)"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    className="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 font-mono uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-slate-900 dark:bg-emerald-700 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}

              {couponError && (
                <p className="text-[11px] text-rose-600 font-medium">{couponError}</p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-200/80 dark:border-slate-700 pt-2.5">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(subtotal)}</span>
                </div>

                {autoRefillDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-semibold">
                    <span>Auto-Refill Savings (10%):</span>
                    <span>-{formatPrice(autoRefillDiscount)}</span>
                  </div>
                )}

                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-semibold">
                    <span>Coupon Promo Discount:</span>
                    <span>-{formatPrice(couponDiscount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Cold-Chain Express Shipping:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {shipping === 0 ? <strong className="text-emerald-700 dark:text-emerald-400">FREE</strong> : formatPrice(shipping)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Veterinary Sales Tax (5%):</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{formatPrice(tax)}</span>
                </div>

                <div className="flex justify-between text-base font-extrabold text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-700 pt-2">
                  <span>Total Amount:</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-black">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Rx Warning */}
              {hasRxItems && (
                <div className="p-2.5 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 rounded-xl text-[11px] text-amber-900 dark:text-amber-300 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>
                    Your cart contains <strong>Prescription (Rx)</strong> items.
                  </span>
                </div>
              )}

              {/* Checkout Button */}
              <button
                onClick={proceedToCheckout}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-extrabold rounded-xl text-sm transition-all shadow-lg shadow-emerald-700/25 flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
