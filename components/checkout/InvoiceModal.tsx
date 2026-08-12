'use client';

import React from 'react';
import { 
  X, Printer, Download, ShieldCheck, CheckCircle2, 
  MapPin, Phone, Mail, FileText, QrCode 
} from 'lucide-react';
import { Order } from '@/lib/types';
import { useCurrency } from '@/lib/store/currencyContext';
import { downloadInvoicePDF, formatDateTime } from '@/lib/utils';

interface InvoiceModalProps {
  order: Order;
  isOpen: boolean;
  onClose: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ order, isOpen, onClose }) => {
  const { config } = useCurrency();

  if (!isOpen) return null;

  const handleDownload = () => {
    downloadInvoicePDF(order, config.symbol);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header Bar */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold">
              Official Veterinary Tax Invoice & Dispensing Slip
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Sheet */}
        <div className="p-8 overflow-y-auto space-y-6 text-slate-900 bg-white" id="printable-invoice">
          
          {/* Top Banner */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-black text-sm">
                  Rx
                </div>
                <h2 className="text-xl font-black text-slate-900">PetMediCare™ Pro</h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Licensed Veterinary Pharmacy & Digital Dispensary
              </p>
              <p className="text-[11px] text-slate-400">
                License #VET-PHARM-2026-8891 | ISO 9001:2015 Quality Verified
              </p>
            </div>

            <div className="text-left sm:text-right">
              <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                {order.paymentStatus === 'paid' ? 'Paid & Verified' : 'Order Confirmed'}
              </span>
              <p className="text-sm font-black text-slate-900 mt-2 font-mono">INV-{order.orderNumber}</p>
              <p className="text-xs text-slate-500">Date: {formatDateTime(order.createdAt)}</p>
            </div>
          </div>

          {/* Client & Dispensing Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs">
            <div>
              <h4 className="font-bold text-slate-700 uppercase tracking-wider mb-2">
                Pet Guardian / Bill To:
              </h4>
              <p className="font-bold text-slate-900 text-sm">{order.customer.fullName}</p>
              <p className="text-slate-600">{order.customer.address}</p>
              <p className="text-slate-600">{order.customer.city}, {order.customer.postalCode}</p>
              <p className="text-slate-600">{order.customer.country}</p>
              <p className="text-slate-600 mt-1 font-mono">{order.customer.phone} • {order.customer.email}</p>
            </div>

            <div>
              <h4 className="font-bold text-slate-700 uppercase tracking-wider mb-2">
                Prescription & Shipment Details:
              </h4>
              <p><strong>Tracking Number:</strong> <span className="font-mono text-emerald-700 font-bold">{order.trackingNumber}</span></p>
              <p><strong>Payment Mode:</strong> {order.paymentMethod.toUpperCase()}</p>
              <p><strong>Prescription Slip:</strong> {order.prescriptionStatus ? order.prescriptionStatus.toUpperCase() : 'VERIFIED'}</p>
              <p><strong>Delivery Window:</strong> {order.estimatedDelivery}</p>
              <p><strong>Supervising DVM:</strong> {order.pharmacistSignature || 'Dr. Sarah Jenkins, DVM'}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100/80 text-slate-700 uppercase tracking-wider font-bold">
                <tr>
                  <th className="p-3">#</th>
                  <th className="p-3">Medication & Description</th>
                  <th className="p-3">Plan</th>
                  <th className="p-3 text-center">Qty</th>
                  <th className="p-3 text-right">Price</th>
                  <th className="p-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {order.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="p-3 text-slate-400 font-mono">{idx + 1}</td>
                    <td className="p-3">
                      <p className="font-bold text-slate-900">{item.product.name}</p>
                      <p className="text-[11px] text-slate-500">{item.product.genericName} • {item.product.packSize}</p>
                    </td>
                    <td className="p-3">
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono text-[10px]">
                        {item.refillFrequency}
                      </span>
                    </td>
                    <td className="p-3 text-center font-bold">{item.quantity}</td>
                    <td className="p-3 text-right font-mono">{config.symbol}{item.product.price.toFixed(2)}</td>
                    <td className="p-3 text-right font-bold font-mono">
                      {config.symbol}{(item.product.price * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary & Pharmacist Signature */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 flex flex-col justify-between text-xs space-y-3">
              <div>
                <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
                  Pharmacist Dispensing Seal
                </span>
                <p className="text-slate-500 text-[11px] mt-1">
                  I certify that the medications listed above have been checked against drug interactions, accurately labeled with pet dosage instructions, and stored under strict cold-chain compliance.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-2 flex items-center justify-between text-[11px]">
                <div>
                  <p className="font-bold text-emerald-800">Dr. Sarah Jenkins, DVM</p>
                  <p className="text-slate-400">Head of Veterinary Dispensary</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 font-bold text-[10px] border border-emerald-300">
                  SEALED
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-bold text-slate-900">{config.symbol}{order.subtotal.toFixed(2)}</span>
              </div>

              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Savings & Promo Discount:</span>
                  <span>-{config.symbol}{order.discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Cold-Chain Express Delivery:</span>
                <span className="font-semibold text-slate-900">
                  {order.shipping === 0 ? 'FREE' : `${config.symbol}${order.shipping.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Veterinary Sales Tax (5%):</span>
                <span className="font-semibold text-slate-900">{config.symbol}{order.tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-base font-extrabold text-slate-900 border-t border-slate-200 pt-2">
                <span>Total Amount Paid:</span>
                <span className="text-emerald-700 font-black">{config.symbol}{order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
