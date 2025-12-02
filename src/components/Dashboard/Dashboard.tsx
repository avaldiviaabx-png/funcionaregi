import { useState, useMemo } from 'react';
import { Plus, TrendingUp, TrendingDown, Wallet as WalletIcon, PiggyBank, Target } from 'lucide-react';
import { TransactionWithDetails, BudgetWithDetails, SavingsGoal } from '../../types/database';
import { StatCard } from './StatCard';
import { MonthlyTrendChart } from '../Charts/MonthlyTrendChart';
import { CategoryPieChart } from '../Charts/CategoryPieChart';
import { ComparisonBarChart } from '../Charts/ComparisonBarChart';
import { TransactionList } from '../Transactions/TransactionList';
import { TransactionTypeToggle } from '../Transactions/TransactionTypeToggle';
import { BudgetCard } from '../Budgets/BudgetCard';
import { GoalCard } from '../Goals/GoalCard';
import { InsightsPanel } from '../Analysis/InsightsPanel';
import { FilterBar } from '../Filters/FilterBar';
import { TransactionForm } from '../Transactions/TransactionForm';
import { BudgetForm } from '../Budgets/BudgetForm';
import { GoalForm } from '../Goals/GoalForm';
import { calculateMonthlyComparison, calculateCategorySpending } from '../../utils/analysisUtils';
import { getCurrentMonth, getCurrentYear } from '../../utils/dateUtils';

interface DashboardProps {
  activeTab: string;
  transactions: TransactionWithDetails[];
  budgets: BudgetWithDetails[];
  goals: SavingsGoal[];
  categories: any[];
  paymentMethods: any[];
  onAddTransaction: (transaction: any) => Promise<void>;
  onDeleteTransaction: (id: string) => void;
  onAddBudget: (budget: any) => Promise<void>;
  onAddGoal: (goal: any) => Promise<void>;
  onUpdateGoal: (id: string, updates: any) => Promise<void>;
  onAddCategory: (category: any) => Promise<{ data: any; error: string | null }>;
  onDeleteCategory: (categoryId: string) => Promise<{ error: string | null; transactionCount: number }>;
  accentColor?: string;
}

export const Dashboard = ({
  activeTab,
  transactions,
  budgets,
  goals,
  categories,
  paymentMethods,
  onAddTransaction,
  onDeleteTransaction,
  onAddBudget,
  onAddGoal,
  onUpdateGoal,
  onAddCategory,
  onDeleteCategory,
  accentColor = '#10b981'
}: DashboardProps) => {
  const [showTransactionForm, setShowTransactionForm] = useState(false);
  const [showBudgetForm, setShowBudgetForm] = useState(false);
  const [showGoalForm, setShowGoalForm] = useState(false);

  const [filterMonth, setFilterMonth] = useState(getCurrentMonth());
  const [filterYear, setFilterYear] = useState(getCurrentYear());
  const [filterCategory, setFilterCategory] = useState('');
  const [filterPaymentMethod, setFilterPaymentMethod] = useState('');
  const [filterTransactionType, setFilterTransactionType] = useState<'income' | 'expense' | 'all'>('all');
  const [categoryChartType, setCategoryChartType] = useState<'expense' | 'income'>('expense');

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const date = new Date(t.date);
      const matchesMonth = date.getMonth() + 1 === filterMonth;
      const matchesYear = date.getFullYear() === filterYear;
      const matchesCategory = !filterCategory || t.category_id === filterCategory;
      const matchesPayment = !filterPaymentMethod || t.payment_method_id === filterPaymentMethod;
      const matchesType = filterTransactionType === 'all' || t.type === filterTransactionType;

      return matchesMonth && matchesYear && matchesCategory && matchesPayment && matchesType;
    });
  }, [transactions, filterMonth, filterYear, filterCategory, filterPaymentMethod, filterTransactionType]);

  const monthlyData = useMemo(() => {
    return calculateMonthlyComparison(transactions, 6);
  }, [transactions]);

  const categoryExpenseData = useMemo(() => {
    return calculateCategorySpending(filteredTransactions, 'expense');
  }, [filteredTransactions]);

  const categoryIncomeData = useMemo(() => {
    return calculateCategorySpending(filteredTransactions, 'income');
  }, [filteredTransactions]);

  const categoryChartData = categoryChartType === 'expense' ? categoryExpenseData : categoryIncomeData;
  const categoryChartTitle = categoryChartType === 'expense' ? 'Gastos por Categoría' : 'Ingresos por Categoría';

  const currentMonthIncome = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const currentMonthExpenses = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const currentSavings = currentMonthIncome - currentMonthExpenses;

  const totalBalance = paymentMethods.reduce((sum, method) => sum + Number(method.balance), 0);

  const handleAddFunds = async (goalId: string, amount: number) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal) {
      const newAmount = goal.current_amount + amount;
      const completed = newAmount >= goal.target_amount;
      await onUpdateGoal(goalId, {
        current_amount: newAmount,
        completed
      });
    }
  };

  const handleTransactionTypeChange = (type: 'income' | 'expense' | 'all') => {
    setFilterTransactionType(type);
    setFilterCategory('');
  };

  if (activeTab === 'transactions') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Gestión de Transacciones</h2>
          <button
            onClick={() => setShowTransactionForm(true)}
            className="flex items-center gap-2 px-4 py-2 text-white rounded-lg font-medium hover:shadow-lg transition-all"
            style={{ background: `linear-gradient(to right, ${accentColor}, ${accentColor}dd)` }}
          >
            <Plus className="w-5 h-5" />
            Nueva Transacción
          </button>
        </div>

        <TransactionTypeToggle
          value={filterTransactionType}
          onChange={handleTransactionTypeChange}
        />

        <FilterBar
          selectedMonth={filterMonth}
          selectedYear={filterYear}
          selectedCategory={filterCategory}
          selectedPaymentMethod={filterPaymentMethod}
          transactionType={filterTransactionType}
          categories={categories}
          paymentMethods={paymentMethods}
          onMonthChange={setFilterMonth}
          onYearChange={setFilterYear}
          onCategoryChange={setFilterCategory}
          onPaymentMethodChange={setFilterPaymentMethod}
        />

        <TransactionList
          transactions={filteredTransactions}
          onDelete={onDeleteTransaction}
        />

        {showTransactionForm && (
          <TransactionForm
            categories={categories}
            paymentMethods={paymentMethods}
            onSubmit={onAddTransaction}
            onAddCategory={onAddCategory}
            onDeleteCategory={onDeleteCategory}
            onClose={() => setShowTransactionForm(false)}
          />
        )}
      </div>
    );
  }

  if (activeTab === 'budgets') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Presupuestos Mensuales</h2>
          <button
            onClick={() => setShowBudgetForm(true)}
            className="flex items-center gap-2 px-4 py-2 text-white rounded-lg font-medium hover:shadow-lg transition-all"
            style={{ background: `linear-gradient(to right, ${accentColor}, ${accentColor}dd)` }}
          >
            <Plus className="w-5 h-5" />
            Nuevo Presupuesto
          </button>
        </div>

        {budgets.length === 0 ? (
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-12 border border-slate-700/50 text-center">
            <PiggyBank className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 mb-4">No tienes presupuestos configurados</p>
            <button
              onClick={() => setShowBudgetForm(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-white rounded-lg font-medium hover:shadow-lg transition-all"
              style={{ background: `linear-gradient(to right, ${accentColor}, ${accentColor}dd)` }}
            >
              <Plus className="w-5 h-5" />
              Crear Primer Presupuesto
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {budgets.map(budget => (
              <BudgetCard key={budget.id} budget={budget} />
            ))}
          </div>
        )}

        {showBudgetForm && (
          <BudgetForm
            categories={categories}
            onSubmit={onAddBudget}
            onAddCategory={onAddCategory}
            onDeleteCategory={onDeleteCategory}
            onClose={() => setShowBudgetForm(false)}
          />
        )}
      </div>
    );
  }

  if (activeTab === 'goals') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Metas de Ahorro</h2>
          <button
            onClick={() => setShowGoalForm(true)}
            className="flex items-center gap-2 px-4 py-2 text-white rounded-lg font-medium hover:shadow-lg transition-all"
            style={{ background: `linear-gradient(to right, ${accentColor}, ${accentColor}dd)` }}
          >
            <Plus className="w-5 h-5" />
            Nueva Meta
          </button>
        </div>

        {goals.length === 0 ? (
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-12 border border-slate-700/50 text-center">
            <Target className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 mb-4">No tienes metas de ahorro</p>
            <button
              onClick={() => setShowGoalForm(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-white rounded-lg font-medium hover:shadow-lg transition-all"
              style={{ background: `linear-gradient(to right, ${accentColor}, ${accentColor}dd)` }}
            >
              <Plus className="w-5 h-5" />
              Crear Primera Meta
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map(goal => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onAddFunds={handleAddFunds}
              />
            ))}
          </div>
        )}

        {showGoalForm && (
          <GoalForm
            onSubmit={onAddGoal}
            onClose={() => setShowGoalForm(false)}
          />
        )}
      </div>
    );
  }

  if (activeTab === 'analysis') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Análisis Financiero</h2>
        <InsightsPanel
          transactions={filteredTransactions}
          budgets={budgets}
          currentMonthIncome={currentMonthIncome}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Panel de Control</h2>
        <button
          onClick={() => setShowTransactionForm(true)}
          className="flex items-center gap-2 px-4 py-2 text-white rounded-lg font-medium hover:shadow-lg transition-all"
          style={{ background: `linear-gradient(to right, ${accentColor}, ${accentColor}dd)` }}
        >
          <Plus className="w-5 h-5" />
          Nueva Transacción
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Ingresos del Mes"
          amount={currentMonthIncome}
          icon={TrendingUp}
          color="green"
        />
        <StatCard
          title="Gastos del Mes"
          amount={currentMonthExpenses}
          icon={TrendingDown}
          color="red"
        />
        <StatCard
          title="Ahorro del Mes"
          amount={currentSavings}
          icon={PiggyBank}
          color="blue"
        />
        <StatCard
          title="Balance Total"
          amount={totalBalance}
          icon={WalletIcon}
          color="yellow"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonthlyTrendChart data={monthlyData} />
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">{categoryChartTitle}</h3>
            <div className="inline-flex rounded-lg bg-slate-700/50 p-1 gap-1">
              <button
                onClick={() => setCategoryChartType('expense')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  categoryChartType === 'expense'
                    ? 'bg-slate-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Gastos
              </button>
              <button
                onClick={() => setCategoryChartType('income')}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  categoryChartType === 'income'
                    ? 'bg-slate-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Ingresos
              </button>
            </div>
          </div>
          <CategoryPieChart data={categoryChartData} title="" />
        </div>
      </div>

      <ComparisonBarChart
        data={monthlyData.map(m => ({
          month: m.month,
          income: m.income,
          expenses: m.expenses
        }))}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TransactionList
          transactions={filteredTransactions.slice(0, 10)}
          onDelete={onDeleteTransaction}
        />

        {budgets.length > 0 && (
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <h3 className="text-lg font-semibold text-white mb-4">Presupuestos Activos</h3>
            <div className="space-y-3">
              {budgets.slice(0, 3).map(budget => (
                <BudgetCard key={budget.id} budget={budget} />
              ))}
            </div>
          </div>
        )}
      </div>

      {showTransactionForm && (
        <TransactionForm
          categories={categories}
          paymentMethods={paymentMethods}
          onSubmit={onAddTransaction}
          onAddCategory={onAddCategory}
          onDeleteCategory={onDeleteCategory}
          onClose={() => setShowTransactionForm(false)}
        />
      )}
    </div>
  );
};
