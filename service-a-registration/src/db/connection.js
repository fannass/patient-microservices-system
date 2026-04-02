const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const config = require('../config/config');

let db;

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(error) {
      if (error) {
        reject(error);
        return;
      }
      resolve(this);
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(rows);
    });
  });
}

async function initDb() {
  const dbDir = path.dirname(config.dbPath);
  fs.mkdirSync(dbDir, { recursive: true });

  db = new sqlite3.Database(config.dbPath);

  await run(`
    CREATE TABLE IF NOT EXISTS patients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_id TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      birth_date TEXT NOT NULL,
      address TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    )
  `);

  const columns = await all('PRAGMA table_info(patients)');
  const hasAddressColumn = columns.some((column) => column.name === 'address');
  if (!hasAddressColumn) {
    await run("ALTER TABLE patients ADD COLUMN address TEXT NOT NULL DEFAULT ''");
  }

  console.log(`[Service A][DB] Ready at ${config.dbPath}`);
}

function getDbHelpers() {
  if (!db) {
    throw new Error('Database is not initialized. Call initDb() first.');
  }

  return {
    run,
    get,
    all,
  };
}

module.exports = {
  initDb,
  getDbHelpers,
};
