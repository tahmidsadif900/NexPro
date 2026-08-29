'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { 
  Search, ShoppingBag, Heart, Shield, Stethoscope, 
  Calculator, AlertTriangle, FileText, User, 
  Menu, X, Sparkles, ChevronDown, CheckCircle2,
  Clock, Pill, PhoneCall, RefreshCw, Dog, Cat, Bird,
  Moon, Sun
} from 'lucide-react';
import { useCart } from '@/lib/store/cartContext';
import { useCurrency } from '@/lib/store/currencyContext';
import { useAuth } from '@/lib/store/authContext';
import { useTheme } from '@/lib/store/themeContext';
import { Product, Currency } from '@/lib/types';
import { useProducts } from '@/lib/hooks/useProducts';

export const Navbar: React.FC = () => {
  const { products: liveProducts } = useProducts();
  const router = useRouter();
  const pathname = usePathname();
  const { itemCount, total, openCartDrawer } = useCart();
  const { currency, setCurrency, formatPrice, allCurrencies } = useCurrency();
  const { user, role, toggleRole, pets, wishlist } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const currencyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const q = searchQuery.toLowerCase();
      const filtered = liveProducts.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.genericName.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      ).slice(0, 6);
      setSearchResults(filtered);
      setIsSearchOpen(true);
    } else {
      setSearchResults([]);
      setIsSearchOpen(false);
    }
  }, [searchQuery, liveProducts]);

  // Click outside handlers separated to prevent premature event interception
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(event.target as Node)) {
        setIsCurrencyDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const selectProduct = (id: string) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    router.push(`/products/${id}`);
  };

  const handleCurrencySelect = (code: Currency) => {
    setCurrency(code);
    setIsCurrencyDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-xs transition-colors duration-300">
      {/* Top Notification Announcement Bar */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="bg-emerald-500/30 text-emerald-300 border border-emerald-400/40 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-300 animate-spin" /> Free Cold-Chain
            </span>
            <span>Free Express Delivery on Orders Over $49 | Use Code <span className="font-bold text-amber-300 underline">WELCOME15</span> for 15% OFF!</span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-slate-300">
            <div className="hidden md:flex items-center gap-1.5 text-xs text-emerald-300">
              <Shield className="w-3.5 h-3.5" />
              <span>Licensed Veterinary Dispensary #984210</span>
            </div>

            {/* Dark / Light Mode Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 hover:text-amber-200 transition-all flex items-center gap-1 text-xs font-bold"
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Ultra Dark Theme'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[11px] text-white">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-cyan-300" />
                  <span className="text-[11px] text-white">Dark</span>
                </>
              )}
            </button>

            {/* Currency Switcher */}
            <div ref={currencyRef} className="relative">
              <button
                type="button"
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1 bg-white/15 hover:bg-white/25 text-white px-2.5 py-1 rounded-md text-xs font-bold transition-all border border-white/20 shadow-xs"
                aria-label="Select Currency"
              >
                <span className="text-emerald-300 font-mono font-black">{currency}</span>
                <ChevronDown className="w-3 h-3 opacity-75" />
              </button>

              {isCurrencyDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-52 bg-slate-900 dark:bg-slate-950 text-white border border-slate-700 rounded-xl shadow-2xl py-1.5 z-[100] animate-in fade-in duration-150">
                  <div className="px-3.5 py-1.5 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                    Select Currency (Live Convert)
                  </div>
                  {allCurrencies.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onMouseDown={(e) => {
                        e.stopPropagation();
                        handleCurrencySelect(c.code);
                      }}
                      onClick={() => handleCurrencySelect(c.code)}
                      className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between hover:bg-emerald-800/60 transition-colors ${
                        currency === c.code ? 'text-emerald-400 font-bold bg-teal-900/60' : 'text-slate-200'
                      }`}
                    >
                      <span className="font-semibold">{c.name}</span>
                      <span className="font-mono text-emerald-400 font-bold">{c.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Role Switcher Pill */}
            <button
              onClick={toggleRole}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all shadow-xs ${
                role === 'pharmacist' 
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300 ring-2 ring-amber-300/50' 
                  : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 hover:bg-emerald-500/30'
              }`}
              title="Toggle between Pharmacist Admin View and Pet Parent View"
            >
              <RefreshCw className="w-3 h-3" />
              {role === 'pharmacist' ? '👨‍⚕️ Pharmacist Mode Active' : 'Switch to Pharmacist View'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <div className="relative flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
                <span className="absolute text-[11px] font-black text-amber-300">Rx</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-teal-900 to-emerald-800 dark:from-white dark:via-teal-200 dark:to-emerald-400 bg-clip-text text-transparent">
                  PetMediCare<span className="text-emerald-600 dark:text-emerald-400">™</span>
                </span>
                <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider border border-emerald-300/30">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                Certified Veterinary Pharmacy & Care
              </p>
            </div>
          </Link>

          {/* Search Bar with Live Autocomplete */}
          <div ref={searchRef} className="hidden md:flex flex-1 max-w-xl relative">
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <input
                type="text"
                placeholder="Search 40+ vet medicines (e.g. Bravecto, Apoquel, Rimadyl, Heartgard)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-24 py-2.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:bg-white dark:focus:bg-slate-800 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15 transition-all shadow-xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 shadow-xs"
              >
                Search
              </button>
            </form>

            {/* Live Autocomplete Dropdown */}
            {isSearchOpen && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden z-50">
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <span>Found {searchResults.length} verified medications</span>
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Press Enter for all</span>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-96 overflow-y-auto">
                  {searchResults.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => selectProduct(item.id)}
                      className="p-3 hover:bg-emerald-50/70 dark:hover:bg-slate-800/90 cursor-pointer flex items-center gap-3 transition-colors"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded-lg border border-slate-200 dark:border-slate-700 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{item.name}</h4>
                          {item.isRxRequired ? (
                            <span className="bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                              Rx Required
                            </span>
                          ) : (
                            <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                              OTC
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{item.genericName} • {item.brand}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{formatPrice(item.price)}</span>
                          <span className="text-[11px] text-slate-400">({item.packSize})</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 text-center">
                  <button
                    onClick={handleSearchSubmit}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    View all matching results →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Action Icons & Badges */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* PawPassport Quick Link */}
            <Link
              href="/pets"
              className={`hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
                pathname === '/pets'
                  ? 'bg-teal-50 dark:bg-teal-950 border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <Dog className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>PawPassport™</span>
              <span className="bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                {pets.length}
              </span>
            </Link>

            {/* Prescriptions Vault Link */}
            <Link
              href="/prescriptions"
              className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all border ${
                pathname === '/prescriptions'
                  ? 'bg-teal-50 dark:bg-teal-950 border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-200'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <FileText className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>Rx Vault</span>
            </Link>

            {/* Wishlist Link */}
            <Link
              href="/products?wishlist=true"
              className="relative p-2.5 text-slate-700 dark:text-slate-300 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
              title="Saved Medicines"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Shopping Cart Button */}
            <button
              onClick={openCartDrawer}
              className="relative flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-700/20 active:scale-95"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <div className="hidden sm:flex flex-col text-left leading-tight">
                <span className="text-[10px] text-emerald-100 font-normal">My Cart</span>
                <span className="font-extrabold">{formatPrice(total)}</span>
              </div>
              {itemCount > 0 && (
                <span className="bg-amber-400 text-slate-950 text-[11px] font-black px-2 py-0.5 rounded-full shadow-xs">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 dark:text-slate-300 hover:text-slate-900 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Secondary Category & Feature Links */}
        <nav className="hidden md:flex items-center justify-between pt-3 mt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-6">
            <Link
              href="/products"
              className={`hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1.5 ${
                pathname === '/products' ? 'text-emerald-700 dark:text-emerald-400 font-bold border-b-2 border-emerald-600 pb-0.5' : ''
              }`}
            >
              <Pill className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Browse All Medicines</span>
            </Link>

            <Link
              href="/dosage-calculator"
              className={`hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1.5 ${
                pathname === '/dosage-calculator' ? 'text-emerald-700 dark:text-emerald-400 font-bold border-b-2 border-emerald-600 pb-0.5' : ''
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span>Dosage Calculator</span>
              <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[9px] font-bold px-1.5 py-0.2 rounded-full">Interactive</span>
            </Link>

            <Link
              href="/interaction-checker"
              className={`hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1.5 ${
                pathname === '/interaction-checker' ? 'text-emerald-700 dark:text-emerald-400 font-bold border-b-2 border-emerald-600 pb-0.5' : ''
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              <span>Drug Interaction Checker</span>
            </Link>

            <Link
              href="/emergency-vet"
              className={`hover:text-rose-600 dark:hover:text-rose-400 transition-colors flex items-center gap-1.5 ${
                pathname === '/emergency-vet' ? 'text-rose-600 dark:text-rose-400 font-bold border-b-2 border-rose-600 pb-0.5' : ''
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
              <span>24/7 AI Emergency Vet</span>
            </Link>

            <Link
              href="/vet-consult"
              className={`hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors flex items-center gap-1.5 ${
                pathname === '/vet-consult' ? 'text-cyan-700 dark:text-cyan-400 font-bold border-b-2 border-cyan-600 pb-0.5' : ''
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Tele-Vet Consult</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                pathname === '/admin'
                  ? 'bg-slate-900 dark:bg-emerald-950 text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>Pharmacist Portal</span>
            </Link>

            <Link
              href="/track-order"
              className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Track Order</span>
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-4 shadow-xl">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search medications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm text-slate-900 dark:text-white"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          </form>

          <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold">
            <Link
              href="/products?species=Dog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center gap-1"
            >
              <Dog className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>Dogs</span>
            </Link>
            <Link
              href="/products?species=Cat"
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center gap-1"
            >
              <Cat className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              <span>Cats</span>
            </Link>
            <Link
              href="/products?species=Bird"
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center gap-1"
            >
              <Bird className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              <span>Birds</span>
            </Link>
          </div>

          <div className="space-y-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
            <Link
              href="/products"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <div className="flex items-center gap-2.5">
                <Pill className="w-4 h-4 text-emerald-600" />
                <span>All Medicines Catalog</span>
              </div>
            </Link>

            <Link
              href="/dosage-calculator"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <div className="flex items-center gap-2.5">
                <Calculator className="w-4 h-4 text-teal-600" />
                <span>Dosage Calculator</span>
              </div>
            </Link>

            <Link
              href="/emergency-vet"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 font-bold"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping"></span>
                <span>24/7 AI Emergency Vet</span>
              </div>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
