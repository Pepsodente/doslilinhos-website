-- ==========================================
-- AGRICULTURA E COMERCIAL
-- ==========================================

-- PRODUTOS

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  unit TEXT NOT NULL,
  base_price REAL NOT NULL,
  active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- MODALIDADES

CREATE TABLE IF NOT EXISTS product_plans (
  id TEXT PRIMARY KEY,

  product_id TEXT NOT NULL,

  name TEXT NOT NULL,

  plan_type TEXT NOT NULL,

  duration_weeks INTEGER DEFAULT 0,

  discount_percent REAL DEFAULT 0,

  active INTEGER DEFAULT 1,

  created_at TEXT DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY(product_id)
  REFERENCES products(id)
);

-- PONTOS DE RECOLHA

CREATE TABLE IF NOT EXISTS pickup_points (
  id TEXT PRIMARY KEY,

  name TEXT NOT NULL,

  address TEXT,

  weekday INTEGER,

  start_time TEXT,

  end_time TEXT,

  active INTEGER DEFAULT 1,

  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- ZONAS DE ENTREGA

CREATE TABLE IF NOT EXISTS delivery_zones (
  id TEXT PRIMARY KEY,

  zone_name TEXT NOT NULL,

  km_from REAL,

  km_to REAL,

  fee REAL NOT NULL,

  active INTEGER DEFAULT 1,

  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- PRODUÇÃO DE OVOS

CREATE TABLE IF NOT EXISTS egg_production (
  id TEXT PRIMARY KEY,

  production_date TEXT NOT NULL,

  eggs INTEGER NOT NULL,

  notes TEXT,

  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- COMPRAS DE RAÇÃO

CREATE TABLE IF NOT EXISTS feed_purchases (
  id TEXT PRIMARY KEY,

  product_name TEXT NOT NULL,

  supplier TEXT,

  quantity_kg REAL NOT NULL,

  total_cost REAL NOT NULL,

  cost_per_kg REAL,

  purchase_date TEXT,

  notes TEXT,

  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- STOCK DE RAÇÃO

CREATE TABLE IF NOT EXISTS feed_stock (
  id TEXT PRIMARY KEY,

  product_name TEXT NOT NULL,

  current_kg REAL DEFAULT 0,

  minimum_kg REAL DEFAULT 0,

  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
