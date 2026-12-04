CREATE TABLE IF NOT EXISTS subscription_plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,

  duration_weeks INTEGER NOT NULL,

  discount_percent INTEGER NOT NULL DEFAULT 0,

  active INTEGER NOT NULL DEFAULT 1,

  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO subscription_plans (
  code,
  name,
  duration_weeks,
  discount_percent
)
VALUES

(
  'single',
  'Reserva Avulsa',
  0,
  0
),

(
  '4w',
  '4 Semanas',
  4,
  4
),

(
  '13w',
  'Trimestral',
  13,
  8
),

(
  '26w',
  'Semestral',
  26,
  12
),

(
  '52w',
  'Anual',
  52,
  16
);
