'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { PetProfile, Prescription, Order, Product } from '../types';
import { INITIAL_PETS } from '../data/samplePets';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  role: 'customer' | 'admin' | 'pharmacist';
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

const DEFAULT_USER: UserProfile = {
  id: 'usr_tahmid_2026',
  name: 'Tahmid Sadif',
  email: 'tahmid@petmedicare.pro',
  phone: '+880 1711-234567',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  role: 'customer',
  address: 'Road 11, House 45, Banani DOHS',
  city: 'Dhaka',
  postalCode: '1213',
  country: 'Bangladesh'
};

const DEFAULT_PRESCRIPTIONS: Prescription[] = [
  {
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
    status: 'approved',
    pharmacistNotes: 'Valid licensed veterinary prescription. Verified with Dr. Jenkins office.',
    refillsAllowed: 6,
    refillsRemaining: 4,
    medications: [
      { name: 'Apoquel 16mg Tablets', dosage: '1 tablet once daily', frequency: 'Daily with breakfast', duration: '6 Months', refillsLeft: 4 },
      { name: 'Cosequin DS Plus MSM', dosage: '2 chewables daily', frequency: 'Daily', duration: '12 Months', refillsLeft: 8 }
    ],
    uploadedAt: '2026-06-16T10:30:00Z'
  },
  {
    id: 'rx-2026-002',
    petName: 'Luna',
    petSpecies: 'Cat',
    petAge: '3 Years',
    petWeight: '4.2 kg',
    ownerName: 'Tahmid Sadif',
    ownerPhone: '+880 1711-234567',
    vetName: 'Dr. Elena Rostova, DVM',
    vetClinic: 'Purrfect Care Feline Clinic',
    vetLicenseNumber: 'VET-CA-672190',
    vetContact: 'dr.rostova@purrfectfeline.org',
    dateIssued: '2026-05-10',
    expiryDate: '2027-05-10',
    fileUrl: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80',
    fileName: 'Luna_RevolutionPlus_Feline_Prescription.pdf',
    status: 'approved',
    pharmacistNotes: 'Approved for feline monthly parasite shield.',
    refillsAllowed: 12,
    refillsRemaining: 9,
    medications: [
      { name: 'Revolution Plus Medium Cats', dosage: '1 Orange Tube topically', frequency: 'Monthly', duration: '12 Months', refillsLeft: 9 }
    ],
    uploadedAt: '2026-05-12T14:15:00Z'
  }
];

interface AuthContextType {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  role: 'customer' | 'admin' | 'pharmacist';
  toggleRole: () => void;
  pets: PetProfile[];
  addPet: (pet: Omit<PetProfile, 'id'>) => void;
  updatePet: (id: string, updated: Partial<PetProfile>) => void;
  deletePet: (id: string) => void;
  prescriptions: Prescription[];
  addPrescription: (rx: Omit<Prescription, 'id' | 'uploadedAt'>) => Prescription;
  updatePrescriptionStatus: (id: string, status: 'approved' | 'rejected', notes?: string) => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['orderStatus']) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER);
  const [pets, setPets] = useState<PetProfile[]>(INITIAL_PETS);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(DEFAULT_PRESCRIPTIONS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['bravecto-chewable-dog', 'cosequin-maximum-strength-plus-msm']);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // Load state from localStorage on boot
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('petmedicare_user');
      if (savedUser) setUser(JSON.parse(savedUser));

      const savedPets = localStorage.getItem('petmedicare_pets');
      if (savedPets) setPets(JSON.parse(savedPets));

      const savedRx = localStorage.getItem('petmedicare_rx');
      if (savedRx) setPrescriptions(JSON.parse(savedRx));

      const savedOrders = localStorage.getItem('petmedicare_orders');
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedWishlist = localStorage.getItem('petmedicare_wishlist');
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch (e) {
      console.warn('Storage read warning', e);
    }
    setIsInitialized(true);
  }, []);

  // Save changes
  useEffect(() => {
    if (!isInitialized) return;
    try {
      localStorage.setItem('petmedicare_user', JSON.stringify(user));
      localStorage.setItem('petmedicare_pets', JSON.stringify(pets));
      localStorage.setItem('petmedicare_rx', JSON.stringify(prescriptions));
      localStorage.setItem('petmedicare_orders', JSON.stringify(orders));
      localStorage.setItem('petmedicare_wishlist', JSON.stringify(wishlist));
    } catch (e) {}
  }, [user, pets, prescriptions, orders, wishlist, isInitialized]);

  const toggleRole = () => {
    setUser(prev => ({
      ...prev,
      role: prev.role === 'customer' ? 'pharmacist' : 'customer'
    }));
  };

  const addPet = (petData: Omit<PetProfile, 'id'>) => {
    const newPet: PetProfile = {
      ...petData,
      id: `pet_${Date.now()}`
    };
    setPets(prev => [newPet, ...prev]);
  };

  const updatePet = (id: string, updated: Partial<PetProfile>) => {
    setPets(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
  };

  const deletePet = (id: string) => {
    setPets(prev => prev.filter(p => p.id !== id));
  };

  const addPrescription = (rxData: Omit<Prescription, 'id' | 'uploadedAt'>) => {
    const newRx: Prescription = {
      ...rxData,
      id: `rx-${Date.now()}`,
      uploadedAt: new Date().toISOString()
    };
    setPrescriptions(prev => [newRx, ...prev]);
    return newRx;
  };

  const updatePrescriptionStatus = (id: string, status: 'approved' | 'rejected', notes?: string) => {
    setPrescriptions(prev => prev.map(rx => rx.id === id ? {
      ...rx,
      status,
      pharmacistNotes: notes || (status === 'approved' ? 'Verified and approved by attending licensed pharmacist.' : 'Prescription rejected due to incomplete signature/date.')
    } : rx));
  };

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order['orderStatus']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, orderStatus: status } : o));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  return (
    <AuthContext.Provider value={{
      user,
      setUser,
      role: user.role,
      toggleRole,
      pets,
      addPet,
      updatePet,
      deletePet,
      prescriptions,
      addPrescription,
      updatePrescriptionStatus,
      orders,
      addOrder,
      updateOrderStatus,
      wishlist,
      toggleWishlist,
      isInWishlist
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
