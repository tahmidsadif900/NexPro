'use client';

import { useCallback, useEffect, useState } from 'react';
import { INITIAL_PRODUCTS } from '@/lib/data/initialProducts';
import { Product } from '@/lib/types';

/**
 * Live product catalog hook.
 *
 * Renders instantly from the bundled catalog (great for SSR + zero-latency
 * first paint), then swaps in the live server catalog (SQLite via
 * /api/products) — so products added/edited in the admin console appear
 * on the storefront without a page refresh after any action.
 */
export function useProducts() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isLive, setIsLive] = useState(false);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/products', { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        if (json.success && Array.isArray(json.products) && json.products.length > 0) {
          setProducts(json.products);
          setIsLive(true);
        }
      }
    } catch {
      // Network hiccup — keep the bundled catalog rendering
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { products, isLive, loading, refresh };
}
