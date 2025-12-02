import { TransactionWithDetails } from '../types/database';

export interface MonthlyComparison {
  month: string;
  income: number;
  expenses: number;
  savings: number;
  difference: number;
  percentageChange: number;
}

export interface CategorySpending {
  categoryName: string;
  amount: number;
  percentage: number;
  color: string;
}

export interface SpendingPattern {
  pattern: string;
  description: string;
  recommendation: string;
}

export const calculateMonthlyComparison = (
  transactions: TransactionWithDetails[],
  months: number = 6
): MonthlyComparison[] => {
  const result: MonthlyComparison[] = [];
  const today = new Date();

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    const monthName = date.toLocaleDateString('es-ES', { month: 'short' });

    const monthTransactions = transactions.filter(t => {
      const tDate = new Date(t.date);
      return tDate.getMonth() + 1 === month && tDate.getFullYear() === year;
    });

    const income = monthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const expenses = monthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const savings = income - expenses;
    const previousMonth = result[result.length - 1];
    const difference = previousMonth ? savings - previousMonth.savings : 0;
    const percentageChange = previousMonth && previousMonth.savings !== 0
      ? ((savings - previousMonth.savings) / Math.abs(previousMonth.savings)) * 100
      : 0;

    result.push({
      month: monthName,
      income,
      expenses,
      savings,
      difference,
      percentageChange
    });
  }

  return result;
};

export const calculateCategorySpending = (
  transactions: TransactionWithDetails[],
  type: 'income' | 'expense' = 'expense'
): CategorySpending[] => {
  const categoryMap = new Map<string, { amount: number; color: string }>();
  const filteredTransactions = transactions.filter(t => t.type === type);
  const total = filteredTransactions.reduce((sum, t) => sum + Number(t.amount), 0);

  filteredTransactions.forEach(t => {
    if (t.category) {
      const current = categoryMap.get(t.category.name) || { amount: 0, color: t.category.color };
      categoryMap.set(t.category.name, {
        amount: current.amount + Number(t.amount),
        color: t.category.color
      });
    }
  });

  return Array.from(categoryMap.entries())
    .map(([name, data]) => ({
      categoryName: name,
      amount: data.amount,
      percentage: total > 0 ? (data.amount / total) * 100 : 0,
      color: data.color
    }))
    .sort((a, b) => b.amount - a.amount);
};

export const identifySpendingPatterns = (
  transactions: TransactionWithDetails[],
  budgets: any[]
): SpendingPattern[] => {
  const patterns: SpendingPattern[] = [];
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  const currentMonthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    return date.getMonth() + 1 === currentMonth && date.getFullYear() === currentYear;
  });

  const currentExpenses = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const lastMonthTransactions = transactions.filter(t => {
    const date = new Date(t.date);
    const lastMonth = currentMonth === 1 ? 12 : currentMonth - 1;
    const lastYear = currentMonth === 1 ? currentYear - 1 : currentYear;
    return date.getMonth() + 1 === lastMonth && date.getFullYear() === lastYear;
  });

  const lastExpenses = lastMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  if (currentExpenses > lastExpenses * 1.2) {
    patterns.push({
      pattern: 'Aumento significativo en gastos',
      description: `Tus gastos este mes son ${((currentExpenses - lastExpenses) / lastExpenses * 100).toFixed(1)}% más altos que el mes pasado.`,
      recommendation: 'Revisa tus categorías de gasto más grandes y considera reducir gastos no esenciales.'
    });
  }

  const categorySpending = calculateCategorySpending(currentMonthTransactions, 'expense');
  if (categorySpending.length > 0 && categorySpending[0].percentage > 40) {
    patterns.push({
      pattern: 'Concentración de gastos',
      description: `El ${categorySpending[0].percentage.toFixed(1)}% de tus gastos están en ${categorySpending[0].categoryName}.`,
      recommendation: 'Diversifica tus gastos para tener un mejor control financiero.'
    });
  }

  const dayOfMonth = new Date().getDate();
  const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
  const expectedSpending = (currentExpenses / dayOfMonth) * daysInMonth;

  budgets.forEach(budget => {
    if (expectedSpending > budget.amount) {
      patterns.push({
        pattern: 'Riesgo de exceder presupuesto',
        description: `Basado en tu ritmo de gasto actual, podrías exceder tu presupuesto mensual.`,
        recommendation: `Reduce el gasto diario a ${((budget.amount - currentExpenses) / (daysInMonth - dayOfMonth)).toFixed(2)} para mantener el presupuesto.`
      });
    }
  });

  return patterns;
};

export const generateSavingsSuggestions = (
  transactions: TransactionWithDetails[],
  income: number
): string[] => {
  const suggestions: string[] = [];
  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

  if (savingsRate < 10) {
    suggestions.push('Tu tasa de ahorro es baja. Intenta ahorrar al menos el 10% de tus ingresos.');
  } else if (savingsRate < 20) {
    suggestions.push('Buen trabajo con el ahorro. Intenta aumentarlo al 20% para metas a largo plazo.');
  } else {
    suggestions.push('¡Excelente! Mantienes una tasa de ahorro saludable.');
  }

  const categorySpending = calculateCategorySpending(transactions, 'expense');
  const topCategory = categorySpending[0];

  if (topCategory && topCategory.percentage > 30) {
    suggestions.push(`Considera reducir gastos en ${topCategory.categoryName}, representa el ${topCategory.percentage.toFixed(0)}% de tus gastos.`);
  }

  const averageTransactionAmount = expenses / transactions.filter(t => t.type === 'expense').length;
  if (averageTransactionAmount > income * 0.1) {
    suggestions.push('Tus transacciones promedio son altas. Planifica compras grandes con anticipación.');
  }

  return suggestions;
};
