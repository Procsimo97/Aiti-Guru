import type { ProductsQuery, ProductsResponse } from '@/types';
import { request } from './client';

export function fetchProducts(
  query: ProductsQuery,
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  const params = new URLSearchParams();
  params.set('limit', String(query.limit));
  params.set('skip', String(query.skip));
  if (query.sortBy) params.set('sortBy', query.sortBy);
  if (query.order) params.set('order', query.order);

  const base = query.q
    ? `/products/search?${params.toString()}&q=${encodeURIComponent(query.q)}`
    : `/products?${params.toString()}`;

  return request<ProductsResponse>(base, { signal });
}
