-- =========================================================
-- DOS LILINHOS
-- MIGRATION 0012: SINCRONIZACAO DA PRODUCAO AVICOLA
-- =========================================================

-- Guarda os indicadores de producao recebidos da PWA.
-- A PWA e a fonte dos dados operacionais.
-- O website gere separadamente reservas e subscricoes.

CREATE TABLE IF NOT EXISTS production_sync (
  id INTEGER PRIMARY KEY AUTOINCREMENT,

  source TEXT NOT NULL UNIQUE,

  species TEXT NOT NULL,

  available_eggs INTEGER NOT NULL DEFAULT 0
    CHECK (available_eggs >= 0),

  average_daily_eggs REAL NOT NULL DEFAULT 0
    CHECK (average_daily_eggs >= 0),

  active_layers INTEGER NOT NULL DEFAULT 0
    CHECK (active_layers >= 0),

  synced_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indice para consultas por especie.

CREATE INDEX IF NOT EXISTS
