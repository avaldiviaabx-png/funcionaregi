import { LucideIcon } from 'lucide-react';
import { formatCurrency } from '../../utils/dateUtils';

interface StatCardProps {
  title: string;
  amount: number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color: 'green' | 'red' | 'blue' | 'yellow';
}

const colorClasses = {
  green: {
    bg: 'from-emerald-500 to-teal-500',
    icon: 'text-emerald-400',
    light: 'bg-emerald-500/10'
  },
  red: {
    bg: 'from-red-500 to-rose-500',
    icon: 'text-red-400',
    light: 'bg-red-500/10'
  },
  blue: {
    bg: 'from-blue-500 to-cyan-500',
    icon: 'text-blue-400',
    light: 'bg-blue-500/10'
  },
  yellow: {
    bg: 'from-amber-500 to-orange-500',
    icon: 'text-amber-400',
    light: 'bg-amber-500/10'
  }
};

export const StatCard = ({ title, amount, icon: Icon, trend, color }: StatCardProps) => {
  const colors = colorClasses[color];

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-slate-600/50 transition-all hover:shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-white">{formatCurrency(amount)}</h3>
        </div>
        <div className={`p-3 rounded-xl ${colors.light}`}>
          <Icon className={`w-6 h-6 ${colors.icon}`} />
        </div>
      </div>

      {trend && (
        <div className="flex items-center gap-1">
          <span
            className={`text-sm font-medium ${
              trend.isPositive ? 'text-emerald-400' : 'text-red-400'
            }`}
          >
            {trend.isPositive ? '+' : ''}{trend.value.toFixed(1)}%
          </span>
          <span className="text-slate-500 text-sm">vs mes anterior</span>
        </div>
      )}
    </div>
  );
};
