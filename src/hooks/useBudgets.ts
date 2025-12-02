import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Budget, BudgetWithDetails } from '../types/database';
import { getCurrentMonth, getCurrentYear } from '../utils/dateUtils';

export const useBudgets = (userId: string | undefined, month?: number, year?: number) => {
  const [budgets, setBudgets] = useState<BudgetWithDetails[]>([]);
  const [loading, setLoading] = useState(true);

  const currentMonth = month || getCurrentMonth();
  const currentYear = year || getCurrentYear();

  const fetchBudgets = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const { data: budgetData, error: budgetError } = await supabase
        .from('budgets')
        .select('*, category:categories(*)')
        .eq('user_id', userId)
        .eq('month', currentMonth)
        .eq('year', currentYear);

      if (budgetError) throw budgetError;

      const { data: transactionData, error: transactionError } = await supabase
        .from('transactions')
        .select('category_id, amount')
        .eq('user_id', userId)
        .eq('type', 'expense')
        .gte('date', `${currentYear}-${String(currentMonth).padStart(2, '0')}-01`)
        .lte('date', `${currentYear}-${String(currentMonth).padStart(2, '0')}-31`);

      if (transactionError) throw transactionError;

      const spentByCategory = (transactionData || []).reduce((acc, transaction) => {
        const catId = transaction.category_id;
        if (catId) {
          acc[catId] = (acc[catId] || 0) + Number(transaction.amount);
        }
        return acc;
      }, {} as Record<string, number>);

      const budgetsWithSpent = (budgetData || []).map(budget => ({
        ...budget,
        spent: spentByCategory[budget.category_id] || 0,
        percentage: ((spentByCategory[budget.category_id] || 0) / Number(budget.amount)) * 100
      }));

      setBudgets(budgetsWithSpent);
    } catch (err) {
      console.error('Error loading budgets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, [userId, currentMonth, currentYear]);

  const addBudget = async (budget: Omit<Budget, 'id' | 'user_id' | 'created_at'>) => {
    if (!userId) return { error: 'Usuario no autenticado' };

    try {
      const { data, error } = await supabase
        .from('budgets')
        .insert([{ ...budget, user_id: userId }])
        .select()
        .single();

      if (error) throw error;
      await fetchBudgets();
      return { data, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Error al crear presupuesto' };
    }
  };

  const updateBudget = async (id: string, updates: Partial<Budget>) => {
    try {
      const { data, error } = await supabase
        .from('budgets')
        .update(updates)
        .eq('id', id)
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;
      await fetchBudgets();
      return { data, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Error al actualizar presupuesto' };
    }
  };

  const deleteBudget = async (id: string) => {
    try {
      const { error } = await supabase
        .from('budgets')
        .delete()
        .eq('id', id)
        .eq('user_id', userId);

      if (error) throw error;
      await fetchBudgets();
      return { error: null };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Error al eliminar presupuesto' };
    }
  };

  return {
    budgets,
    loading,
    addBudget,
    updateBudget,
    deleteBudget,
    refetch: fetchBudgets
  };
};
