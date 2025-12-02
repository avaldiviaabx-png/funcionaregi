import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Category } from '../../types/database';
import { getCurrentMonth, getCurrentYear } from '../../utils/dateUtils';
import { CategorySelector } from '../Categories/CategorySelector';

interface BudgetFormProps {
  categories: Category[];
  onSubmit: (budget: {
    category_id: string;
    amount: number;
    month: number;
    year: number;
    alert_percentage: number;
  }) => Promise<void>;
  onAddCategory: (category: Omit<Category, 'id' | 'user_id' | 'created_at'>) => Promise<{ data: any; error: string | null }>;
  onDeleteCategory: (categoryId: string) => Promise<{ error: string | null; transactionCount: number }>;
  onClose: () => void;
}

export const BudgetForm = ({ categories, onSubmit, onAddCategory, onDeleteCategory, onClose }: BudgetFormProps) => {
  const [categoryId, setCategoryId] = useState('');
  const [amount, setAmount] = useState('');
  const [month, setMonth] = useState(getCurrentMonth());
  const [year, setYear] = useState(getCurrentYear());
  const [alertPercentage, setAlertPercentage] = useState(80);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const expenseCategories = categories.filter(cat => cat.type === 'expense');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!categoryId || !amount) {
      setError('Por favor completa todos los campos');
      return;
    }

    if (parseFloat(amount) <= 0) {
      setError('El monto debe ser mayor a 0');
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        category_id: categoryId,
        amount: parseFloat(amount),
        month,
        year,
        alert_percentage: alertPercentage
      });
      onClose();
    } catch (err) {
      setError('Error al guardar el presupuesto');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-md border border-slate-700 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Nuevo Presupuesto</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Categoría *
            </label>
            <CategorySelector
              categories={expenseCategories}
              value={categoryId}
              onChange={setCategoryId}
              onAddCategory={onAddCategory}
              onDeleteCategory={onDeleteCategory}
              required
              placeholder="Selecciona una categoría"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Límite Mensual *
            </label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="0.00"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Mes
              </label>
              <select
                value={month}
                onChange={(e) => setMonth(parseInt(e.target.value))}
                className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {Array.from({ length: 12 }, (_, i) => i + 1).map(m => (
                  <option key={m} value={m}>
                    {new Date(2000, m - 1).toLocaleDateString('es-ES', { month: 'long' })}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Año
              </label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(parseInt(e.target.value))}
                className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Alerta al {alertPercentage}%
            </label>
            <input
              type="range"
              min="50"
              max="100"
              value={alertPercentage}
              onChange={(e) => setAlertPercentage(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-lg font-medium hover:shadow-lg disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            {loading ? 'Guardando...' : 'Crear Presupuesto'}
          </button>
        </form>
      </div>
    </div>
  );
};
