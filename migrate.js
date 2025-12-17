const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(process.cwd(), 'consultations.db');
const db = new Database(dbPath);

db.exec(\`
  CREATE TABLE IF NOT EXISTS consultations (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    phone TEXT,
    selectedDate TEXT,
    selectedTime TEXT,
    consultationType TEXT NOT NULL,
    message TEXT,
    submittedAt TEXT NOT NULL
  )
\`);

const insertStmt = db.prepare(\`
  INSERT OR IGNORE INTO consultations (id, name, email, company, phone, selectedDate, selectedTime, consultationType, message, submittedAt)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
\`);

const jsonPath = path.join(process.cwd(), 'consultations.json');
if (fs.existsSync(jsonPath)) {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
  data.forEach(item => {
    insertStmt.run(
      item.id,
      item.name,
      item.email,
      item.company || null,
      item.phone || null,
      item.selectedDate || null,
      item.selectedTime || null,
      item.consultationType,
      item.message || null,
      item.submittedAt
    );
  });
  console.log('Data migrated successfully');
} else {
  console.log('No consultations.json found');
}

db.close();
