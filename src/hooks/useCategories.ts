import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Category } from '../types/database';

const DEFAULT_CATEGORIES: Omit<Category, 'id' | 'user_id' | 'created_at'>[] = [
  { name: 'Salario', type: 'income', icon: 'briefcase', color: '#10b981' },
  { name: 'Inversiones', type: 'income', icon: 'trending-up', color: '#3b82f6' },
  { name: 'Otros Ingresos', type: 'income', icon: 'plus-circle', color: '#8b5cf6' },
  { name: 'Alimentación', type: 'expense', icon: 'utensils', color: '#ef4444' },
  { name: 'Transporte', type: 'expense', icon: 'car', color: '#f59e0b' },
  { name: 'Vivienda', type: 'expense', icon: 'home', color: '#06b6d4' },
  { name: 'Entretenimiento', type: 'expense', icon: 'film', color: '#ec4899' },
  { name: 'Salud', type: 'expense', icon: 'heart', color: '#14b8a6' },
  { name: 'Educación', type: 'expense', icon: 'book', color: '#6366f1' },
  { name: 'Compras', type: 'expense', icon: 'shopping-bag', color: '#a855f7' },
  { name: 'Servicios', type: 'expense', icon: 'zap', color: '#f97316' },
  { name: 'Otros Gastos', type: 'expense', icon: 'more-horizontal', color: '#64748b' }
];

export const useCategories = (userId: string | undefined) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('user_id', userId)
        .order('name');

      if (error) throw error;

      if (!data || data.length === 0) {
        const categoriesToInsert = DEFAULT_CATEGORIES.map(cat => ({
          ...cat,
          user_id: userId
        }));

        const { data: newCategories, error: insertError } = await supabase
          .from('categories')
          .insert(categoriesToInsert)
          .select();

        if (insertError) throw insertError;
        setCategories(newCategories || []);
      } else {
        setCategories(data);
      }
    } catch (err) {
      console.error('Error loading categories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [userId]);

  const addCategory = async (category: Omit<Category, 'id' | 'user_id' | 'created_at'>) => {
    if (!userId) return { data: null, error: 'Usuario no autenticado' };

    try {
      const { data, error } = await supabase
        .from('categories')
        .insert([{ ...category, user_id: userId }])
        .select()
        .single();

      if (error) throw error;
      await fetchCategories();
      return { data, error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Error al crear categoría' };
    }
  };

  const deleteCategory = async (categoryId: string) => {
    if (!userId) return { error: 'Usuario no autenticado', transactionCount: 0 };

    try {
      const { count, error: countError } = await supabase
        .from('transactions')
        .select('id', { count: 'exact', head: true })
        .eq('category_id', categoryId);

      if (countError) throw countError;

      const transactionCount = count || 0;

      const { error: deleteError } = await supabase
        .from('categories')
        .delete()
        .eq('id', categoryId)
        .eq('user_id', userId);

      if (deleteError) throw deleteError;

      await fetchCategories();
      return { error: null, transactionCount };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Error al eliminar categoría',
        transactionCount: 0
      };
    }
  };

  return {
    categories,
    loading,
    addCategory,
    deleteCategory,
    refetch: fetchCategories
  };
};
