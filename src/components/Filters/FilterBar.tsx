import { Filter } from 'lucide-react';
import { Category, PaymentMethod } from '../../types/database';
import { getMonthName } from '../../utils/dateUtils';

interface FilterBarProps {
  selectedMonth: number;
  selectedYear: number;
  selectedCategory: string;
  selectedPaymentMethod: string;
  transactionType: 'income' | 'expense' | 'all';
  categories: Category[];
  paymentMethods: PaymentMethod[];
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
  onCategoryChange: (categoryId: string) => void;
  onPaymentMethodChange: (paymentMethodId: string) => void;
}

export const FilterBar = ({
  selectedMonth,
  selectedYear,
  selectedCategory,
  selectedPaymentMethod,
  transactionType,
  categories,
  paymentMethods,
  onMonthChange,
  onYearChange,
  onCategoryChange,
  onPaymentMethodChange
}: FilterBarProps) => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  const filteredCategories = transactionType === 'all'
    ? categories
    : categories.filter(cat => cat.type === transactionType);

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
      <div className="flex items-center gap-3 mb-4">
        <Filter className="w-5 h-5 text-slate-400" />
        <h3 className="text-white font-medium">Filtros</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">Mes</label>
          <select
            value={selectedMonth}
            onChange={(e) => onMonthChange(parseInt(e.target.value))}
            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
              <option key={month} value={month}>
                {getMonthName(month)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">Año</label>
          <select
            value={selectedYear}
            onChange={(e) => onYearChange(parseInt(e.target.value))}
            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {years.map(year => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">Categoría</label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Todas las categorías</option>
            {filteredCategories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">Método de Pago</label>
          <select
            value={selectedPaymentMethod}
            onChange={(e) => onPaymentMethodChange(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Todos los métodos</option>
            {paymentMethods.map(method => (
              <option key={method.id} value={method.id}>
                {method.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
