'use client';

import React, { useState } from 'react';
import { Smartphone, CheckCircle2, Shield, Lock, AlertCircle } from 'lucide-react';
import { PaymentMethod } from '@/lib/types';
import { useCurrency } from '@/lib/store/currencyContext';

interface MobilePaymentFormProps {
  method: PaymentMethod;
  amountInUSD: number;
  onComplete: (details: any) => void;
  isProcessing: boolean;
}

export const MobilePaymentForm: React.FC<MobilePaymentFormProps> = ({
  method,
  amountInUSD,
  onComplete,
  isProcessing
}) => {
  const { formatPrice, convertPrice } = useCurrency();
  const [phoneNumber, setPhoneNumber] = useState('01711234567');
  const [pin, setPin] = useState('12345');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'number' | 'otp'>('number');
  const [insuranceProvider, setInsuranceProvider] = useState('Trupanion Pet Health');
  const [policyNumber, setPolicyNumber] = useState('TRU-88492-MAX');

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
    setOtp('5849'); // Simulated auto-OTP
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      phoneNumber,
      otp,
      method,
      transactionId: `TXN-${method.toUpperCase()}-${Math.floor(10000000 + Math.random() * 90000000)}`,
      insuranceProvider: method === 'insurance' ? insuranceProvider : undefined,
      policyNumber: method === 'insurance' ? policyNumber : undefined,
    });
  };

  if (method === 'insurance') {
    return (
      <form onSubmit={handleVerify} className="space-y-4 bg-cyan-50/50 p-5 rounded-2xl border border-cyan-200">
        <div className="flex items-center gap-2.5 text-cyan-900 font-bold text-sm mb-2">
          <Shield className="w-5 h-5 text-cyan-600" />
          <span>Direct Pet Insurance Claim Settlement</span>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Pet Insurance Provider:
          </label>
          <select
            value={insuranceProvider}
            onChange={(e) => setInsuranceProvider(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-900"
          >
            <option value="Trupanion Pet Health">Trupanion Pet Health (90% Direct Pay)</option>
            <option value="Nationwide Pet Insurance">Nationwide Veterinary Care</option>
            <option value="Healthy Paws">Healthy Paws Pet Insurance</option>
            <option value="Embrace Pet Insurance">Embrace Pet Rx Coverage</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Policy / Member ID:
          </label>
          <input
            type="text"
            required
            placeholder="TRU-88492-MAX"
            value={policyNumber}
            onChange={(e) => setPolicyNumber(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono font-bold"
          />
        </div>

        <p className="text-[11px] text-cyan-800">
          PetMediCare automatically submits an electronic itemized veterinary invoice and Rx claim directly to your insurance company.
        </p>

        <button
          type="submit"
          disabled={isProcessing}
          className="w-full py-3 bg-cyan-700 hover:bg-cyan-800 text-white font-bold rounded-xl text-xs transition-all shadow-md"
        >
          {isProcessing ? 'Submitting Direct Claim...' : 'Authorize Pet Insurance Direct Billing'}
        </button>
      </form>
    );
  }

  const isBkash = method === 'bkash';
  const isNagad = method === 'nagad';

  return (
    <div className={`p-5 rounded-2xl border ${
      isBkash 
        ? 'bg-pink-50/60 border-pink-200' 
        : isNagad 
        ? 'bg-orange-50/60 border-orange-200' 
        : 'bg-slate-50 border-slate-200'
    }`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Smartphone className={`w-5 h-5 ${isBkash ? 'text-pink-600' : isNagad ? 'text-orange-600' : 'text-slate-700'}`} />
          <h4 className="text-sm font-extrabold capitalize text-slate-900">
            {method.toUpperCase()} Mobile Direct Gateway
          </h4>
        </div>
        <span className="text-xs font-black px-2.5 py-1 rounded-full bg-white shadow-xs font-mono">
          Payable: {formatPrice(amountInUSD)}
        </span>
      </div>

      {step === 'number' ? (
        <form onSubmit={handleSendOTP} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Your {method.toUpperCase()} Mobile Account Number:
            </label>
            <input
              type="text"
              required
              placeholder="017XXXXXXXX or 018XXXXXXXX"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-mono font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Account PIN (Secure Sandbox):
            </label>
            <input
              type="password"
              required
              maxLength={5}
              placeholder="•••••"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-mono tracking-widest text-center font-bold text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            className={`w-full py-3 text-white font-extrabold rounded-xl text-xs transition-all shadow-md ${
              isBkash
                ? 'bg-pink-600 hover:bg-pink-700'
                : isNagad
                ? 'bg-orange-600 hover:bg-orange-700'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            Confirm & Send OTP Code
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerify} className="space-y-3">
          <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs">
            <p className="text-slate-600">Simulated 4-Digit OTP Code sent to: <strong className="text-slate-900">{phoneNumber}</strong></p>
            <p className="text-emerald-700 font-mono font-bold mt-0.5">Use Code: 5849</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Enter 4-Digit Verification OTP:
            </label>
            <input
              type="text"
              required
              maxLength={6}
              placeholder="5849"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-base font-mono tracking-widest text-center font-black text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <span>Authorizing {method.toUpperCase()} Transaction...</span>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>Authorize {formatPrice(amountInUSD)} Payment</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
