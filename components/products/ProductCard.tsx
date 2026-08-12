'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Heart, ShoppingBag, Star, ShieldCheck, 
  Calculator, Check, AlertCircle, Sparkles, Dog, Cat, Bird 
} from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/lib/store/cartContext';
import { useCurrency } from '@/lib/store/currencyContext';
import { useAuth } from '@/lib/store/authContext';
import { useNotification } from '@/lib/store/notificationsContext';
import { DosageCalculatorModal } from './DosageCalculatorModal';
import { RxUploadModal } from './RxUploadModal';

interface ProductCardProps {
  product: Product;
  onQuickCalculate?: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();
  const { wishlist, toggleWishlist } = useAuth();
  const { showToast } = useNotification();

  const [isDosageModalOpen, setIsDosageModalOpen] = useState(false);
  const [isRxModalOpen, setIsRxModalOpen] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const isFavorite = wishlist.includes(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem(product, 1, 'one-time');
    setIsAdded(true);
    showToast('success', 'Added to Dispensary Cart', `${product.name} has been added to your cart.`);

    setTimeout(() => {
      setIsAdded(false);
    }, 1800);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    if (isFavorite) {
      showToast('info', 'Removed from Wishlist', `${product.name} removed.`);
    } else {
      showToast('success', 'Saved to Wishlist', `${product.name} saved for later.`);
    }
  };

  const openDosageModal = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDosageModalOpen(true);
  };

  return (
    <>
      <div className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/40 dark:hover:border-emerald-500/40 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
        
        {/* Top Badges & Image Container */}
        <div className="relative aspect-4/3 w-full bg-slate-50 dark:bg-slate-800/60 overflow-hidden">
          <Link href={`/products/${product.id}`} className="block w-full h-full">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </Link>

          {/* Floating Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
            {product.isRxRequired ? (
              <span className="bg-amber-500 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded-md shadow-md flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-950"></span> Rx Required
              </span>
            ) : (
              <span className="bg-emerald-600 text-white font-bold text-[10px] uppercase px-2.5 py-1 rounded-md shadow-md">
                OTC • No Rx Needed
              </span>
            )}

            {product.flashSale && product.discountPercent && (
              <span className="bg-rose-600 text-white font-black text-[10px] uppercase px-2 py-0.5 rounded-md shadow-md flex items-center gap-1 animate-pulse">
                <Sparkles className="w-2.5 h-2.5 text-yellow-300" /> -{product.discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Wishlist Heart Button */}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-rose-500 rounded-full shadow-md backdrop-blur-xs transition-colors"
            aria-label="Add to wishlist"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'text-rose-500 fill-rose-500' : ''}`} />
          </button>

          {/* Quick Dosage Calculator Overlay Button */}
          <button
            onClick={openDosageModal}
            className="absolute bottom-2.5 left-2.5 right-2.5 py-1.5 px-3 bg-slate-900/90 dark:bg-slate-950/90 hover:bg-emerald-700 text-white text-[11px] font-bold rounded-xl backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 shadow-lg"
          >
            <Calculator className="w-3.5 h-3.5 text-teal-400" />
            <span>Calculate Pet Dose for this Medicine</span>
          </button>
        </div>

        {/* Content Section */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            {/* Species Badges & Category */}
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold text-[11px] uppercase tracking-wider">
                {product.category}
              </span>
              <div className="flex items-center gap-1">
                {product.species.map(s => (
                  <span key={s} className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-bold px-1.5 py-0.5 rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Product Title */}
            <Link href={`/products/${product.id}`}>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors line-clamp-2 leading-snug">
                {product.name}
              </h3>
            </Link>

            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
              {product.genericName} • {product.brand}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mt-2">
              <div className="flex items-center text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 ml-1">{product.rating}</span>
              </div>
              <span className="text-xs text-slate-400">({product.reviewCount} reviews)</span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">{product.packSize}</span>
            </div>
          </div>

          {/* Pricing & Add to Cart */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-extrabold text-slate-900 dark:text-white">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold block">
                Auto-refill & save 10%
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 ${
                isAdded
                  ? 'bg-emerald-800 text-white'
                  : product.inStock
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Dose Calculator Modal */}
      {isDosageModalOpen && (
        <DosageCalculatorModal
          product={product}
          isOpen={isDosageModalOpen}
          onClose={() => setIsDosageModalOpen(false)}
        />
      )}

      {/* Rx Upload Modal for prescription medicines */}
      {isRxModalOpen && (
        <RxUploadModal
          product={product}
          isOpen={isRxModalOpen}
          onClose={() => setIsRxModalOpen(false)}
        />
      )}
    </>
  );
};
