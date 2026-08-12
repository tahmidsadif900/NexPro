import type { Metadata } from 'next';
import './globals.css';
import { CurrencyProvider } from '@/lib/store/currencyContext';
import { NotificationProvider } from '@/lib/store/notificationsContext';
import { AuthProvider } from '@/lib/store/authContext';
import { CartProvider } from '@/lib/store/cartContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';

export const metadata: Metadata = {
  title: 'PetMediCare™ Pro — Licensed Full-Stack Veterinary Pharmacy & Tele-Pet Care',
  description: '100% genuine pet medicines, FDA/NADA registered veterinary pharmaceuticals, dosage calculators, drug interaction safety, and 24/7 AI emergency triage for dogs, cats, birds, and small animals.',
  keywords: 'pet medicine, veterinary pharmacy, bravecto, apoquel, dog medicine, cat healthcare, pet dosage calculator, vet tele-consult',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen flex flex-col font-sans">
        <CurrencyProvider>
          <NotificationProvider>
            <AuthProvider>
              <CartProvider>
                <Navbar />
                <main className="flex-1">
                  {children}
                </main>
                <Footer />
                <CartDrawer />
              </CartProvider>
            </AuthProvider>
          </NotificationProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
