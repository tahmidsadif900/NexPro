'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { 
  ShieldCheck, Star, Heart, ShoppingBag, Truck, 
  RotateCcw, CheckCircle2, AlertTriangle, Calculator, 
  FileText, Clock, Utensils, Award, Sparkles, Dog, Cat, Bird 
} from 'lucide-react';
import { INITIAL_REVIEWS } from '@/lib/data/samplePets';
import { useProducts } from '@/lib/hooks/useProducts';
import { ProductCard } from '@/components/products/ProductCard';
import { DosageCalculatorModal } from '@/components/products/DosageCalculatorModal';
import { RxUploadModal } from '@/components/products/RxUploadModal';
import { useCart } from '@/lib/store/cartContext';
import { useCurrency } from '@/lib/store/currencyContext';
import { useAuth } from '@/lib/store/authContext';
import { useNotification } from '@/lib/store/notificationsContext';
import { RefillFrequency } from '@/lib/types';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const { products, loading: productsLoading } = useProducts();
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();
  const { wishlist, toggleWishlist, pets } = useAuth();
  const { showToast } = useNotification();

  const [quantity, setQuantity] = useState(1);
  const [refillFrequency, setRefillFrequency] = useState<RefillFrequency>('one-time');
  const [selectedPetId, setSelectedPetId] = useState<string>(pets[0]?.id || '');
  const [isDosageModalOpen, setIsDosageModalOpen] = useState(false);
  const [isRxModalOpen, setIsRxModalOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const product = products.find(p => p.id === id);

  if (!product) {
    if (productsLoading) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
          <div className="w-10 h-10 mx-auto border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
          <p className="text-sm font-bold text-slate-500">Fetching medication record from dispensary…</p>
        </div>
      );
    }
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Medication Not Found in Catalog</h2>
        <p className="text-xs text-slate-500">The product SKU you requested may have been relocated.</p>
        <Link href="/products" className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold inline-block">
          Browse All Medications →
        </Link>
      </div>
    );
  }

  const isFavorite = wishlist.includes(product.id);
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
  const productReviews = INITIAL_REVIEWS.filter(r => r.productId === product.id);

  const handleAddToCart = () => {
    const attachedPet = pets.find(p => p.id === selectedPetId);
    addItem(
      product,
      quantity,
      refillFrequency,
      attachedPet?.id,
      attachedPet?.name
    );
    setIsAdded(true);
    showToast('success', 'Medication Added', `${product.name} (Qty: ${quantity}) is in your dispensary cart.`);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const calculateEffectivePrice = () => {
    if (refillFrequency !== 'one-time') {
      return product.price * 0.90; // 10% auto-refill discount
    }
    return product.price;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <Link href="/" className="hover:text-emerald-700">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-emerald-700">Medicines</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-emerald-700">{product.category}</Link>
        <span>/</span>
        <span className="text-slate-900 font-bold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Overview Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
        
        {/* Left Column: Image & Badges */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative aspect-4/3 sm:aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-200">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.isRxRequired && (
              <span className="absolute top-4 left-4 bg-amber-500 text-slate-950 font-black text-xs uppercase px-3 py-1 rounded-lg shadow-lg">
                Rx Required
              </span>
            )}
            <button
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-4 right-4 p-2.5 bg-white/90 hover:bg-white text-slate-700 hover:text-rose-500 rounded-full shadow-md backdrop-blur-xs transition-colors"
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'text-rose-500 fill-rose-500' : ''}`} />
            </button>
          </div>

          {/* Trust assurances box */}
          <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 text-slate-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{product.fdaApprovalNo}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Truck className="w-4 h-4 text-teal-600 flex-shrink-0" />
              <span>Cold-Chain Express</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Award className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>Batch #{product.batchNumber}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Clock className="w-4 h-4 text-cyan-600 flex-shrink-0" />
              <span>Expiry: {product.expiryDate}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Title, Prescription, Dosage and Purchase */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            
            {/* Top Category & Species Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-lg">
                {product.category} • {product.form}
              </span>
              <div className="flex items-center gap-1.5">
                {product.species.map(s => (
                  <span key={s} className="bg-slate-100 text-slate-800 text-xs font-bold px-2 py-0.5 rounded-md">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Title & Brand */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Generic: <strong className="text-slate-700">{product.genericName}</strong> | Brand: <strong className="text-slate-700">{product.brand}</strong>
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 text-xs">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="font-bold text-slate-800">{product.rating}</span>
              <span className="text-slate-400">({product.reviewCount} verified pet parent reviews)</span>
            </div>

            {/* Price Display */}
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-black text-emerald-950">
                    {formatPrice(calculateEffectivePrice())}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
                <span className="text-xs text-emerald-800 font-semibold mt-0.5 block">
                  {refillFrequency !== 'one-time' ? '🎉 Auto-Refill 10% Discount Applied!' : 'Per ' + product.packSize}
                </span>
              </div>

              <div className="text-right">
                <span className="bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                  In Stock ({product.stockCount} Units)
                </span>
              </div>
            </div>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {product.description}
            </p>

            {/* Auto-Refill Frequency Selector */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                Select Purchase Plan:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRefillFrequency('one-time')}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                    refillFrequency === 'one-time'
                      ? 'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-500/20 font-bold text-emerald-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>Standard 1-Time Order</span>
                  <span className="font-mono">{formatPrice(product.price)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRefillFrequency('30-days')}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between text-xs transition-all ${
                    refillFrequency !== 'one-time'
                      ? 'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-500/20 font-bold text-emerald-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <span>Auto-Refill & Save 10%</span>
                    <p className="text-[10px] text-emerald-700 font-semibold">Every 30 / 60 / 90 Days</p>
                  </div>
                  <span className="font-mono text-emerald-700 font-bold">{formatPrice(product.price * 0.9)}</span>
                </button>
              </div>
            </div>

            {/* Attached Pet Picker */}
            {pets.length > 0 && (
              <div className="space-y-1.5 pt-2">
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Which Pet is this Medication for?
                </label>
                <select
                  value={selectedPetId}
                  onChange={(e) => setSelectedPetId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
                >
                  {pets.map(pet => (
                    <option key={pet.id} value={pet.id}>
                      🐾 {pet.name} ({pet.species} • {pet.breed} • {pet.weight}{pet.weightUnit})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Bottom Action Bar */}
          <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
            
            {/* Quantity Selector */}
            <div className="flex items-center border border-slate-300 rounded-xl bg-slate-50 overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2.5 text-slate-600 hover:bg-slate-200 font-bold text-sm"
              >
                -
              </button>
              <span className="px-4 py-2 text-xs font-bold text-slate-900 font-mono">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2.5 text-slate-600 hover:bg-slate-200 font-bold text-sm"
              >
                +
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="flex-1 py-3.5 px-6 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-extrabold rounded-xl text-sm transition-all shadow-lg shadow-emerald-700/25 flex items-center justify-center gap-2 active:scale-95"
            >
              {isAdded ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>Add to Dispensary Cart ({formatPrice(calculateEffectivePrice() * quantity)})</span>
                </>
              )}
            </button>

            {/* Dose Calculator Modal Button */}
            <button
              onClick={() => setIsDosageModalOpen(true)}
              className="p-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl transition-colors"
              title="Calculate exact dose by weight"
            >
              <Calculator className="w-5 h-5 text-emerald-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Deep Veterinary Clinical Information Accordion / Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Dosage Guide Table */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-emerald-600" />
              <span>Weight-Based Clinical Dosage Chart</span>
            </h3>
            <button
              onClick={() => setIsDosageModalOpen(true)}
              className="text-xs font-bold text-emerald-700 hover:underline"
            >
              Interactive Formula →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-3">Species & Weight Range</th>
                  <th className="p-3">Metric (kg)</th>
                  <th className="p-3">Recommended Dose</th>
                  <th className="p-3">Schedule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {product.dosageGuide.map((g, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-slate-900">{g.species}</td>
                    <td className="p-3 font-mono text-slate-600">{g.weightRange}</td>
                    <td className="p-3 font-bold text-emerald-700">{g.dosage}</td>
                    <td className="p-3 text-slate-600">{g.frequency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Administration notes */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2">
            <div className="flex items-start gap-2 text-slate-800">
              <Utensils className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <p><strong>Administration Instructions:</strong> {product.administrationNotes}</p>
            </div>
            <div className="flex items-start gap-2 text-slate-800">
              <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong>Clinical Warnings & Side Effects:</strong>
                <ul className="list-disc list-inside mt-0.5 text-slate-600">
                  {product.warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right Pharmacist Verified Box */}
        <div className="bg-gradient-to-b from-teal-950 to-slate-900 text-white p-6 rounded-3xl shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Veterinary Pharmacist Review</span>
            </div>

            <h4 className="text-lg font-black leading-snug">
              Guaranteed Cold-Chain & Pharmacist Supervision
            </h4>

            <p className="text-xs text-slate-300 leading-relaxed">
              Every unit of {product.name} is stored in continuous 2°C to 8°C or humidity-controlled dispensary lockers. Before dispatch, our on-duty licensed DVM confirms dosage against your pet's PawPassport™ profile.
            </p>

            <div className="p-3 bg-white/10 rounded-xl border border-white/10 space-y-1.5 text-xs text-slate-200">
              <p>• 100% Manufacturer Direct Sourced</p>
              <p>• Tamper-Evident Safety Seal</p>
              <p>• Free Rx Verification Support</p>
            </div>
          </div>

          <button
            onClick={() => setIsRxModalOpen(true)}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4 text-emerald-300" />
            <span>Attach / Upload Prescription</span>
          </button>
        </div>
      </div>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">
            More in {product.category}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Modals */}
      {isDosageModalOpen && (
        <DosageCalculatorModal
          product={product}
          isOpen={isDosageModalOpen}
          onClose={() => setIsDosageModalOpen(false)}
        />
      )}

      {isRxModalOpen && (
        <RxUploadModal
          product={product}
          isOpen={isRxModalOpen}
          onClose={() => setIsRxModalOpen(false)}
        />
      )}
    </div>
  );
}
