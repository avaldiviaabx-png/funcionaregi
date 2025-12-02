import { ArrowUpCircle, ArrowDownCircle, Wallet } from 'lucide-react';

interface TransactionTypeToggleProps {
  value: 'income' | 'expense' | 'all';
  onChange: (type: 'income' | 'expense' | 'all') => void;
}

export const TransactionTypeToggle = ({ value, onChange }: TransactionTypeToggleProps) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
      <div className="inline-flex rounded-lg bg-slate-700/50 p-1 gap-1 w-full sm:w-auto">
        <button
          onClick={() => onChange('expense')}
          className={`flex-1 sm:flex-none px-2 sm:px-4 py-2 sm:py-3 rounded-md font-medium transition-all flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base ${
            value === 'expense'
              ? 'bg-red-500/20 text-red-400 shadow-lg shadow-red-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <ArrowDownCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Gastos</span>
        </button>
        <button
          onClick={() => onChange('income')}
          className={`flex-1 sm:flex-none px-2 sm:px-4 py-2 sm:py-3 rounded-md font-medium transition-all flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base ${
            value === 'income'
              ? 'bg-emerald-500/20 text-emerald-400 shadow-lg shadow-emerald-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <ArrowUpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Ingresos</span>
        </button>
        <button
          onClick={() => onChange('all')}
          className={`flex-1 sm:flex-none px-2 sm:px-4 py-2 sm:py-3 rounded-md font-medium transition-all flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-base ${
            value === 'all'
              ? 'bg-blue-500/20 text-blue-400 shadow-lg shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>Todos</span>
        </button>
      </div>
    </div>
  );
};
