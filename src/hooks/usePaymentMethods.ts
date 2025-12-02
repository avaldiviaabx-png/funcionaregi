import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { PaymentMethod } from '../types/database';

const DEFAULT_PAYMENT_METHODS: Omit<PaymentMethod, 'id' | 'user_id' | 'created_at' | 'balance'>[] = [
  { name: 'Efectivo', type: 'cash' },
  { name: 'Tarjeta de Débito', type: 'debit_card' },
  { name: 'Tarjeta de Crédito', type: 'credit_card' },
  { name: 'Cuenta Bancaria', type: 'bank_account' }
];

export const usePaymentMethods = (userId: string | undefined) => {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPaymentMethods = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('payment_methods')
        .select('*')
        .eq('user_id', userId)
        .order('name');

      if (error) throw error;

      if (!data || data.length === 0) {
        const methodsToInsert = DEFAULT_PAYMENT_METHODS.map(method => ({
          ...method,
          balance: 0,
          user_id: userId
        }));

        const { data: newMethods, error: insertError } = await supabase
          .from('payment_methods')
          .insert(methodsToInsert)
          .select();

        if (insertError) throw insertError;
        setPaymentMethods(newMethods || []);
      } else {
        setPaymentMethods(data);
      }
    } catch (err) {
      console.error('Error loading payment methods:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaymentMethods();
  }, [userId]);

  return {
    paymentMethods,
    loading,
    refetch: fetchPaymentMethods
  };
};
