import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'consultations.db');
const db = new Database(dbPath);

// Create consultations table if it doesn't exist
db.exec(`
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
`);

// Prepared statements for better performance
export const insertConsultation = db.prepare(`
  INSERT INTO consultations (id, name, email, company, phone, selectedDate, selectedTime, consultationType, message, submittedAt)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

export const getAllConsultations = db.prepare(`
  SELECT * FROM consultations ORDER BY submittedAt DESC
`);

export default db;
  