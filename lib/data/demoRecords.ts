import { Order, Prescription } from '@/lib/types';

/**
 * Demo records used for the first-run seed (and `npm run seed -- --reset`).
 * They make the storefront, admin console and order tracking feel alive
 * out of the box. Delete the SQLite file (data/petmedicare.db) to start fresh.
 */

export const DEMO_ORDER: Order = {
  id: 'ord-2026-9901',
  orderNumber: 'PMC-990124',
  createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
  customer: {
    fullName: 'Tahmid Sadif',
    email: 'tahmid@petmedicare.pro',
    phone: '+880 1711-234567',
    address: 'Road 11, House 45, Banani DOHS',
    city: 'Dhaka',
    postalCode: '1213',
    country: 'Bangladesh',
    petName: 'Maximus (Max)'
  },
  items: [
    {
      product: {
        id: 'bravecto-chewable-dog',
        name: 'Bravecto Chewable Tablets for Dogs',
        genericName: 'Fluralaner Chewable',
        brand: 'Merck Animal Health',
        species: ['Dog'],
        category: 'Flea & Tick',
        form: 'Chewable Tablet',
        strength: '500mg / 1000mg',
        packSize: '1 Chew (12-Week Supply)',
        price: 58.99,
        inStock: true,
        stockCount: 142,
        isRxRequired: true,
        rating: 4.9,
        reviewCount: 384,
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80',
        shortDescription: 'Longest-lasting 12-week flea and tick protection.',
        description: '12 weeks continuous shield against fleas & ticks.',
        activeIngredients: ['Fluralaner'],
        dosageGuide: [],
        administrationNotes: 'Administer with food.',
        sideEffects: [],
        warnings: [],
        storage: 'Store room temp',
        fdaApprovalNo: 'NADA 141-405',
        batchNumber: 'BRV-2026-8849',
        expiryDate: '2028-04-30',
        sku: 'RX-BRV-CHEW-01',
        tags: ['Best Seller']
      },
      quantity: 1,
      refillFrequency: '90-days',
      attachedPetId: 'pet-1',
      attachedPetName: 'Maximus (Max)',
      attachedPrescriptionId: 'rx-2026-001'
    }
  ],
  subtotal: 58.99,
  discount: 5.9,
  shipping: 0,
  tax: 2.65,
  total: 55.74,
  currency: 'USD',
  paymentMethod: 'card',
  paymentStatus: 'paid',
  orderStatus: 'out_for_delivery',
  prescriptionId: 'rx-2026-001',
  prescriptionStatus: 'verified',
  trackingNumber: 'TRK-PETMED-884920BD',
  estimatedDelivery: 'Tomorrow, 04:00 PM',
  pharmacistSignature: 'Dr. Sarah Jenkins, DVM #984210'
};

export const DEMO_PRESCRIPTION: Prescription = {
  id: 'rx-2026-001',
  petName: 'Maximus (Max)',
  petSpecies: 'Dog',
  petAge: '4 Years',
  petWeight: '31.5 kg',
  ownerName: 'Tahmid Sadif',
  ownerPhone: '+880 1711-234567',
  vetName: 'Dr. Sarah Jenkins, DVM',
  vetClinic: 'Metropolitan Veterinary Referral Center',
  vetLicenseNumber: 'VET-NY-984210',
  vetContact: 'vet-sarah@metrovetclinic.com',
  dateIssued: '2026-06-15',
  expiryDate: '2027-06-15',
  fileUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
  fileName: 'Max_Apoquel_Veterinary_Rx_2026.pdf',
  status: 'pending',
  pharmacistNotes: 'Awaiting supervising DVM verification.',
  refillsAllowed: 6,
  refillsRemaining: 4,
  medications: [
    { name: 'Apoquel 16mg Tablets', dosage: '1 tablet once daily', frequency: 'Daily with breakfast', duration: '6 Months', refillsLeft: 4 }
  ],
  uploadedAt: new Date(Date.now() - 3600000 * 24).toISOString()
};

/** Demo accounts created on first run. Change the passwords after purchase! */
export const SEED_USERS = [
  {
    name: 'Dr. Sarah Jenkins, DVM',
    email: 'admin@petmedicare.pro',
    password: 'Admin@123',
    role: 'ADMIN',
    phoneNumber: '+1 555 0100'
  },
  {
    name: 'Tahmid Sadif',
    email: 'customer@petmedicare.pro',
    password: 'Customer@123',
    role: 'CUSTOMER',
    phoneNumber: '+880 1711-234567'
  }
] as const;
