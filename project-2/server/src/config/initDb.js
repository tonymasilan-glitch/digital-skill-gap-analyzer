const { initializeDatabase, dbPath } = require('./database');

try {
  initializeDatabase();
  console.log(`[DB] SQLite database initialized and seeded successfully at: ${dbPath}`);
  process.exit(0);
} catch (err) {
  console.error('[DB] Failed to initialize database:', err);
  process.exit(1);
}
