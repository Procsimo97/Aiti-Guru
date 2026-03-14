import { useState, type FormEvent } from 'react';
import type { NewProduct } from '@/types';

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (product: NewProduct) => void;
}

export default function AddProductModal({ open, onClose, onAdd }: Props) {
  const [form, setForm] = useState<NewProduct>({ title: '', price: '', brand: '', sku: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof NewProduct, string>>>({});

  function validate(): boolean {
    const e: typeof errors = {};
    if (!form.title.trim()) e.title = 'Обязательное поле';
    if (!form.price.trim() || isNaN(Number(form.price))) e.price = 'Введите корректную цену';
    if (!form.brand.trim()) e.brand = 'Обязательное поле';
    if (!form.sku.trim()) e.sku = 'Обязательное поле';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onAdd(form);
    setForm({ title: '', price: '', brand: '', sku: '' });
    setErrors({});
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <form
        onSubmit={handleSubmit}
        className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Добавить товар</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {(['title', 'brand', 'sku', 'price'] as const).map((field) => (
          <div key={field} className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {{ title: 'Наименование', brand: 'Вендор', sku: 'Артикул', price: 'Цена, \u20BD' }[field]}
            </label>
            <input
              type={field === 'price' ? 'number' : 'text'}
              step={field === 'price' ? '0.01' : undefined}
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
                errors[field] ? 'border-red-400' : 'border-gray-200 focus:border-primary'
              }`}
            />
            {errors[field] && <p className="text-xs text-red-500 mt-1">{errors[field]}</p>}
          </div>
        ))}

        <div className="flex gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Отмена
          </button>
          <button
            type="submit"
            className="flex-1 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer"
          >
            Добавить
          </button>
        </div>
      </form>
    </div>
  );
}
