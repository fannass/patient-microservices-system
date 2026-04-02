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

async function initDb() {
  const dbDir = path.dirname(config.dbPath);
  fs.mkdirSync(dbDir, { recursive: true });

  db = new sqlite3.Database(config.dbPath);

  await run(`
    CREATE TABLE IF NOT EXISTS medical_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_id TEXT UNIQUE NOT NULL,
      diagnosis TEXT NOT NULL DEFAULT 'Initial assessment pending',
      notes TEXT NOT NULL DEFAULT 'Record created from registration event',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);

  console.log(`[Service B][DB] Ready at ${config.dbPath}`);
}

function getDbHelpers() {
  if (!db) {
    throw new Error('Database is not initialized. Call initDb() first.');
  }

  return {
    run,
    get,
  };
}

module.exports = {
  initDb,
  getDbHelpers,
};
