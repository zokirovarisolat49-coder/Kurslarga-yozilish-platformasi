const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const dbPath = path.join(__dirname, "courses.db");
const schemaPath = path.join(__dirname, "schema.sql");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Bazaga ulanishda xato:", err.message);
  } else {
    console.log("SQLite bazaga ulandi:", dbPath);
  }
});

const schemaSql = fs.readFileSync(schemaPath, "utf8");
db.exec(schemaSql, (err) => {
  if (err) {
    console.error("Schema yaratishda xato:", err.message);
  }
});

module.exports = db;