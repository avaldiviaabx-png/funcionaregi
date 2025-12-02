import { Trash2, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { TransactionWithDetails } from '../../types/database';
import { formatCurrency, formatDate } from '../../utils/dateUtils';

interface TransactionListProps {
  transactions: TransactionWithDetails[];
  onDelete: (id: string) => void;
}

export const TransactionList = ({ transactions, onDelete }: TransactionListProps) => {
  if (transactions.length === 0) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 text-center">
        <p className="text-slate-400">No hay transacciones registradas</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
      <h3 className="text-lg font-semibold text-white mb-4">Transacciones Recientes</h3>
      <div className="space-y-2">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors group"
          >
            <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
              <div
                className={`p-2 rounded-lg shrink-0 ${
                  transaction.type === 'income'
                    ? 'bg-emerald-500/10'
                    : 'bg-red-500/10'
                }`}
              >
                {transaction.type === 'income' ? (
                  <ArrowUpCircle className="w-5 h-5 text-emerald-400" />
                ) : (
                  <ArrowDownCircle className="w-5 h-5 text-red-400" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="text-white font-medium truncate">
                    {transaction.category?.name || 'Sin categoría'}
                  </h4>
                  <span
                    className={`text-base sm:text-lg font-semibold whitespace-nowrap ${
                      transaction.type === 'income' ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </span>
                </div>

                {transaction.description && (
                  <p className="text-slate-400 text-sm truncate mb-1">
                    {transaction.description}
                  </p>
                )}

                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
                  <span>{formatDate(transaction.date)}</span>
                  <span>•</span>
                  <span className="truncate">{transaction.payment_method?.name || 'Sin método'}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onDelete(transaction.id)}
              className="self-end sm:self-auto p-2 hover:bg-red-500/10 rounded-lg transition-colors sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
