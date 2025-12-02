import { AlertTriangle } from 'lucide-react';
import { BudgetWithDetails } from '../../types/database';
import { formatCurrency } from '../../utils/dateUtils';

interface BudgetCardProps {
  budget: BudgetWithDetails;
}

export const BudgetCard = ({ budget }: BudgetCardProps) => {
  const percentage = budget.percentage || 0;
  const isWarning = percentage >= (budget.alert_percentage || 80);
  const isExceeded = percentage >= 100;

  const getProgressColor = () => {
    if (isExceeded) return 'bg-red-500';
    if (isWarning) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const getStatusColor = () => {
    if (isExceeded) return 'text-red-400';
    if (isWarning) return 'text-amber-400';
    return 'text-emerald-400';
  };

  return (
    <div className="bg-slate-700/30 rounded-xl p-4 border border-slate-600/50">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="text-white font-medium">{budget.category?.name}</h4>
          <p className="text-sm text-slate-400 mt-1">
            {formatCurrency(budget.spent || 0)} de {formatCurrency(budget.amount)}
          </p>
        </div>
        {(isWarning || isExceeded) && (
          <div className="p-2 bg-amber-500/10 rounded-lg">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
        )}
      </div>

      <div className="mb-2">
        <div className="h-2 bg-slate-600 rounded-full overflow-hidden">
          <div
            className={`h-full ${getProgressColor()} transition-all duration-300`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className={`text-sm font-medium ${getStatusColor()}`}>
          {percentage.toFixed(1)}% usado
        </span>
        <span className="text-sm text-slate-400">
          {formatCurrency(Math.max(0, budget.amount - (budget.spent || 0)))} restante
        </span>
      </div>
    </div>
  );
};
