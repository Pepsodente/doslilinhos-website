CREATE TABLE IF NOT EXISTS subscription_plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,

  duration_weeks INTEGER NOT NULL,

  discount_percent INTEGER NOT NULL,

  active INTEGER DEFAULT 1,

  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO subscription_plans (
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
