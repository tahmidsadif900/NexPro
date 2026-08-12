import React from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

export default function FAQPage() {
  const faqs = [
    {
      q: 'How does the Veterinary Prescription (Rx) process work?',
      a: 'If a medicine is marked with "Rx Required", you can upload a photo of your paper vet slip, attach your saved PawPassport™ prescription, or book an online 10-minute tele-consultation with our on-duty DVMs.'
    },
    {
      q: 'How does Cold-Chain Delivery maintain medicine safety?',
      a: 'Sensitive treatments (such as Cytopoint, liquid antibiotics, and probiotics) are packed in insulated thermal foil pouches with medical gel coolants to preserve 100% therapeutic potency throughout transit.'
    },
    {
      q: 'What is the Auto-Refill & Save 10% program?',
      a: 'Auto-refill schedules routine medications (like Bravecto, Simparica Trio, and Apoquel) every 30, 60, or 90 days. You receive an automatic 10% discount on every recurring order and can pause or cancel anytime in 1 click.'
    },
    {
      q: 'Can I pay via bKash, Nagad, or Cash on Delivery?',
      a: 'Yes! We support full multi-currency and local payments including bKash, Nagad, Cash on Delivery, Apple Pay, Google Pay, Credit/Debit cards, and Direct Pet Insurance claims.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-black text-slate-900">
          Frequently Asked Questions (FAQ)
        </h1>
        <p className="text-xs text-slate-500">
          Everything you need to know about purchasing veterinary medications, prescriptions, and dosage safety.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
            <h3 className="text-sm font-extrabold text-slate-900">{faq.q}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
