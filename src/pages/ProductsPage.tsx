import { useEffect, useState, useRef, useCallback } from 'react';
import { useProductsStore, PAGE_SIZE } from '@/store/productsStore';
import { useAuthStore } from '@/store/authStore';
import { useToast } from '@/components/Toast';
import ProgressBar from '@/components/ProgressBar';
import Pagination from '@/components/Pagination';
import AddProductModal from '@/components/AddProductModal';
import type { NewProduct, SortField } from '@/types';

const USD_TO_RUB = 92;

function formatPrice(usd: number): string {
  const rub = usd * USD_TO_RUB;
  const [int, dec] = rub.toFixed(2).split('.');
  return int!.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + '.' + dec;
}

type ColumnDef =
  | { field: SortField; label: string; sortable: true }
  | { key: string; label: string; sortable: false };

const COLUMNS: ColumnDef[] = [
  { field: 'title', label: 'Наименование', sortable: true },
  { key: 'brand', label: 'Вендор', sortable: false },
  { key: 'sku', label: 'Артикул', sortable: false },
  { field: 'rating', label: 'Оценка', sortable: true },
  { field: 'price', label: 'Цена, \u20BD', sortable: true },
];

export default function ProductsPage() {
  const {
    products, total, page, loading, search, sortBy, sortOrder, selected,
    load, setPage, setSearch, setSort, toggleSelect, toggleSelectAll, addLocal,
  } = useProductsStore();
  const logout = useAuthStore((s) => s.logout);
  const toast = useToast();

  const [showModal, setShowModal] = useState(false);
  const [searchInput, setSearchInput] = useState(search);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchInput(value);
      clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => setSearch(value), 300);
    },
    [setSearch],
  );

  function handleAdd(form: NewProduct) {
    addLocal({
      id: Date.now(),
      title: form.title,
      price: Number(form.price) / USD_TO_RUB,
      brand: form.brand,
      sku: form.sku,
      description: '',
      category: '',
      discountPercentage: 0,
      rating: 0,
      stock: 0,
      tags: [],
      weight: 0,
      thumbnail: '',
      images: [],
    });
    setShowModal(false);
    toast.show('Товар успешно добавлен');
  }

  function sortIndicator(field: SortField) {
    if (sortBy !== field) return null;
    return (
      <svg className={`w-3 h-3 ml-1 inline-block ${sortOrder === 'desc' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
      </svg>
    );
  }

  const allSelected = products.length > 0 && selected.size === products.length;

  return (
    <div className="min-h-screen bg-white">
      <ProgressBar loading={loading} />

      {/* Header — matches reference: title left, wide centered search */}
      <div className="border-b border-gray-200 px-6 lg:px-10 py-4 flex items-center gap-5">
        <h1 className="text-lg font-bold text-gray-900 shrink-0">Товары</h1>
        <div className="flex-1 max-w-2xl mx-auto">
          <div className="relative">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Найти"
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-primary transition-colors bg-white"
            />
          </div>
        </div>
        <button
          onClick={logout}
          className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer shrink-0"
          title="Выйти"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>

      {/* Toolbar — "Все позиции" left, actions right */}
      <div className="px-6 lg:px-10 py-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-800">Все позиции</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => load()}
            className="w-8 h-8 rounded-lg border border-current flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors cursor-pointer"
            title="Обновить"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
            </svg>
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-1.5 pl-3 pr-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-xl transition-colors cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Добавить
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="px-6 lg:px-10 relative">
        {loading && products.length > 0 && (
          <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center pointer-events-none">
            <span className="text-sm text-gray-400">Загрузка...</span>
          </div>
        )}
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-y border-gray-100">
              <th className="py-3 pr-2 pl-3.5 w-10 text-left">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded border-gray-300 accent-primary cursor-pointer"
                />
              </th>
              {COLUMNS.map((col) => {
                const key = col.sortable ? col.field : col.key;
                return (
                  <th
                    key={key}
                    className={`py-3 pr-4 font-normal text-xs text-gray-400 select-none transition-colors whitespace-nowrap ${
                      col.sortable ? 'cursor-pointer hover:text-gray-600' : ''
                    } ${key === 'price' ? 'text-right' : 'text-left'}`}
                    onClick={col.sortable ? () => setSort(col.field) : undefined}
                  >
                    {col.label}
                    {col.sortable && sortIndicator(col.field)}
                  </th>
                );
              })}
              <th className="py-3 w-20" />
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const isSelected = selected.has(p.id);
              return (
                <tr
                  key={p.id}
                  className={`border-b border-gray-100 transition-colors ${
                    isSelected
                      ? 'bg-indigo-50/40 border-l-[3px] border-l-primary'
                      : 'border-l-[3px] border-l-transparent hover:bg-gray-50/60'
                  }`}
                >
                  <td className="py-3.5 pr-2 pl-3.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelect(p.id)}
                      className="w-4 h-4 px-3.5 rounded border-gray-300 accent-primary cursor-pointer"
                    />
                  </td>
                  {/* Наименование */}
                  <td className="py-3.5 pr-4 max-w-[260px]">
                    <div className="flex items-center gap-3">
                      {p.thumbnail ? (
                        <img src={p.thumbnail} alt="" className="w-10 h-10 rounded-lg object-cover bg-gray-100 shrink-0" />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-gray-100 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 truncate text-sm leading-tight">{p.title}</p>
                        <p className="text-[11px] text-gray-400 truncate capitalize mt-0.5">{p.category.replace(/-/g, ' ') || '\u00A0'}</p>
                      </div>
                    </div>
                  </td>
                  {/* Вендор */}
                  <td className="py-3.5 pr-4 font-bold text-sm text-gray-900">{p.brand || '—'}</td>
                  {/* Артикул */}
                  <td className="py-3.5 pr-4 text-sm text-gray-500">{p.sku || '—'}</td>
                  {/* Оценка */}
                  <td className={`py-3.5 pr-4 text-sm ${p.rating < 3 ? 'text-red-500 font-semibold' : 'text-gray-700'}`}>
                    {p.rating.toFixed(1)}/5
                  </td>
                  {/* Цена */}
                  <td className="py-3.5 pr-4 text-right text-sm font-medium text-gray-900 whitespace-nowrap tabular-nums">
                    {formatPrice(p.price)}
                  </td>
                  {/* Actions */}
                  <td className="py-3.5">
                    <div className="flex items-center gap-1.5 justify-end">
                      <button className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-hover transition-colors cursor-pointer">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </button>
                      <button className="w-7 h-7 rounded-full border border-gray-200 text-gray-400 flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {!loading && products.length === 0 && (
              <tr>
                <td colSpan={7} className="py-16 text-center text-gray-400 text-sm">
                  Товары не найдены
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 lg:px-10">
        <Pagination page={page} total={total} pageSize={PAGE_SIZE} onChange={setPage} />
      </div>

      <AddProductModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onAdd={handleAdd}
      />
    </div>
  );
}
