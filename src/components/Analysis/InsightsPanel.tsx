import { Brain, TrendingUp, AlertCircle, Lightbulb } from 'lucide-react';
import { TransactionWithDetails } from '../../types/database';
import { identifySpendingPatterns, generateSavingsSuggestions } from '../../utils/analysisUtils';
import { formatCurrency } from '../../utils/dateUtils';

interface InsightsPanelProps {
  transactions: TransactionWithDetails[];
  budgets: any[];
  currentMonthIncome: number;
}

export const InsightsPanel = ({ transactions, budgets, currentMonthIncome }: InsightsPanelProps) => {
  const patterns = identifySpendingPatterns(transactions, budgets);
  const suggestions = generateSavingsSuggestions(transactions, currentMonthIncome);

  const topExpenses = transactions
    .filter(t => t.type === 'expense')
    .sort((a, b) => Number(b.amount) - Number(a.amount))
    .slice(0, 5);

  const currentMonthExpenses = transactions
    .filter(t => {
      const date = new Date(t.date);
      const now = new Date();
      return t.type === 'expense' &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();
    })
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const savings = currentMonthIncome - currentMonthExpenses;
  const savingsRate = currentMonthIncome > 0 ? (savings / currentMonthIncome) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <Brain className="w-5 h-5 text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold text-white">Análisis Inteligente</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-slate-700/30 rounded-lg p-4">
            <p className="text-sm text-slate-400 mb-1">Tasa de Ahorro</p>
            <p className={`text-2xl font-bold ${
              savingsRate >= 20 ? 'text-emerald-400' :
              savingsRate >= 10 ? 'text-amber-400' : 'text-red-400'
            }`}>
              {savingsRate.toFixed(1)}%
            </p>
          </div>

          <div className="bg-slate-700/30 rounded-lg p-4">
            <p className="text-sm text-slate-400 mb-1">Ahorro Mensual</p>
            <p className={`text-2xl font-bold ${savings >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {formatCurrency(savings)}
            </p>
          </div>

          <div className="bg-slate-700/30 rounded-lg p-4">
            <p className="text-sm text-slate-400 mb-1">Transacciones</p>
            <p className="text-2xl font-bold text-white">
              {transactions.length}
            </p>
          </div>
        </div>

        {patterns.length > 0 && (
          <div className="mb-6">
            <h4 className="text-white font-medium mb-3 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              Patrones Detectados
            </h4>
            <div className="space-y-3"> 
              {patterns.map((pattern, index) => (
                <div key={index} className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
                  <h5 className="text-amber-400 font-medium mb-1">{pattern.pattern}</h5>
                  <p className="text-sm text-slate-300 mb-2">{pattern.description}</p>
                  <p className="text-sm text-slate-400 italic">{pattern.recommendation}</p>
                </div>
              ))}
            </div>
          </div>
        )}
  
        {suggestions.length > 0 && (
          <div>
            <h4 className="text-white font-medium mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-emerald-400" />
              Sugerencias de Ahorro
            </h4>
            <div className="space-y-2">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="flex items-start gap-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3">
                  <TrendingUp className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-slate-300">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {topExpenses.length > 0 && (
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
          <h3 className="text-lg font-semibold text-white mb-4">Top 5 Gas tos Más Altos</h3>
          <div className="space-y-3">
            {topExpenses.map((transaction, index) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-red-500/10 rounded-full text-red-400 font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-white font-medium">{transaction.category?.name || 'Sin categoría'}</p>
                    <p className="text-sm text-slate-400">{transaction.description || 'Sin descripción'}</p>
                  </div>
                </div>
                <span className="text-lg font-semibold text-red-400">
                  {formatCurrency(transaction.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
