import { create } from 'zustand';
import * as productsApi from '@/api/products';
import type { Product, SortField, SortOrder } from '@/types';

const PAGE_SIZE = 20;

interface ProductsState {
  products: Product[];
  total: number;
  page: number;
  loading: boolean;
  search: string;
  sortBy: SortField;
  sortOrder: SortOrder;
  selected: Set<number>;

  load: () => void;
  setPage: (page: number) => void;
  setSearch: (q: string) => void;
  setSort: (field: SortField) => void;
  toggleSelect: (id: number) => void;
  toggleSelectAll: () => void;
  addLocal: (product: Product) => void;
}

let _controller: AbortController | null = null;

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  total: 0,
  page: 1,
  loading: false,
  search: '',
  sortBy: '',
  sortOrder: 'asc',
  selected: new Set<number>(),

  load: () => {
    if (_controller) _controller.abort();
    _controller = new AbortController();
    const signal = _controller.signal;

    const { page, search, sortBy, sortOrder } = get();
    set({ loading: true });

    productsApi
      .fetchProducts(
        {
          limit: PAGE_SIZE,
          skip: (page - 1) * PAGE_SIZE,
          sortBy: sortBy || undefined,
          order: sortBy ? sortOrder : undefined,
          q: search || undefined,
        },
        signal,
      )
      .then((data) => {
        if (!signal.aborted) {
          set({ products: data.products, total: data.total, loading: false });
        }
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (!signal.aborted) set({ loading: false });
      });
  },

  setPage: (page) => {
    set({ page, selected: new Set() });
    get().load();
  },

  setSearch: (q) => {
    set({ search: q, page: 1, selected: new Set() });
    get().load();
  },

  setSort: (field) => {
    const { sortBy, sortOrder } = get();
    if (sortBy === field) {
      set({ sortOrder: sortOrder === 'asc' ? 'desc' : 'asc', page: 1 });
    } else {
      set({ sortBy: field, sortOrder: 'asc', page: 1 });
    }
    get().load();
  },

  toggleSelect: (id) => {
    const next = new Set(get().selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    set({ selected: next });
  },

  toggleSelectAll: () => {
    const { products, selected } = get();
    if (selected.size === products.length) {
      set({ selected: new Set() });
    } else {
      set({ selected: new Set(products.map((p) => p.id)) });
    }
  },

  addLocal: (product) => {
    set((s) => ({ products: [product, ...s.products], total: s.total + 1 }));
  },
}));

export { PAGE_SIZE };
