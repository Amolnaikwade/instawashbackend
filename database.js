const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./laundry.db", (err) => {
  if (err) {
    console.error("DB connection error:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.serialize(() => {
  /* ================= SERVICES TABLE ================= */

  db.run(`
    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE,
      type TEXT,
      price REAL
    )
  `);

  const services = [
    ["Dry Cleaning", "dryclean", 59],
    ["Organic Dry Cleaning", "dryclean", 89],
    ["Leather Jacket Cleaning", "dryclean", 189],
    ["Blazer Cleaning", "dryclean", 149],
    ["Suit Cleaning", "dryclean", 299],
    ["Kurta Cleaning", "dryclean", 79],
    ["Coat Cleaning", "dryclean", 199],
    ["Wash & Fold", "wash", 39],
    ["Wash & Iron", "wash", 49],
    ["Steam Iron", "wash", 29],
    ["Organic Wash", "wash", 59],
    ["Premium Wash", "wash", 69],
    ["Bulk Wash", "wash", 99],
    ["Express Wash", "wash", 129]
  ];

  const stmt = db.prepare(
    "INSERT OR IGNORE INTO services (name, type, price) VALUES (?, ?, ?)"
  );

  services.forEach(service => {
    stmt.run(service);
  });

  stmt.finalize();

  /* ================= SETTINGS TABLE ================= */

  db.run(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    )
  `);

  db.run(
    "INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)",
    ["phone", "8626075570"]
  );

  db.run(
    "INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)",
    ["address", "Near Dy Patil College, Pimpri, Pune"]
  );
  db.run(`
  CREATE TABLE IF NOT EXISTS gallery (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    image TEXT
  )
`);

});

module.exports = db;
