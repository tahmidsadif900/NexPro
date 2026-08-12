import { NextResponse } from 'next/server';
import { Order } from '@/lib/types';

// In-memory demo order database
let storedOrders: Order[] = [
  {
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
    discount: 5.90,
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
  }
];

export async function GET() {
  return NextResponse.json({
    success: true,
    count: storedOrders.length,
    orders: storedOrders
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const orderNumber = `PMC-${Math.floor(100000 + Math.random() * 900000)}`;
    const trackingNumber = `TRK-PETMED-${Math.floor(10000000 + Math.random() * 90000000)}`;
    
    const newOrder: Order = {
      ...body,
      id: body.id || `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      trackingNumber,
      orderStatus: body.orderStatus || 'placed',
      paymentStatus: body.paymentStatus || (body.paymentMethod === 'cod' ? 'pending' : 'paid'),
      estimatedDelivery: 'Within 24 - 48 Hours Express Cold-Chain'
    };

    storedOrders.unshift(newOrder);

    return NextResponse.json({
      success: true,
      message: 'Order created successfully and placed into pharmacy fulfillment queue',
      order: newOrder
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create order' }, { status: 500 });
  }
}
