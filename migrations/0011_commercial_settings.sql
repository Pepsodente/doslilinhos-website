CREATE TABLE IF NOT EXISTS commercial_settings (
  setting_key TEXT PRIMARY KEY,
  setting_value TEXT NOT NULL,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO commercial_settings
(setting_key, setting_value)
VALUES

('subscription_discount_4w', '4'),
('subscription_discount_13w', '8'),
('subscription_discount_26w', '12'),
('subscription_discount_52w', '16');
