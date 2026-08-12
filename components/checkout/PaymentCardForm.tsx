'use client';

import React, { useState } from 'react';
import { CreditCard, ShieldCheck, Lock, CheckCircle2, Sparkles } from 'lucide-react';

interface PaymentCardFormProps {
  onComplete: (details: any) => void;
  isProcessing: boolean;
}

export const PaymentCardForm: React.FC<PaymentCardFormProps> = ({ onComplete, isProcessing }) => {
  const [cardNumber, setCardNumber] = useState('4532 8820 9914 3082');
  const [cardHolder, setCardHolder] = useState('TAHMID SADIF');
  const [expiry, setExpiry] = useState('08/28');
  const [cvv, setCvv] = useState('892');
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 16);
    let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 3) {
      val = `${val.substring(0, 2)}/${val.substring(2, 4)}`;
    }
    setExpiry(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      cardNumber: cardNumber.replace(/\s+/g, ''),
      cardHolder,
      expiry,
      cvv,
      type: 'card'
    });
  };

  // Card brand detection
  const isVisa = cardNumber.startsWith('4');
  const isMastercard = cardNumber.startsWith('5');
  const isAmex = cardNumber.startsWith('3');

  return (
    <div className="space-y-6">
      
      {/* 3D Visual Credit Card Display */}
      <div className="perspective-1000 max-w-sm mx-auto">
        <div
          className={`w-full aspect-[1.586] rounded-2xl p-5 text-white shadow-2xl relative transition-transform duration-500 transform-style-3d bg-gradient-to-tr from-slate-900 via-teal-900 to-emerald-800 border border-teal-500/30 ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {!isFlipped ? (
            /* Front of Card */
            <div className="h-full flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-8 h-6 rounded-md bg-amber-400/80 border border-amber-200/50 flex items-center justify-center">
                    <div className="w-5 h-4 border border-amber-600/40 rounded-xs grid grid-cols-2"></div>
                  </div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-300">
                    PetMediCare™ Secure
                  </span>
                </div>

                <div className="font-extrabold text-sm tracking-wider uppercase">
                  {isVisa && 'VISA'}
                  {isMastercard && 'MASTERCARD'}
                  {isAmex && 'AMEX'}
                  {!isVisa && !isMastercard && !isAmex && 'CARD'}
                </div>
              </div>

              <div className="font-mono text-lg tracking-widest text-center py-2 font-bold drop-shadow-md">
                {cardNumber || '•••• •••• •••• ••••'}
              </div>

              <div className="flex items-center justify-between text-xs font-mono">
                <div>
                  <p className="text-[9px] uppercase tracking-wider text-slate-300">Cardholder</p>
                  <p className="font-bold tracking-wide truncate max-w-[150px]">{cardHolder || 'FULL NAME'}</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] uppercase tracking-wider text-slate-300">Expires</p>
                  <p className="font-bold">{expiry || 'MM/YY'}</p>
                </div>
              </div>
            </div>
          ) : (
            /* Back of Card */
            <div className="h-full flex flex-col justify-between rotate-y-180">
              <div className="w-full h-8 bg-slate-950 -mx-5 mt-2"></div>
              <div className="bg-white/90 p-2 rounded text-slate-900 text-right font-mono text-xs font-bold">
                CVV: {cvv || '•••'}
              </div>
              <p className="text-[9px] text-slate-300 text-center">
                256-Bit SSL Encrypted Pet Healthcare Gateway
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Card Input Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Card Number:
          </label>
          <div className="relative">
            <input
              type="text"
              required
              placeholder="4532 8820 9914 3082"
              value={cardNumber}
              onChange={handleCardNumberChange}
              onFocus={() => setIsFlipped(false)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
            <CreditCard className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            Cardholder Name:
          </label>
          <input
            type="text"
            required
            placeholder="TAHMID SADIF"
            value={cardHolder}
            onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
            onFocus={() => setIsFlipped(false)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 uppercase focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Expiry Date:
            </label>
            <input
              type="text"
              required
              placeholder="MM/YY"
              value={expiry}
              onChange={handleExpiryChange}
              onFocus={() => setIsFlipped(false)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono text-center text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Security CVV:
            </label>
            <input
              type="password"
              required
              maxLength={4}
              placeholder="892"
              value={cvv}
              onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
              onFocus={() => setIsFlipped(true)}
              onBlur={() => setIsFlipped(false)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono text-center text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs text-emerald-900">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>PCI-DSS Level 1 Encrypted & Stripe Visual Sandbox Ready</span>
        </div>

        <button
          type="submit"
          disabled={isProcessing}
          className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-extrabold rounded-xl text-sm transition-all shadow-lg shadow-emerald-700/25 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
        >
          {isProcessing ? (
            <span>Authorizing Card Payment...</span>
          ) : (
            <>
              <Lock className="w-4 h-4 text-emerald-300" />
              <span>Confirm & Pay via Card</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
