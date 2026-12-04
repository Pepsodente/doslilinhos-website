-- ==========================================
-- DADOS INICIAIS DOS LILINHOS
-- ==========================================

-- PRODUTO

INSERT INTO products (
  id,
  name,
  category,
  description,
  unit,
  base_price,
  active
)
VALUES (
  'prod-eggs-6',
  'Ovos Dos Lilinhos',
  'ovos',
  'Caixa de 6 ovos produzidos na exploração',
  'caixa_6',
  2.40,
  1
);

-- MODALIDADES

INSERT INTO product_plans (
  id,
  product_id,
  name,
  plan_type,
  duration_weeks,
  discount_percent,
  active
)
VALUES
(
  'plan-single',
  'prod-eggs-6',
  'Reserva Avulsa',
  'reservation',
  0,
  0,
  1
),

(
  'plan-4w',
  'prod-eggs-6',
  '4 Semanas',
  'subscription',
  4,
  4,
  1
),

(
  'plan-13w',
  'prod-eggs-6',
  'Trimestral',
  'subscription',
  13,
  8,
  1
),

(
  'plan-26w',
  'prod-eggs-6',
  'Semestral',
  'subscription',
  26,
  12,
  1
),

(
  'plan-52w',
  'prod-eggs-6',
  'Anual',
  'subscription',
  52,
  16,
  1
);

-- PONTO DE RECOLHA BRAGANÇA

INSERT INTO pickup_points (
  id,
  name,
  address,
  weekday,
  start_time,
  end_time,
  active
)
VALUES (
  'pickup-braganca',
  'Bragança Centro',
  'Definir localização',
  3,
  '17:00',
  '18:00',
  1
);

-- ENTREGA AO DOMICÍLIO

INSERT INTO delivery_zones (
  id,
  zone_name,
  km_from,
  km_to,
  fee,
  active
)
VALUES

(
  'zone-1',
  'Zona 1',
  0,
  5,
  2,
  1
),

(
  'zone-2',
  'Zona 2',
  5,
  15,
  4,
  1
),

(
  'zone-3',
  'Zona 3',
  15,
  25,
  6,
  1
);

-- STOCK DE RAÇÃO

INSERT INTO feed_stock (
  id,
  product_name,
  current_kg,
  minimum_kg
)
VALUES (
  'stock-multiaves',
  'Ração Multi-Aves',
  0,
  50
);
