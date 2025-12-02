import { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { useTransactions } from './hooks/useTransactions';
import { useCategories } from './hooks/useCategories';
import { usePaymentMethods } from './hooks/usePaymentMethods';
import { useBudgets } from './hooks/useBudgets';
import { useSavingsGoals } from './hooks/useSavingsGoals';
import { useUserProfile } from './hooks/useUserProfile';
import { Auth } from './components/Auth';
import { Navbar } from './components/Navigation/Navbar';
import { TabNav } from './components/Navigation/TabNav';
import { Dashboard } from './components/Dashboard/Dashboard';

function App() {
  const { user, loading: authLoading, signIn, signUp, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const { preferences } = useUserProfile(user?.id);

  const { transactions, addTransaction, deleteTransaction } = useTransactions(user?.id);
  const { categories, addCategory, deleteCategory } = useCategories(user?.id);
  const { paymentMethods } = usePaymentMethods(user?.id);
  const { budgets, addBudget } = useBudgets(user?.id);
  const { goals, addGoal, updateGoal } = useSavingsGoals(user?.id);

  const handleSignOut = async () => {
    await signOut();
  };

  const handleAddTransaction = async (transaction: any) => {
    await addTransaction(transaction);
  };

  const handleDeleteTransaction = async (id: string) => {
    await deleteTransaction(id);
  };

  const handleAddBudget = async (budget: any) => {
    await addBudget(budget);
  };

  const handleAddGoal = async (goal: any) => {
    await addGoal(goal);
  };

  const handleUpdateGoal = async (id: string, updates: any) => {
    await updateGoal(id, updates);
  };

  const handleAddCategory = async (category: any) => {
    return await addCategory(category);
  };

  const handleDeleteCategory = async (categoryId: string) => {
    return await deleteCategory(categoryId);
  };

  const primaryColor = preferences?.primary_color || '#10b981';
  const accentColor = preferences?.accent_color || '#10b981';
  const gradientStart = preferences?.gradient_start || '#0f172a';
  const gradientMiddle = preferences?.gradient_middle || '#1e293b';
  const gradientEnd = preferences?.gradient_end || '#0f172a';
  const gradientDirection = preferences?.gradient_direction || 'to bottom right';

  const gradientStyle = {
    background: `linear-gradient(to bottom right, ${primaryColor}15, ${primaryColor}05)`
  };

  const bgStyle = {
    background: `linear-gradient(${gradientDirection}, ${gradientStart}, ${gradientMiddle}, ${gradientEnd})`,
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={bgStyle}>
        <div className="text-center">
          <div
            className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin mx-auto mb-4"
            style={{ borderColor: `${accentColor} transparent transparent transparent` }}
          ></div>
          <p className="text-slate-400">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Auth onSignIn={signIn} onSignUp={signUp} />;
  }

  return (
    <div className="min-h-screen" style={bgStyle}>
      <div className="min-h-screen" style={gradientStyle}>
        <Navbar
          userId={user.id}
          userEmail={user.email || ''}
          onSignOut={handleSignOut}
        />
        <TabNav activeTab={activeTab} onTabChange={setActiveTab} accentColor={accentColor} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Dashboard
            activeTab={activeTab}
            transactions={transactions}
            budgets={budgets}
            goals={goals}
            categories={categories}
            paymentMethods={paymentMethods}
            onAddTransaction={handleAddTransaction}
            onDeleteTransaction={handleDeleteTransaction}
            onAddBudget={handleAddBudget}
            onAddGoal={handleAddGoal}
            onUpdateGoal={handleUpdateGoal}
            onAddCategory={handleAddCategory}
            onDeleteCategory={handleDeleteCategory}
            accentColor={accentColor}
          />
        </main>
      </div>
    </div>
  );
}

export default App;
