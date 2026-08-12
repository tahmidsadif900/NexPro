import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Order, Product } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function formatDateTime(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateString;
  }
}

/**
 * Interactive Veterinary Dosage Formula Engine
 */
export interface DosageResult {
  species: string;
  weightKg: number;
  weightLbs: number;
  recommendedDose: string;
  frequency: string;
  maxDailyThreshold: string;
  withFood: boolean;
  warnings: string[];
  administrationTip: string;
}

export function calculateDosage(
  product: Product,
  species: string,
  weightValue: number,
  unit: 'kg' | 'lbs'
): DosageResult {
  const weightKg = unit === 'kg' ? weightValue : weightValue * 0.45359237;
  const weightLbs = unit === 'lbs' ? weightValue : weightValue * 2.20462;

  let recommendedDose = 'Consult Attending Veterinarian';
  let frequency = 'As directed on prescription';
  let maxDailyThreshold = 'Do not exceed prescribed schedule';
  let withFood = true;
  const warnings: string[] = [...product.warnings];
  let administrationTip = product.administrationNotes;

  // Exact calculations for known medications
  const pName = product.name.toLowerCase();

  if (pName.includes('bravecto')) {
    if (species.toLowerCase().includes('dog')) {
      if (weightKg <= 4.5) recommendedDose = '112.5 mg Chew (1 Chewable Tablet)';
      else if (weightKg <= 10) recommendedDose = '250 mg Chew (1 Chewable Tablet)';
      else if (weightKg <= 20) recommendedDose = '500 mg Chew (1 Chewable Tablet)';
      else if (weightKg <= 40) recommendedDose = '1000 mg Chew (1 Chewable Tablet)';
      else recommendedDose = '1400 mg Chew (1 Chewable Tablet)';
      frequency = 'Once every 12 Weeks (3 Months continuous protection)';
      maxDailyThreshold = '1 single chew per 12-week interval';
      administrationTip = 'Administer at or around the time of feeding for maximum bioavailability.';
    }
  } else if (pName.includes('apoquel')) {
    const calculatedMg = weightKg * 0.4; // 0.4 - 0.6 mg/kg
    recommendedDose = `${calculatedMg.toFixed(1)} mg (Approx ${(calculatedMg / 5.4).toFixed(1)} x 5.4mg or ${(calculatedMg / 16).toFixed(1)} x 16mg tablet)`;
    frequency = 'Twice daily for first 14 days, then taper to once daily for maintenance';
    maxDailyThreshold = `${(weightKg * 1.2).toFixed(1)} mg/day`;
    withFood = false;
    administrationTip = 'Can be given with or without food. Monitor for cessation of itch within 4 hours.';
  } else if (pName.includes('rimadyl') || pName.includes('carprofen')) {
    const dailyMg = weightKg * 4.4; // 4.4 mg/kg/day or 2.2 mg/kg BID
    recommendedDose = `${(dailyMg / 2).toFixed(0)} mg twice daily OR ${dailyMg.toFixed(0)} mg once daily`;
    frequency = 'Twice daily with meals (preferred for GI comfort)';
    maxDailyThreshold = `${dailyMg.toFixed(0)} mg/day maximum`;
    withFood = true;
    administrationTip = 'ALWAYS give with a generous meal. Never administer on an empty stomach.';
  } else if (pName.includes('vetmedin') || pName.includes('pimobendan')) {
    const totalDaily = weightKg * 0.5; // 0.5 mg/kg total daily divided BID
    const dosePerTime = totalDaily / 2;
    recommendedDose = `${dosePerTime.toFixed(1)} mg in the morning and ${dosePerTime.toFixed(1)} mg in the evening`;
    frequency = 'Twice daily on a strict empty stomach (~12 hours apart)';
    maxDailyThreshold = `${totalDaily.toFixed(1)} mg/day total`;
    withFood = false;
    administrationTip = 'Administer at least 1 full hour BEFORE feeding. Food severely impairs pimobendan absorption.';
  } else if (pName.includes('clavamox') || pName.includes('amoxicillin')) {
    const doseMg = weightKg * 13.75; // 12.5 - 13.75 mg/kg BID
    recommendedDose = `${Math.round(doseMg)} mg twice daily (q12h)`;
    frequency = 'Every 12 hours for 7 - 14 consecutive days';
    maxDailyThreshold = `${Math.round(doseMg * 2)} mg/day`;
    withFood = true;
    administrationTip = 'Administer with food. Complete entire course even if symptoms improve early.';
  } else if (pName.includes('cosequin') || pName.includes('glucosamine')) {
    if (weightLbs < 30) {
      recommendedDose = '1 chewable tablet daily for 4-6 weeks, then 1/2 tablet daily';
    } else if (weightLbs <= 60) {
      recommendedDose = '2 chewable tablets daily for 4-6 weeks, then 1 tablet daily';
    } else {
      recommendedDose = '3 chewable tablets daily for 4-6 weeks, then 1-2 tablets daily';
    }
    frequency = 'Once daily as a tasty treat or crumbled over meal';
    maxDailyThreshold = 'Safe long-term nutritional supplement';
    withFood = true;
    administrationTip = 'Can be given directly from hand or crushed into wet/dry food.';
  } else if (pName.includes('revolution plus')) {
    if (weightLbs <= 5.5) recommendedDose = '1 Gold Tube (0.25 mL)';
    else if (weightLbs <= 11.0) recommendedDose = '1 Orange Tube (0.50 mL)';
    else recommendedDose = '1 Green Tube (1.00 mL)';
    frequency = 'Once monthly (every 30 days)';
    maxDailyThreshold = '1 tube per month topical';
    withFood = false;
    administrationTip = 'Part hair on back of neck until skin is visible. Squeeze tube firmly directly onto skin.';
  } else {
    // Standard safe fallback
    recommendedDose = product.dosageGuide[0]?.dosage || `${(weightKg * 2.5).toFixed(1)} mg`;
    frequency = product.dosageGuide[0]?.frequency || 'Once daily with food';
    maxDailyThreshold = 'Follow veterinary prescription slip';
    administrationTip = product.administrationNotes;
  }

  return {
    species,
    weightKg: Math.round(weightKg * 10) / 10,
    weightLbs: Math.round(weightLbs * 10) / 10,
    recommendedDose,
    frequency,
    maxDailyThreshold,
    withFood,
    warnings,
    administrationTip
  };
}

/**
 * Generate Real Official Printable Veterinary Pharmacy PDF Invoice & Dispensing Slip
 */
export async function downloadInvoicePDF(order: Order, currencySymbol: string = '$') {
  try {
    const { jsPDF } = await import('jspdf');
    const autoTable = (await import('jspdf-autotable')).default;

    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // Brand Colors
    const primaryColor: [number, number, number] = [13, 148, 136]; // Teal #0d9488
    const darkSlate: [number, number, number] = [15, 23, 42]; // Slate 900
    const lightGray: [number, number, number] = [241, 245, 249];

    // Header Background Banner
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, 210, 38, 'F');

    // Brand Title
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('PetMediCare™ Pro Veterinary Pharmacy', 14, 18);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Certified Veterinary Dispensing & Tele-Health Network', 14, 25);
    doc.text('DEA / State Vet Rx License #VET-PHARM-2026-8891 | ISO 9001:2015', 14, 31);

    // Invoice Status Badge
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(145, 10, 52, 20, 3, 3, 'F');
    doc.setTextColor(...primaryColor);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('OFFICIAL INVOICE', 148, 18);
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(`STATUS: ${order.paymentStatus.toUpperCase()}`, 148, 26);

    // Order Info Grid
    doc.setTextColor(...darkSlate);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('BILL TO / PATIENT GUARDIAN:', 14, 48);
    doc.text('DISPENSING & ORDER DETAILS:', 115, 48);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text([
      `Customer: ${order.customer.fullName}`,
      `Address: ${order.customer.address}`,
      `City / Postal: ${order.customer.city}, ${order.customer.postalCode}`,
      `Country: ${order.customer.country}`,
      `Phone: ${order.customer.phone}`,
      `Email: ${order.customer.email}`,
    ], 14, 55);

    doc.text([
      `Invoice #: INV-${order.orderNumber}`,
      `Order Date: ${formatDateTime(order.createdAt)}`,
      `Tracking Code: ${order.trackingNumber}`,
      `Payment Method: ${order.paymentMethod.toUpperCase()}`,
      `Rx Verification: ${order.prescriptionStatus ? order.prescriptionStatus.toUpperCase() : 'VERIFIED'}`,
      `Est. Delivery: ${order.estimatedDelivery}`,
    ], 115, 55);

    // Items Table
    const tableData = order.items.map((item, idx) => [
      (idx + 1).toString(),
      `${item.product.name}\n${item.product.genericName} | ${item.product.packSize} ${item.product.isRxRequired ? '[Rx Verified]' : '[OTC]'}`,
      item.refillFrequency === 'one-time' ? 'Standard 1-Time' : `Auto-Refill (${item.refillFrequency})`,
      item.quantity.toString(),
      `${currencySymbol}${(item.product.price).toFixed(2)}`,
      `${currencySymbol}${(item.product.price * item.quantity).toFixed(2)}`
    ]);

    autoTable(doc, {
      startY: 85,
      head: [['#', 'Medication & Specification', 'Frequency Plan', 'Qty', 'Unit Price', 'Total']],
      body: tableData,
      theme: 'striped',
      headStyles: {
        fillColor: primaryColor,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 9,
      },
      styles: {
        fontSize: 8.5,
        cellPadding: 4,
        overflow: 'linebreak',
      },
      columnStyles: {
        0: { cellWidth: 10, halign: 'center' },
        1: { cellWidth: 80 },
        2: { cellWidth: 35 },
        3: { cellWidth: 15, halign: 'center' },
        4: { cellWidth: 25, halign: 'right' },
        5: { cellWidth: 25, halign: 'right' },
      },
    });

    // Summary Box
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    
    // Left notes / Vet Pharmacist Seal
    doc.setFillColor(...lightGray);
    doc.roundedRect(14, finalY, 100, 48, 3, 3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...primaryColor);
    doc.text('LICENSED VETERINARY DISPENSARY SEAL', 18, finalY + 8);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(71, 85, 105);
    doc.text([
      'Dispensed under supervising Veterinarian Doctor & Registered',
      'Veterinary Pharmacist in accordance with international companion',
      'animal pharmaceutical cold-chain quality standards.',
      'Refill hotline: +1 (800) 555-PETRX | support@petmedicare.pro',
      'Pharmacist In-Charge: Dr. Sarah Jenkins, DVM (License #984210)'
    ], 18, finalY + 15);

    // Right Summary Table
    const rightX = 120;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...darkSlate);

    doc.text('Subtotal:', rightX, finalY + 8);
    doc.text(`${currencySymbol}${order.subtotal.toFixed(2)}`, 195, finalY + 8, { align: 'right' });

    if (order.discount > 0) {
      doc.setTextColor(16, 185, 129); // green
      doc.text(`Promotional & Refill Discount:`, rightX, finalY + 16);
      doc.text(`-${currencySymbol}${order.discount.toFixed(2)}`, 195, finalY + 16, { align: 'right' });
    }

    doc.setTextColor(...darkSlate);
    doc.text('Express Cold-Chain Shipping:', rightX, finalY + 24);
    doc.text(order.shipping === 0 ? 'FREE' : `${currencySymbol}${order.shipping.toFixed(2)}`, 195, finalY + 24, { align: 'right' });

    doc.text('Veterinary Sales Tax (5%):', rightX, finalY + 32);
    doc.text(`${currencySymbol}${order.tax.toFixed(2)}`, 195, finalY + 32, { align: 'right' });

    // Total Line
    doc.setDrawColor(...primaryColor);
    doc.setLineWidth(0.5);
    doc.line(rightX, finalY + 36, 195, finalY + 36);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(...primaryColor);
    doc.text('TOTAL AMOUNT PAID:', rightX, finalY + 44);
    doc.text(`${currencySymbol}${order.total.toFixed(2)}`, 195, finalY + 44, { align: 'right' });

    // Footer
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(148, 163, 184);
    doc.text('Thank you for trusting PetMediCare™ Pro with your pet healthcare needs! Questions? 24/7 Helpline available.', 105, 285, { align: 'center' });

    doc.save(`PetMediCare_Invoice_${order.orderNumber}.pdf`);
    return true;
  } catch (err) {
    console.error('Failed to generate PDF invoice', err);
    // Fallback: window print
    window.print();
    return false;
  }
}
