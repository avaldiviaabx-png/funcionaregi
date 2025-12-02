/*
  # Sistema de Gestión Financiera Personal
  
  ## Descripción
  Este schema crea toda la estructura necesaria para una aplicación completa de gestión financiera personal
  con soporte para transacciones, presupuestos, metas de ahorro y análisis inteligente.
  
  ## 1. Nuevas Tablas
  
  ### `categories` - Categorías de transacciones
    - `id` (uuid, PK) - Identificador único
    - `name` (text) - Nombre de la categoría
    - `type` (text) - Tipo: 'income' o 'expense'
    - `icon` (text) - Icono de Lucide React
    - `color` (text) - Color en formato hex
    - `user_id` (uuid, FK) - Usuario propietario
    - `created_at` (timestamptz) - Fecha de creación
  
  ### `payment_methods` - Métodos de pago/cuentas
    - `id` (uuid, PK) - Identificador único
    - `name` (text) - Nombre del método (Efectivo, Tarjeta, etc.)
    - `type` (text) - Tipo: 'cash', 'credit_card', 'debit_card', 'bank_account'
    - `balance` (decimal) - Balance actual
    - `user_id` (uuid, FK) - Usuario propietario
    - `created_at` (timestamptz) - Fecha de creación
  
  ### `transactions` - Transacciones financieras
    - `id` (uuid, PK) - Identificador único
    - `user_id` (uuid, FK) - Usuario propietario
    - `category_id` (uuid, FK) - Categoría de la transacción
    - `payment_method_id` (uuid, FK) - Método de pago usado
    - `type` (text) - Tipo: 'income' o 'expense'
    - `amount` (decimal) - Monto de la transacción
    - `date` (date) - Fecha de la transacción
    - `description` (text) - Descripción/notas
    - `created_at` (timestamptz) - Fecha de registro
  
  ### `budgets` - Presupuestos mensuales
    - `id` (uuid, PK) - Identificador único
    - `user_id` (uuid, FK) - Usuario propietario
    - `category_id` (uuid, FK) - Categoría del presupuesto
    - `amount` (decimal) - Límite del presupuesto
    - `month` (integer) - Mes (1-12)
    - `year` (integer) - Año
    - `alert_percentage` (integer) - Porcentaje para alertar (default: 80)
    - `created_at` (timestamptz) - Fecha de creación
  
  ### `savings_goals` - Metas de ahorro
    - `id` (uuid, PK) - Identificador único
    - `user_id` (uuid, FK) - Usuario propietario
    - `name` (text) - Nombre de la meta
    - `target_amount` (decimal) - Monto objetivo
    - `current_amount` (decimal) - Monto actual ahorrado
    - `deadline` (date) - Fecha límite
    - `icon` (text) - Icono de la meta
    - `color` (text) - Color en formato hex
    - `completed` (boolean) - Si se completó la meta
    - `created_at` (timestamptz) - Fecha de creación
  
  ### `alerts` - Sistema de alertas
    - `id` (uuid, PK) - Identificador único
    - `user_id` (uuid, FK) - Usuario propietario
    - `type` (text) - Tipo: 'budget_exceeded', 'budget_warning', 'goal_achieved'
    - `message` (text) - Mensaje de la alerta
    - `reference_id` (uuid) - ID del presupuesto o meta relacionada
    - `is_read` (boolean) - Si fue leída
    - `created_at` (timestamptz) - Fecha de creación
  
  ## 2. Seguridad
  
  Todas las tablas tienen RLS habilitado con políticas restrictivas que solo permiten:
  - A usuarios autenticados acceder a sus propios datos
  - Cada operación (SELECT, INSERT, UPDATE, DELETE) tiene su política específica
  - Se verifica que auth.uid() coincida con user_id en todas las políticas
  
  ## 3. Índices
  
  Se crean índices para optimizar consultas frecuentes:
  - Búsquedas por usuario y fecha en transacciones
  - Búsquedas por usuario y categoría
  - Búsquedas por período en presupuestos
  
  ## 4. Valores por Defecto
  
  - Balances de cuentas: 0.00
  - Porcentaje de alerta: 80%
  - Timestamps: now()
  - UUIDs: gen_random_uuid()
*/

-- Crear tabla de categorías
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('income', 'expense')),
  icon text DEFAULT 'circle',
  color text DEFAULT '#3b82f6',
  user_id uuid NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own categories"
  ON categories FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own categories"
  ON categories FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own categories"
  ON categories FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own categories"
  ON categories FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Crear tabla de métodos de pago
CREATE TABLE IF NOT EXISTS payment_methods (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('cash', 'credit_card', 'debit_card', 'bank_account', 'other')),
  balance decimal(12, 2) DEFAULT 0.00,
  user_id uuid NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE payment_methods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own payment methods"
  ON payment_methods FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own payment methods"
  ON payment_methods FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own payment methods"
  ON payment_methods FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own payment methods"
  ON payment_methods FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Crear tabla de transacciones
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  payment_method_id uuid REFERENCES payment_methods(id) ON DELETE SET NULL,
  type text NOT NULL CHECK (type IN ('income', 'expense')),
  amount decimal(12, 2) NOT NULL CHECK (amount > 0),
  date date NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own transactions"
  ON transactions FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own transactions"
  ON transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own transactions"
  ON transactions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own transactions"
  ON transactions FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Crear tabla de presupuestos
CREATE TABLE IF NOT EXISTS budgets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  amount decimal(12, 2) NOT NULL CHECK (amount > 0),
  month integer NOT NULL CHECK (month BETWEEN 1 AND 12),
  year integer NOT NULL CHECK (year >= 2000),
  alert_percentage integer DEFAULT 80 CHECK (alert_percentage BETWEEN 0 AND 100),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, category_id, month, year)
);

ALTER TABLE budgets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own budgets"
  ON budgets FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own budgets"
  ON budgets FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own budgets"
  ON budgets FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own budgets"
  ON budgets FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Crear tabla de metas de ahorro
CREATE TABLE IF NOT EXISTS savings_goals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  name text NOT NULL,
  target_amount decimal(12, 2) NOT NULL CHECK (target_amount > 0),
  current_amount decimal(12, 2) DEFAULT 0.00 CHECK (current_amount >= 0),
  deadline date,
  icon text DEFAULT 'target',
  color text DEFAULT '#10b981',
  completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE savings_goals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own savings goals"
  ON savings_goals FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own savings goals"
  ON savings_goals FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own savings goals"
  ON savings_goals FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own savings goals"
  ON savings_goals FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Crear tabla de alertas
CREATE TABLE IF NOT EXISTS alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  type text NOT NULL CHECK (type IN ('budget_exceeded', 'budget_warning', 'goal_achieved', 'info')),
  message text NOT NULL,
  reference_id uuid,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own alerts"
  ON alerts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own alerts"
  ON alerts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own alerts"
  ON alerts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own alerts"
  ON alerts FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Crear índices para optimizar consultas
CREATE INDEX IF NOT EXISTS idx_transactions_user_date ON transactions(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_user_category ON transactions(user_id, category_id);
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date);
CREATE INDEX IF NOT EXISTS idx_budgets_user_period ON budgets(user_id, year, month);
CREATE INDEX IF NOT EXISTS idx_alerts_user_read ON alerts(user_id, is_read, created_at DESC);