import { useState } from 'react';
import { Trash2, X, Check } from 'lucide-react';
import { Category } from '../../types/database';

interface CategorySelectorProps {
  categories: Category[];
  value: string;
  onChange: (categoryId: string) => void;
  onAddCategory: (category: Omit<Category, 'id' | 'user_id' | 'created_at'>) => Promise<{ data: any; error: string | null }>;
  onDeleteCategory: (categoryId: string) => Promise<{ error: string | null; transactionCount: number }>;
  required?: boolean;
  placeholder?: string;
}

const CATEGORY_COLORS = [
  '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#6366f1',
  '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#64748b'
];

const CATEGORY_ICONS = [
  'circle', 'briefcase', 'trending-up', 'plus-circle', 'utensils',
  'car', 'home', 'film', 'heart', 'book', 'shopping-bag',
  'zap', 'more-horizontal', 'target', 'gift'
];

export const CategorySelector = ({
  categories,
  value,
  onChange,
  onAddCategory,
  onDeleteCategory,
  required = false,
  placeholder = 'Selecciona una categoría'
}: CategorySelectorProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryType, setNewCategoryType] = useState<'income' | 'expense'>('expense');
  const [newCategoryIcon, setNewCategoryIcon] = useState('circle');
  const [newCategoryColor, setNewCategoryColor] = useState('#3b82f6');
  const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [transactionCount, setTransactionCount] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAddClick = () => {
    setIsAdding(true);
    setError(null);
  };

  const handleCancelAdd = () => {
    setIsAdding(false);
    setNewCategoryName('');
    setNewCategoryType('expense');
    setNewCategoryIcon('circle');
    setNewCategoryColor('#3b82f6');
    setError(null);
  };

  const handleConfirmAdd = async () => {
    if (!newCategoryName.trim()) {
      setError('El nombre de la categoría es obligatorio');
      return;
    }

    const duplicate = categories.find(
      cat => cat.name.toLowerCase() === newCategoryName.trim().toLowerCase()
    );

    if (duplicate) {
      setError('Ya existe una categoría con ese nombre');
      return;
    }

    setLoading(true);
    const result = await onAddCategory({
      name: newCategoryName.trim(),
      type: newCategoryType,
      icon: newCategoryIcon,
      color: newCategoryColor
    });

    setLoading(false);

    if (result.error) {
      setError(result.error);
    } else {
      handleCancelAdd();
      if (result.data) {
        onChange(result.data.id);
      }
    }
  };

  const handleDeleteClick = async (categoryId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletingCategoryId(categoryId);
    setError(null);

    const result = await onDeleteCategory(categoryId);

    if (result.error) {
      setError(result.error);
      setDeletingCategoryId(null);
    } else {
      setTransactionCount(result.transactionCount);
      if (result.transactionCount > 0) {
        setShowConfirmDelete(true);
      } else {
        setDeletingCategoryId(null);
        if (value === categoryId) {
          onChange('');
        }
      }
    }
  };

  const handleConfirmDelete = () => {
    setShowConfirmDelete(false);
    setDeletingCategoryId(null);
    if (value === deletingCategoryId) {
      onChange('');
    }
  };

  const handleCancelDelete = () => {
    setShowConfirmDelete(false);
    setDeletingCategoryId(null);
    setTransactionCount(0);
  };

  return (
    <>
      <div className="relative">
        <select
          value={isAdding ? '__ADD_NEW__' : value}
          onChange={(e) => {
            if (e.target.value === '__ADD_NEW__') {
              handleAddClick();
            } else {
              onChange(e.target.value);
            }
          }}
          required={required}
          className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none"
        >
          <option value="">{placeholder}</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
          <option value="__ADD_NEW__">+ Agregar otra categoría</option>
        </select>

        {!isAdding && categories.map(cat => (
          value === cat.id && (
            <button
              key={cat.id}
              type="button"
              onClick={(e) => handleDeleteClick(cat.id, e)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 hover:bg-red-500/20 rounded transition-colors group"
              title="Eliminar categoría"
            >
              <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-red-400" />
            </button>
          )
        ))}
      </div>

      {isAdding && (
        <div className="mt-3 p-4 bg-slate-700/30 border border-slate-600 rounded-lg space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-slate-300">Nueva Categoría</h4>
            <button
              type="button"
              onClick={handleCancelAdd}
              className="p-1 hover:bg-slate-600 rounded transition-colors"
            >
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">
              Nombre *
            </label>
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Ej: Restaurantes"
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Tipo
              </label>
              <select
                value={newCategoryType}
                onChange={(e) => setNewCategoryType(e.target.value as 'income' | 'expense')}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="expense">Gasto</option>
                <option value="income">Ingreso</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Icono
              </label>
              <select
                value={newCategoryIcon}
                onChange={(e) => setNewCategoryIcon(e.target.value)}
                className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {CATEGORY_ICONS.map(icon => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">
              Color
            </label>
            <div className="flex gap-2 flex-wrap">
              {CATEGORY_COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setNewCategoryColor(color)}
                  className={`w-8 h-8 rounded-full transition-transform ${
                    newCategoryColor === color ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-700 scale-110' : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {error && (
            <div className="p-2 bg-red-500/10 border border-red-500/50 rounded text-red-400 text-xs">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleConfirmAdd}
            disabled={loading}
            className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded text-sm font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" />
            {loading ? 'Guardando...' : 'Agregar Categoría'}
          </button>
        </div>
      )}

      {showConfirmDelete && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-md border border-slate-700 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-red-500/10 rounded-full">
                <Trash2 className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Confirmar Eliminación</h3>
                <p className="text-sm text-slate-400">Esta acción no se puede deshacer</p>
              </div>
            </div>

            <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/50 rounded-lg">
              <p className="text-amber-200 text-sm">
                Esta categoría tiene <strong>{transactionCount}</strong> {transactionCount === 1 ? 'transacción asociada' : 'transacciones asociadas'}.
              </p>
              <p className="text-amber-200/80 text-xs mt-2">
                Las transacciones no se eliminarán, pero ya no tendrán una categoría asignada.
              </p>
            </div>

            <p className="text-slate-300 text-sm mb-6">
              ¿Estás seguro que deseas eliminar esta categoría?
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleCancelDelete}
                className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
