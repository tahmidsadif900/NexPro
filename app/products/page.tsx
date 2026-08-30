'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Filter, Search, Grid, List, X, Sparkles, 
  RotateCcw, SlidersHorizontal, Check, ShieldCheck 
} from 'lucide-react';
import { ProductCard } from '@/components/products/ProductCard';
import { Species, Category, Product } from '@/lib/types';
import { useCurrency } from '@/lib/store/currencyContext';
import { useAuth } from '@/lib/store/authContext';
import { useProducts } from '@/lib/hooks/useProducts';

function ProductsContent() {
  const searchParams = useSearchParams();
  const { formatPrice } = useCurrency();
  const { wishlist } = useAuth();
  const { products: liveProducts } = useProducts();

  // Filter States
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedSpecies, setSelectedSpecies] = useState<string>(searchParams.get('species') || 'All');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'All');
  const [rxFilter, setRxFilter] = useState<'all' | 'rx' | 'otc'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(200);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating' | 'popular'>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);
  const [isOnlyWishlist, setIsOnlyWishlist] = useState<boolean>(searchParams.get('wishlist') === 'true');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setSearchQuery(q);
    const spec = searchParams.get('species');
    if (spec) setSelectedSpecies(spec);
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
    if (searchParams.get('wishlist') === 'true') setIsOnlyWishlist(true);
  }, [searchParams]);

  const allSpeciesList = ['All', 'Dog', 'Cat', 'Bird', 'Small Pet', 'Horse', 'Aquatic'];
  const allCategoriesList: string[] = [
    'All',
    'Flea & Tick',
    'Heartworm Prevention',
    'Pain Relief & Arthritis',
    'Antibiotics & Antifungals',
    'Allergy & Skin Care',
    'Eye & Ear Care',
    'Digestive & Stomach',
    'Calming & Anxiety',
    'Joint & Mobility',
    'Heart & Blood Pressure',
    'Kidney & Urinary Care',
    'Vitamins & Supplements',
  ];

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return liveProducts.filter(product => {
      // Wishlist only
      if (isOnlyWishlist && !wishlist.includes(product.id)) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches = 
          product.name.toLowerCase().includes(q) ||
          product.genericName.toLowerCase().includes(q) ||
          product.brand.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.tags.some(t => t.toLowerCase().includes(q));
        if (!matches) return false;
      }

      // Species
      if (selectedSpecies !== 'All' && !product.species.includes(selectedSpecies as any)) {
        return false;
      }

      // Category
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }

      // Rx
      if (rxFilter === 'rx' && !product.isRxRequired) return false;
      if (rxFilter === 'otc' && product.isRxRequired) return false;

      // In Stock
      if (inStockOnly && !product.inStock) return false;

      // Max Price
      if (product.price > maxPrice) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'popular') return b.reviewCount - a.reviewCount;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [liveProducts, searchQuery, selectedSpecies, selectedCategory, rxFilter, maxPrice, inStockOnly, sortBy, isOnlyWishlist, wishlist]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedSpecies('All');
    setSelectedCategory('All');
    setRxFilter('all');
    setMaxPrice(200);
    setInStockOnly(false);
    setIsOnlyWishlist(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Banner / Breadcrumb */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gradient-to-r from-teal-900 to-slate-900 text-white p-6 rounded-3xl shadow-xl border border-teal-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1">
            <span>Veterinary Dispensary Catalog</span>
            <span>•</span>
            <span>{filteredProducts.length} Medications Found</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            {isOnlyWishlist ? 'Saved Pet Medications' : 'Browse Veterinary Medicines & Care'}
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Every product is batch-verified, stored under cold-chain temperature monitoring, and dispatched express.
          </p>
        </div>

        {/* Search input in banner */}
        <div className="w-full md:w-80 relative">
          <input
            type="text"
            placeholder="Search Bravecto, Apoquel, Simparica..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-xs text-white placeholder:text-slate-400 focus:outline-none focus:bg-white/20"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
        </div>
      </div>

      {/* Main Filter & Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Sidebar Filters Desktop */}
        <aside className="hidden lg:block bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
              <span>Filter Catalog</span>
            </h3>
            <button
              onClick={clearAllFilters}
              className="text-xs text-slate-400 hover:text-rose-600 font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Species Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
              Pet Species
            </label>
            <div className="space-y-1">
              {allSpeciesList.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedSpecies(s)}
                  className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-between ${
                    selectedSpecies === s
                      ? 'bg-emerald-50 text-emerald-900 font-bold border border-emerald-300'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{s === 'All' ? '🐾 All Species' : s}</span>
                  {selectedSpecies === s && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                </button>
              ))}
            </div>
          </div>

          {/* Prescription Status Toggle */}
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
              Prescription Requirement
            </label>
            <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold text-center">
              <button
                onClick={() => setRxFilter('all')}
                className={`py-1.5 rounded-lg transition-all ${rxFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
              >
                All
              </button>
              <button
                onClick={() => setRxFilter('otc')}
                className={`py-1.5 rounded-lg transition-all ${rxFilter === 'otc' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-500'}`}
              >
                OTC
              </button>
              <button
                onClick={() => setRxFilter('rx')}
                className={`py-1.5 rounded-lg transition-all ${rxFilter === 'rx' ? 'bg-amber-500 text-slate-950 shadow-xs' : 'text-slate-500'}`}
              >
                Rx
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
              Health Concern / Category
            </label>
            <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
              {allCategoriesList.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center justify-between ${
                    selectedCategory === cat
                      ? 'bg-teal-50 text-teal-900 font-bold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="truncate">{cat}</span>
                  {selectedCategory === cat && <Check className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
              <span>Max Price:</span>
              <span className="text-emerald-700 font-mono">{formatPrice(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="10"
              max="250"
              step="5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          {/* In Stock Toggle */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800">In-Stock Only</span>
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
            />
          </div>
        </aside>

        {/* Products Grid Section */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Controls Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-600">
              Showing <strong className="text-slate-900">{filteredProducts.length}</strong> verified pet medicines
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-500 font-medium">Sort By:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
              >
                <option value="featured">Featured First</option>
                <option value="popular">Most Popular / Reviews</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Active Filters Tag Bar */}
          {(selectedSpecies !== 'All' || selectedCategory !== 'All' || rxFilter !== 'all' || isOnlyWishlist) && (
            <div className="flex flex-wrap items-center gap-2">
              {selectedSpecies !== 'All' && (
                <span className="bg-emerald-100 text-emerald-900 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  Species: {selectedSpecies}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedSpecies('All')} />
                </span>
              )}
              {selectedCategory !== 'All' && (
                <span className="bg-teal-100 text-teal-900 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  Category: {selectedCategory}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory('All')} />
                </span>
              )}
              {rxFilter !== 'all' && (
                <span className="bg-amber-100 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  {rxFilter === 'rx' ? 'Rx Required' : 'OTC Only'}
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setRxFilter('all')} />
                </span>
              )}
              {isOnlyWishlist && (
                <span className="bg-rose-100 text-rose-900 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  Saved Wishlist
                  <X className="w-3 h-3 cursor-pointer" onClick={() => setIsOnlyWishlist(false)} />
                </span>
              )}
              <button
                onClick={clearAllFilters}
                className="text-xs text-rose-600 hover:underline font-bold ml-2"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-900">No matching medicines found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try loosening your filters, changing the species, or resetting the search query.
              </p>
              <button
                onClick={clearAllFilters}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition-all"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-xs font-bold text-slate-500">
        Loading Pet Medications Catalog...
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
