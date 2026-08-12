'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { CartItem, Product, RefillFrequency } from '../types';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, refillFrequency?: RefillFrequency, attachedPetId?: string, attachedPetName?: string, attachedPrescriptionId?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateRefill: (productId: string, refillFrequency: RefillFrequency) => void;
  attachPetToItem: (productId: string, petId: string, petName: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  discount: number;
  autoRefillDiscount: number;
  couponDiscount: number;
  couponCode: string;
  couponApplied: boolean;
  couponError: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  shipping: number;
  tax: number;
  total: number;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;
  hasRxItems: boolean;
  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  toggleCartDrawer: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const FREE_SHIPPING_THRESHOLD = 49.00;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState<string>('');
  const [couponApplied, setCouponApplied] = useState<boolean>(false);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('petmedicare_cart_v2');
      if (savedCart) {
        setItems(JSON.parse(savedCart));
      }
      const savedCoupon = localStorage.getItem('petmedicare_coupon');
      if (savedCoupon) {
        const parsed = JSON.parse(savedCoupon);
        setCouponCode(parsed.code);
        setCouponApplied(true);
      }
    } catch (e) {
      console.error('Failed to load cart from storage', e);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('petmedicare_cart_v2', JSON.stringify(items));
      } catch (e) {}
    }
  }, [items, isLoaded]);

  const addItem = (
    product: Product,
    quantity: number = 1,
    refillFrequency: RefillFrequency = 'one-time',
    attachedPetId?: string,
    attachedPetName?: string,
    attachedPrescriptionId?: string
  ) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          refillFrequency: refillFrequency || updated[existingIndex].refillFrequency,
          attachedPetId: attachedPetId || updated[existingIndex].attachedPetId,
          attachedPetName: attachedPetName || updated[existingIndex].attachedPetName,
          attachedPrescriptionId: attachedPrescriptionId || updated[existingIndex].attachedPrescriptionId,
        };
        return updated;
      }
      return [...prev, {
        product,
        quantity,
        refillFrequency,
        attachedPetId,
        attachedPetName,
        attachedPrescriptionId
      }];
    });
    setIsCartDrawerOpen(true);
  };

  const removeItem = (productId: string) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const updateRefill = (productId: string, refillFrequency: RefillFrequency) => {
    setItems(prev => prev.map(item => item.product.id === productId ? { ...item, refillFrequency } : item));
  };

  const attachPetToItem = (productId: string, petId: string, petName: string) => {
    setItems(prev => prev.map(item => item.product.id === productId ? { ...item, attachedPetId: petId, attachedPetName: petName } : item));
  };

  const clearCart = () => {
    setItems([]);
    setCouponApplied(false);
    setCouponCode('');
    try {
      localStorage.removeItem('petmedicare_cart_v2');
      localStorage.removeItem('petmedicare_coupon');
    } catch (e) {}
  };

  const applyCoupon = (code: string): boolean => {
    const clean = code.trim().toUpperCase();
    setCouponError(null);

    const validCoupons: Record<string, string> = {
      'WELCOME15': '15% Off Your Entire Order',
      'VET2026': '20% Off Veterinary Pharmacy Discount',
      'PUPPYLOVE': '$10 Instant Discount',
      'PETFREE': 'Free Express Delivery on any order',
      'REFURR': '10% Off All Pet Medications',
    };

    if (validCoupons[clean]) {
      setCouponCode(clean);
      setCouponApplied(true);
      try {
        localStorage.setItem('petmedicare_coupon', JSON.stringify({ code: clean, title: validCoupons[clean] }));
      } catch (e) {}
      return true;
    } else {
      setCouponError('Invalid or expired coupon code. Try WELCOME15 or VET2026');
      return false;
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setCouponApplied(false);
    setCouponError(null);
    try {
      localStorage.removeItem('petmedicare_coupon');
    } catch (e) {}
  };

  // Calculations
  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }, [items]);

  // 10% auto-refill discount on subscription items
  const autoRefillDiscount = useMemo(() => {
    return items.reduce((sum, item) => {
      if (item.refillFrequency !== 'one-time') {
        return sum + (item.product.price * item.quantity * 0.10);
      }
      return sum;
    }, 0);
  }, [items]);

  const couponDiscount = useMemo(() => {
    if (!couponApplied || subtotal === 0) return 0;
    const clean = couponCode.toUpperCase();
    if (clean === 'WELCOME15') {
      return (subtotal - autoRefillDiscount) * 0.15;
    }
    if (clean === 'VET2026') {
      return (subtotal - autoRefillDiscount) * 0.20;
    }
    if (clean === 'REFURR') {
      return (subtotal - autoRefillDiscount) * 0.10;
    }
    if (clean === 'PUPPYLOVE') {
      return Math.min(10, subtotal);
    }
    return 0;
  }, [couponApplied, couponCode, subtotal, autoRefillDiscount]);

  const discount = autoRefillDiscount + couponDiscount;

  const freeShippingUnlocked = subtotal >= FREE_SHIPPING_THRESHOLD || couponCode.toUpperCase() === 'PETFREE';
  const shipping = items.length === 0 ? 0 : (freeShippingUnlocked ? 0 : 5.99);

  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  // 5% standard pharmacy sales tax on discounted taxable base
  const taxableBase = Math.max(0, subtotal - discount);
  const tax = items.length === 0 ? 0 : Math.round(taxableBase * 0.05 * 100) / 100;

  const total = Math.max(0, taxableBase + shipping + tax);

  const hasRxItems = useMemo(() => items.some(i => i.product.isRxRequired), [items]);

  const openCartDrawer = () => setIsCartDrawerOpen(true);
  const closeCartDrawer = () => setIsCartDrawerOpen(false);
  const toggleCartDrawer = () => setIsCartDrawerOpen(prev => !prev);

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      updateRefill,
      attachPetToItem,
      clearCart,
      itemCount,
      subtotal,
      discount,
      autoRefillDiscount,
      couponDiscount,
      couponCode,
      couponApplied,
      couponError,
      applyCoupon,
      removeCoupon,
      shipping,
      tax,
      total,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      amountNeededForFreeShipping,
      hasRxItems,
      isCartDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      toggleCartDrawer
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
