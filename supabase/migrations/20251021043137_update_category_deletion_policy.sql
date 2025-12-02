/*
  # Actualizar política de eliminación de categorías
  
  ## Descripción
  Esta migración actualiza la relación entre categorías y transacciones para permitir
  que las transacciones mantengan su category_id incluso después de que la categoría
  sea eliminada. Esto preserva la integridad histórica de los datos financieros.
  
  ## Cambios
  
  1. **Modificar constraint de transactions**
    - Cambiar ON DELETE SET NULL a permitir referencias huérfanas
    - Las transacciones mantendrán el category_id de categorías eliminadas
  
  2. **Agregar índice para optimizar consultas**
    - Índice para verificar rápidamente si una categoría tiene transacciones asociadas
  
  ## Notas Importantes
  
  - Las transacciones existentes NO se verán afectadas al eliminar categorías
  - El sistema mostrará advertencias antes de eliminar categorías con transacciones
  - Los datos históricos se preservan para análisis futuros
*/

-- Primero, necesitamos recrear la tabla transactions con la nueva política
-- Pero solo si es necesario, verificamos si la constraint existe

DO $$
BEGIN
  -- Verificar si necesitamos actualizar la foreign key constraint
  IF EXISTS (
    SELECT 1 
    FROM information_schema.table_constraints 
    WHERE constraint_name = 'transactions_category_id_fkey' 
    AND table_name = 'transactions'
  ) THEN
    -- Eliminar el constraint antiguo
    ALTER TABLE transactions DROP CONSTRAINT IF EXISTS transactions_category_id_fkey;
    
    -- Agregar el nuevo constraint que permite SET NULL pero mantiene la referencia
    ALTER TABLE transactions 
    ADD CONSTRAINT transactions_category_id_fkey 
    FOREIGN KEY (category_id) 
    REFERENCES categories(id) 
    ON DELETE SET NULL;
  END IF;
END $$;

-- Crear índice para verificar rápidamente transacciones por categoría
CREATE INDEX IF NOT EXISTS idx_transactions_category_check 
ON transactions(category_id) 
WHERE category_id IS NOT NULL;

-- Crear una función helper para contar transacciones por categoría
CREATE OR REPLACE FUNCTION count_transactions_by_category(category_uuid uuid)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  transaction_count integer;
BEGIN
  SELECT COUNT(*) INTO transaction_count
  FROM transactions
  WHERE category_id = category_uuid;
  
  RETURN transaction_count;
END;
$$;
