-- =========================================================
-- DOS LILINHOS
-- MIGRATION 0013: IDENTIFICACAO DE REGISTOS DE TESTE
-- =========================================================

ALTER TABLE orders
ADD COLUMN is_test INTEGER NOT NULL DEFAULT 0
CHECK (is_test IN (0, 1));

ALTER TABLE reservations
ADD COLUMN is_test INTEGER NOT NULL DEFAULT 0
CHECK (is_test IN (0, 1));

-- Identificar os registos de teste existentes.

UPDATE orders
SET is_test = 1
WHERE id IN (1, 2, 3, 4, 5, 6, 8);

UPDATE reservations
SET is_test = 1
WHERE id IN (1, 2, 3, 4, 5, 6);
