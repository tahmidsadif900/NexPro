'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Currency, CurrencyConfig } from '../types';

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  formatPrice: (amountInUSD: number) => string;
  convertPrice: (amountInUSD: number) => number;
  config: CurrencyConfig;
  allCurrencies: CurrencyConfig[];
}

export const CURRENCY_CONFIGS: Record<Currency, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rate: 1, name: 'US Dollar ($)' },
  BDT: { code: 'BDT', symbol: '৳', rate: 122, name: 'Bangladeshi Taka (৳)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, name: 'Euro (€)' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.78, name: 'British Pound (£)' },
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<Currency>('USD');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('petmedicare_currency') as Currency;
      if (saved && CURRENCY_CONFIGS[saved]) {
        setCurrencyState(saved);
      }
    } catch (e) {
      console.warn('LocalStorage unavailable', e);
    }
  }, []);

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem('petmedicare_currency', c);
    } catch (e) {}
  };

  const currentConfig = CURRENCY_CONFIGS[currency] || CURRENCY_CONFIGS.USD;

  const convertPrice = (amountInUSD: number): number => {
    return Math.round(amountInUSD * currentConfig.rate * 100) / 100;
  };

  const formatPrice = (amountInUSD: number): string => {
    const converted = convertPrice(amountInUSD);
    if (currency === 'BDT') {
      return `৳${converted.toLocaleString('en-BD', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    }
    if (currency === 'EUR') {
      return `€${converted.toFixed(2)}`;
    }
    if (currency === 'GBP') {
      return `£${converted.toFixed(2)}`;
    }
    return `$${converted.toFixed(2)}`;
  };

  const allCurrencies = Object.values(CURRENCY_CONFIGS);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, convertPrice, config: currentConfig, allCurrencies }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return context;
};
