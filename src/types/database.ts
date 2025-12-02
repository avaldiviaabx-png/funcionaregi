export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  icon: string;
  color: string;
  user_id: string;
  created_at: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'cash' | 'credit_card' | 'debit_card' | 'bank_account' | 'other';
  balance: number;
  user_id: string;
  created_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  category_id: string | null;
  payment_method_id: string | null;
  type: 'income' | 'expense';
  amount: number;
  date: string;
  description: string;
  created_at: string;
}

export interface Budget {
  id: string;
  user_id: string;
  category_id: string;
  amount: number;
  month: number;
  year: number;
  alert_percentage: number;
  created_at: string;
}

export interface SavingsGoal {
  id: string;
  user_id: string;
  name: string;
  target_amount: number;
  current_amount: number;
  deadline: string | null;
  icon: string;
  color: string;
  completed: boolean;
  created_at: string;
}

export interface Alert {
  id: string;
  user_id: string;
  type: 'budget_exceeded' | 'budget_warning' | 'goal_achieved' | 'info';
  message: string;
  reference_id: string | null;
  is_read: boolean;
  created_at: string;
}

export interface TransactionWithDetails extends Transaction {
  category?: Category;
  payment_method?: PaymentMethod;
}

export interface BudgetWithDetails extends Budget {
  category?: Category;
  spent?: number;
  percentage?: number;
}

export interface UserPreferences {
  id: string;
  user_id: string;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  background_image_url: string | null;
  background_opacity: number;
  avatar_url: string | null;
  display_name: string | null;
  gradient_start: string;
  gradient_middle: string;
  gradient_end: string;
  gradient_direction: string;
  created_at: string;
  updated_at: string;
}
