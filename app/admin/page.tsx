'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  ShieldCheck, TrendingUp, Package, FileText, AlertTriangle,
  CheckCircle2, XCircle, Plus, Minus, Trash2,
  Search, RefreshCw, DollarSign, Boxes
} from 'lucide-react';
import { useCurrency } from '@/lib/store/currencyContext';
import { useNotification } from '@/lib/store/notificationsContext';
import { useProducts } from '@/lib/hooks/useProducts';
import { Product, Order, Prescription, OrderStatus } from '@/lib/types';

const ORDER_STATUSES: OrderStatus[] = [
  'placed',
  'pharmacist_review',
  'approved',
  'dispensed',
  'out_for_delivery',
  'delivered'
];

export default function AdminDashboardPage() {
  const { formatPrice } = useCurrency();
  const { showToast } = useNotification();
  const { products: productsList, refresh } = useProducts();

  const [activeTab, setActiveTab] = useState<'analytics' | 'inventory' | 'prescriptions' | 'orders'>('analytics');
  const [searchFilter, setSearchFilter] = useState('');
  const [isAddingMed, setIsAddingMed] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [serverRx, setServerRx] = useState<Prescription[]>([]);
  const [serverOrders, setServerOrders] = useState<Order[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // New Med Form State
  const [newMedName, setNewMedName] = useState('');
  const [newGenericName, setNewGenericName] = useState('');
  const [newBrand, setNewBrand] = useState('Zoetis');
  const [newCategory, setNewCategory] = useState<any>('Flea & Tick');
  const [newPrice, setNewPrice] = useState(45.00);
  const [newStock, setNewStock] = useState(100);
  const [newIsRx, setNewIsRx] = useState(true);

  const loadServerData = useCallback(async () => {
    try {
      const [rxRes, ordersRes, statsRes] = await Promise.all([
        fetch('/api/prescriptions', { cache: 'no-store' }),
        fetch('/api/orders', { cache: 'no-store' }),
        fetch('/api/stats', { cache: 'no-store' })
      ]);
      if (rxRes.ok) {
        const j = await rxRes.json();
        if (j.success) setServerRx(j.prescriptions || []);
      }
      if (ordersRes.ok) {
        const j = await ordersRes.json();
        if (j.success) setServerOrders(j.orders || []);
      }
      if (statsRes.ok) {
        const j = await statsRes.json();
        if (j.success) setStats(j.stats);
      }
    } catch {
      // Server briefly unavailable — UI keeps rendering with local data
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    loadServerData();
  }, [loadServerData]);

  // ------------------------------------------------------------------
  // Prescription verification (persisted via /api/prescriptions/:id)
  // ------------------------------------------------------------------
  const handleRxDecision = async (id: string, status: 'approved' | 'rejected') => {
    const notes = status === 'approved'
      ? 'Supervising DVM verified license and dosage.'
      : 'Illegible signature or incomplete license details.';
    try {
      const res = await fetch(`/api/prescriptions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, pharmacistNotes: notes })
      });
      if (res.ok) {
        const j = await res.json();
        setServerRx(prev => prev.map(r => (r.id === id ? j.prescription : r)));
      }
    } catch {
      // fall through to optimistic local update below
    }
    setServerRx(prev => prev.map(r => (r.id === id ? { ...r, status, pharmacistNotes: notes } : r)));
    if (status === 'approved') {
      showToast('success', 'Prescription Approved', `Rx #${id} marked as authorized for dispensing.`);
    } else {
      showToast('warning', 'Prescription Rejected', `Rx #${id} requires customer correction.`);
    }
  };

  // ------------------------------------------------------------------
  // Inventory CRUD (persisted via /api/products)
  // ------------------------------------------------------------------
  const handleAddMedication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedName.trim()) return;

    const created: Product = {
      id: `custom-${Date.now()}`,
      name: newMedName,
      genericName: newGenericName || newMedName,
      brand: newBrand,
      species: ['Dog', 'Cat'],
      category: newCategory,
      form: 'Oral Tablet',
      strength: 'Standard Dosage',
      packSize: '30 Tablets',
      price: newPrice,
      inStock: newStock > 0,
      stockCount: newStock,
      isRxRequired: newIsRx,
      rating: 5.0,
      reviewCount: 1,
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80',
      description: 'Clinically verified veterinary pharmaceutical dispensed under pharmacist oversight.',
      shortDescription: 'Certified veterinary formulation.',
      activeIngredients: [newGenericName || 'Active Pharmaceutical Ingredient'],
      dosageGuide: [
        { species: 'Dog / Cat', weightRange: 'All weights', dosage: 'As directed by vet', frequency: 'Daily' }
      ],
      administrationNotes: 'Administer with food.',
      sideEffects: ['None noted when taken as directed.'],
      warnings: ['Keep out of reach of children.'],
      storage: 'Store room temp 15-25°C',
      fdaApprovalNo: 'NADA Verified',
      batchNumber: `BAT-${Math.floor(1000 + Math.random() * 9000)}`,
      expiryDate: '2028-12-31',
      sku: `SKU-${Date.now().toString().slice(-6)}`,
      tags: ['New Release']
    } as Product;

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(created)
      });
      if (!res.ok) throw new Error('Failed to save product');
      showToast('success', 'Medication Added to Inventory', `${created.name} is now live in the store.`);
    } catch {
      showToast('warning', 'Sync Issue', 'Could not persist the product to the server database.');
    }
    await refresh();
    setIsAddingMed(false);
    setNewMedName('');
    setNewGenericName('');
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!confirm(`Remove "${name}" from the catalog? This cannot be undone.`)) return;
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      showToast('success', 'Product Removed', `${name} deleted from inventory.`);
    } catch {
      showToast('warning', 'Sync Issue', 'Could not delete the product on the server.');
    }
    await refresh();
  };

  const handleStockAdjust = async (product: Product, delta: number) => {
    const stockCount = Math.max(0, product.stockCount + delta);
    const inStock = stockCount > 0;
    // optimistic
    // (storefront refresh picks the change up on next render via refresh())
    try {
      await fetch(`/api/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stockCount, inStock })
      });
    } catch {
      showToast('warning', 'Sync Issue', 'Stock update could not be saved to the server.');
    }
    await refresh();
  };

  // ------------------------------------------------------------------
  // Order fulfillment (persisted via /api/orders/:id)
  // ------------------------------------------------------------------
  const handleOrderStatusChange = async (order: Order, status: string) => {
    const next = status as OrderStatus;
    setServerOrders(prev => prev.map(o => (o.id === order.id ? { ...o, orderStatus: next } : o)));
    try {
      const res = await fetch(`/api/orders/${order.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderStatus: next })
      });
      if (!res.ok) throw new Error('Update failed');
      const j = await res.json();
      setServerOrders(prev => prev.map(o => (o.id === order.id ? j.order : o)));
    } catch {
      showToast('warning', 'Sync Issue', `Order ${order.orderNumber} status could not be saved.`);
    }
  };

  const filteredProducts = productsList.filter(p =>
    p.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
    p.genericName.toLowerCase().includes(searchFilter.toLowerCase()) ||
    p.batchNumber.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>Supervising Pharmacist & Administrator Console</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            Pharmacy Control Center & Dispensary
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadServerData}
            className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-emerald-700 transition-colors"
            title="Refresh live data"
          >
            <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
          </button>
          <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs font-bold">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeTab === 'analytics' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeTab === 'inventory' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Inventory ({productsList.length})
            </button>
            <button
              onClick={() => setActiveTab('prescriptions')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeTab === 'prescriptions' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Rx Queue ({serverRx.length})
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeTab === 'orders' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Orders ({serverOrders.length})
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
                <span>Gross Revenue (Paid Orders)</span>
                <DollarSign className="w-5 h-5 text-emerald-600" />
              </div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">
                {stats ? formatPrice(stats.totalRevenueUSD) : '—'}
              </p>
              <p className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +{stats?.monthlyRevenueGrowth ?? '—'}% from last month
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
                <span>Total Orders Placed</span>
                <Package className="w-5 h-5 text-teal-600" />
              </div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">{stats ? stats.totalOrdersCompleted : '—'}</p>
              <p className="text-xs text-slate-400">{stats ? `${stats.deliveredOrders} delivered` : 'Loading…'}</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
                <span>Active Prescriptions</span>
                <FileText className="w-5 h-5 text-cyan-600" />
              </div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">{stats ? stats.activePrescriptions : '—'}</p>
              <p className="text-xs text-cyan-700 font-bold">{stats ? `${stats.pendingRxVerifications} awaiting DVM verification` : 'Loading…'}</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase tracking-wider">
                <span>Inventory Health</span>
                <Boxes className="w-5 h-5 text-amber-500" />
              </div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">
                {stats ? `${stats.inStockProducts}/${stats.totalProducts}` : '—'}
              </p>
              <p className={`text-xs font-bold ${stats && stats.lowStockCount > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
                {stats ? `${stats.lowStockCount} SKU(s) low on stock` : 'Loading…'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INVENTORY & PRODUCT MANAGEMENT */}
      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-3xl border border-slate-200 shadow-xs">
            <div className="relative flex-1 max-w-sm">
              <input
                type="text"
                placeholder="Search inventory by name, generic, or batch #..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <button
              onClick={() => setIsAddingMed(!isAddingMed)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>{isAddingMed ? 'Cancel' : 'Add New Medicine'}</span>
            </button>
          </div>

          {/* Add Medicine Form */}
          {isAddingMed && (
            <form onSubmit={handleAddMedication} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4 animate-in fade-in">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                Add Pharmaceutical Product to Catalog
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Medication Name:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Heartgard Plus"
                    value={newMedName}
                    onChange={(e) => setNewMedName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Generic Chemical Compound:</label>
                  <input
                    type="text"
                    placeholder="e.g. Ivermectin / Pyrantel"
                    value={newGenericName}
                    onChange={(e) => setNewGenericName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Manufacturer / Brand:</label>
                  <input
                    type="text"
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price (USD):</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Initial Stock Count:</label>
                  <input
                    type="number"
                    value={newStock}
                    onChange={(e) => setNewStock(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  />
                </div>
                <div className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    id="rxCheck"
                    checked={newIsRx}
                    onChange={(e) => setNewIsRx(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600 rounded"
                  />
                  <label htmlFor="rxCheck" className="text-xs font-bold text-slate-900 cursor-pointer">
                    Requires Veterinary Rx
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs"
              >
                Save & Publish to Catalog
              </button>
            </form>
          )}

          {/* Table */}
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Medication</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Batch #</th>
                    <th className="p-3.5">Stock</th>
                    <th className="p-3.5">Price</th>
                    <th className="p-3.5">Rx Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProducts.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50/50">
                      <td className="p-3.5 font-bold text-slate-900 flex items-center gap-2.5">
                        <img src={p.image} alt={p.name} className="w-8 h-8 rounded-lg object-cover" />
                        <div>
                          <p>{p.name}</p>
                          <p className="text-[10px] text-slate-400 font-normal">{p.genericName}</p>
                        </div>
                      </td>
                      <td className="p-3.5 text-slate-600">{p.category}</td>
                      <td className="p-3.5 font-mono text-slate-600">{p.batchNumber}</td>
                      <td className="p-3.5">
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleStockAdjust(p, -10)}
                            className="w-6 h-6 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-md text-slate-600"
                            title="Restock -10"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] min-w-[60px] text-center ${
                            p.stockCount < 50 ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {p.stockCount} in stock
                          </span>
                          <button
                            onClick={() => handleStockAdjust(p, 10)}
                            className="w-6 h-6 flex items-center justify-center bg-emerald-50 hover:bg-emerald-100 rounded-md text-emerald-700"
                            title="Restock +10"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                      <td className="p-3.5 font-mono font-bold text-slate-900">{formatPrice(p.price)}</td>
                      <td className="p-3.5">
                        {p.isRxRequired ? (
                          <span className="bg-amber-100 text-amber-900 font-bold text-[10px] px-2 py-0.5 rounded-md">
                            Rx Required
                          </span>
                        ) : (
                          <span className="bg-slate-100 text-slate-700 font-bold text-[10px] px-2 py-0.5 rounded-md">
                            OTC
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 text-right whitespace-nowrap">
                        <Link
                          href={`/products/${p.id}`}
                          className="text-xs font-bold text-emerald-700 hover:underline mr-3"
                        >
                          View Page →
                        </Link>
                        <button
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                          className="text-xs font-bold text-rose-600 hover:text-rose-800 inline-flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-400 font-bold">
                        No medications match your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PRESCRIPTION QUEUE */}
      {activeTab === 'prescriptions' && (
        <div className="space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
            Prescription Verification Queue ({serverRx.length})
          </h3>

          {loadingData ? (
            <div className="bg-white p-10 rounded-3xl border border-slate-200 text-center text-xs font-bold text-slate-400">
              Loading verification queue…
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {serverRx.map(rx => (
                <div key={rx.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-extrabold text-slate-900">{rx.fileName}</h4>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        rx.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : rx.status === 'rejected'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-900'
                      }`}>
                        {rx.status}
                      </span>
                    </div>

                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs space-y-1 text-slate-600">
                      <p><strong>Patient Pet:</strong> {rx.petName} ({rx.petSpecies} • {rx.petWeight})</p>
                      <p><strong>Guardian:</strong> {rx.ownerName} ({rx.ownerPhone})</p>
                      <p><strong>Attending DVM:</strong> {rx.vetName} ({rx.vetClinic})</p>
                      <p><strong>License:</strong> {rx.vetLicenseNumber}</p>
                      <p><strong>Refills Left:</strong> {rx.refillsRemaining} of {rx.refillsAllowed}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleRxDecision(rx.id, 'rejected')}
                      disabled={rx.status === 'rejected'}
                      className="px-4 py-2 bg-rose-50 hover:bg-rose-100 disabled:opacity-40 text-rose-700 rounded-xl text-xs font-bold transition-colors"
                    >
                      Reject / Flag Rx
                    </button>

                    <button
                      onClick={() => handleRxDecision(rx.id, 'approved')}
                      disabled={rx.status === 'approved'}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white rounded-xl text-xs font-bold transition-colors"
                    >
                      Approve Prescription
                    </button>
                  </div>
                </div>
              ))}
              {serverRx.length === 0 && (
                <div className="bg-white p-10 rounded-3xl border border-slate-200 text-center text-xs font-bold text-slate-400 col-span-full">
                  Queue is clear — no pending prescriptions.
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: ORDERS QUEUE */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
            Order Fulfillment Pipeline ({serverOrders.length})
          </h3>

          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Order #</th>
                    <th className="p-3.5">Customer / Pet</th>
                    <th className="p-3.5">Items</th>
                    <th className="p-3.5">Total</th>
                    <th className="p-3.5">Payment</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {serverOrders.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50/50">
                      <td className="p-3.5 font-mono font-bold text-slate-900">
                        #{order.orderNumber}
                      </td>
                      <td className="p-3.5">
                        <p className="font-bold text-slate-900">{order.customer?.fullName}</p>
                        <p className="text-[10px] text-slate-400">{order.customer?.petName || 'Pet'}</p>
                      </td>
                      <td className="p-3.5 text-slate-600 font-medium">
                        {order.items?.length || 0} Medicines
                      </td>
                      <td className="p-3.5 font-mono font-bold text-emerald-800">
                        {formatPrice(order.total)}
                      </td>
                      <td className="p-3.5 uppercase font-mono text-[10px] font-bold text-slate-700">
                        {order.paymentMethod} ({order.paymentStatus})
                      </td>
                      <td className="p-3.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          order.orderStatus === 'delivered'
                            ? 'bg-emerald-100 text-emerald-800'
                            : order.orderStatus === 'cancelled'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-teal-100 text-teal-800'
                        }`}>
                          {String(order.orderStatus).replace('_', ' ')}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <select
                          value={order.orderStatus}
                          onChange={(e) => handleOrderStatusChange(order, e.target.value)}
                          className="px-2 py-1 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-900"
                        >
                          {ORDER_STATUSES.map(s => (
                            <option key={s} value={s}>
                              {s.replace('_', ' ')}
                            </option>
                          ))}
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                  {serverOrders.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-400 font-bold">
                        No orders yet — they will appear here the moment a customer checks out.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
