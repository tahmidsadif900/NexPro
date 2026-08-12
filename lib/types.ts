export type Species = 'Dog' | 'Cat' | 'Bird' | 'Small Pet' | 'Horse' | 'Aquatic' | 'All';

export type Category = 
  | 'Flea & Tick' 
  | 'Heartworm Prevention' 
  | 'Pain Relief & Arthritis' 
  | 'Antibiotics & Antifungals' 
  | 'Allergy & Skin Care' 
  | 'Eye & Ear Care' 
  | 'Digestive & Stomach' 
  | 'Calming & Anxiety' 
  | 'Joint & Mobility' 
  | 'Heart & Blood Pressure' 
  | 'Kidney & Urinary Care' 
  | 'Vitamins & Supplements' 
  | 'Dental Care';

export type MedicationForm = 
  | 'Chewable Tablet' 
  | 'Oral Tablet' 
  | 'Oral Capsule' 
  | 'Oral Liquid / Syrup' 
  | 'Spot-On Topical' 
  | 'Eye Drops' 
  | 'Ear Drops' 
  | 'Topical Ointment' 
  | 'Injectable' 
  | 'Powder';

export interface Product {
  id: string;
  name: string;
  genericName: string;
  brand: string;
  species: ('Dog' | 'Cat' | 'Bird' | 'Small Pet' | 'Horse' | 'Aquatic')[];
  category: Category;
  form: MedicationForm;
  strength: string; // e.g. "100mg", "2.5mg/ml"
  packSize: string; // e.g. "30 Chewable Tablets", "15ml Bottle"
  price: number;
  originalPrice?: number;
  inStock: boolean;
  stockCount: number;
  isRxRequired: boolean;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  shortDescription: string;
  activeIngredients: string[];
  dosageGuide: {
    weightRange: string;
    dosage: string;
    frequency: string;
    species: string;
  }[];
  administrationNotes: string;
  sideEffects: string[];
  warnings: string[];
  storage: string;
  fdaApprovalNo: string;
  batchNumber: string;
  expiryDate: string;
  sku: string;
  featured?: boolean;
  flashSale?: boolean;
  discountPercent?: number;
  tags: string[];
}

export type RefillFrequency = 'one-time' | '30-days' | '60-days' | '90-days';

export interface CartItem {
  product: Product;
  quantity: number;
  refillFrequency: RefillFrequency;
  attachedPetId?: string;
  attachedPetName?: string;
  attachedPrescriptionId?: string;
}

export type PaymentMethod = 'card' | 'cod' | 'bkash' | 'nagad' | 'applepay' | 'insurance';

export type OrderStatus = 
  | 'placed' 
  | 'pharmacist_review' 
  | 'approved' 
  | 'dispensed' 
  | 'out_for_delivery' 
  | 'delivered' 
  | 'cancelled';

export interface OrderCustomer {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  petName?: string;
  vetName?: string;
  vetPhone?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: OrderCustomer;
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shipping: number;
  tax: number;
  total: number;
  currency: string;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending' | 'verified';
  orderStatus: OrderStatus;
  prescriptionId?: string;
  prescriptionStatus?: 'verified' | 'pending' | 'not_required';
  orderNotes?: string;
  trackingNumber: string;
  estimatedDelivery: string;
  pharmacistSignature?: string;
  dispensedDate?: string;
}

export interface Prescription {
  id: string;
  petName: string;
  petSpecies: 'Dog' | 'Cat' | 'Bird' | 'Small Pet' | 'Horse' | 'Other';
  petAge: string;
  petWeight: string;
  ownerName: string;
  ownerPhone: string;
  vetName: string;
  vetClinic: string;
  vetLicenseNumber: string;
  vetContact: string;
  dateIssued: string;
  expiryDate: string;
  fileUrl: string;
  fileName: string;
  status: 'approved' | 'pending' | 'rejected';
  pharmacistNotes?: string;
  refillsAllowed: number;
  refillsRemaining: number;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    refillsLeft: number;
  }[];
  uploadedAt: string;
}

export interface PetProfile {
  id: string;
  name: string;
  species: 'Dog' | 'Cat' | 'Bird' | 'Small Pet' | 'Horse' | 'Aquatic' | 'Other';
  breed: string;
  age: number;
  ageUnit: 'months' | 'years';
  weight: number;
  weightUnit: 'kg' | 'lbs';
  gender: 'male' | 'female';
  isNeutered: boolean;
  allergies: string[];
  chronicConditions: string[];
  currentMedications: string[];
  microchipNumber?: string;
  avatar: string;
  birthDate?: string;
  lastVetVisit?: string;
  insuranceProvider?: string;
  insurancePolicyNumber?: string;
}

export interface VetDoctor {
  id: string;
  name: string;
  degrees: string;
  specialization: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  availableSlots: string[];
  avatar: string;
  bio: string;
  clinic: string;
  licenseNumber: string;
  languages: string[];
  isOnline: boolean;
}

export interface DrugInteraction {
  id: string;
  drug1: string;
  drug2: string;
  severity: 'Safe' | 'Caution / Monitor' | 'Severe Contraindication';
  effect: string;
  clinicalAdvice: string;
  speciesAffected: string[];
}

export interface ProductReview {
  id: string;
  productId: string;
  userName: string;
  userLocation: string;
  petName: string;
  petType: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  helpfulCount: number;
}

export interface TriageQuestion {
  id: string;
  question: string;
  options: {
    label: string;
    severity: 'low' | 'medium' | 'high' | 'emergency';
    guidance: string;
    suggestedCare: string;
    medications?: string[];
  }[];
}

export type Currency = 'USD' | 'BDT' | 'EUR' | 'GBP';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rate: number; // relative to USD
  name: string;
}
