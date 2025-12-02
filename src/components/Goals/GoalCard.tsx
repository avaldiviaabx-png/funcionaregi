import { Target, TrendingUp } from 'lucide-react';
import { SavingsGoal } from '../../types/database';
import { formatCurrency, formatDate } from '../../utils/dateUtils';
import * as Icons from 'lucide-react';

interface GoalCardProps {
  goal: SavingsGoal;
  onAddFunds: (id: string, amount: number) => void;
}

export const GoalCard = ({ goal, onAddFunds }: GoalCardProps) => {
  const percentage = (goal.current_amount / goal.target_amount) * 100;
  const remaining = goal.target_amount - goal.current_amount;

  const IconComponent = (Icons as any)[goal.icon] || Target;

  return (
    <div
      className="bg-slate-700/30 rounded-xl p-6 border border-slate-600/50 hover:border-slate-500/50 transition-all"
      style={{ borderLeft: `4px solid ${goal.color}` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="p-3 rounded-xl"
            style={{ backgroundColor: `${goal.color}20` }}
          >
            <IconComponent className="w-6 h-6" style={{ color: goal.color }} />
          </div>
          <div>
            <h4 className="text-white font-semibold">{goal.name}</h4>
            {goal.deadline && (
              <p className="text-sm text-slate-400 mt-1">
                Meta: {formatDate(goal.deadline)}
              </p>
            )}
          </div>
        </div>
        {goal.completed && (
          <div className="px-3 py-1 bg-emerald-500/10 rounded-full">
            <span className="text-xs font-medium text-emerald-400">Completada</span>
          </div>
        )}
      </div>

      <div className="mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-400">Progreso</span>
          <span className="text-sm font-medium text-white">
            {percentage.toFixed(1)}%
          </span>
        </div>
        <div className="h-3 bg-slate-600 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300"
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-slate-400">Actual</p>
          <p className="text-lg font-semibold text-white">
            {formatCurrency(goal.current_amount)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400">Objetivo</p>
          <p className="text-lg font-semibold text-white">
            {formatCurrency(goal.target_amount)}
          </p>
        </div>
      </div>

      {!goal.completed && (
        <button
          onClick={() => {
            const amount = prompt('¿Cuánto deseas agregar a esta meta?');
            if (amount && parseFloat(amount) > 0) {
              onAddFunds(goal.id, parseFloat(amount));
            }
          }}
          className="w-full py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
        >
          <TrendingUp className="w-4 h-4" />
          Agregar Fondos ({formatCurrency(remaining)} restante)
        </button>
      )}
    </div>
  );
};
