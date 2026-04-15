// database/db.js
import * as SQLite from 'expo-sqlite';

let db;

const getDB = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('bookfinder.db');
  }
  return db;
};

export const initDB = async () => {
  const database = await getDB();
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS books (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      authors TEXT,
      description TEXT,
      thumbnail TEXT,
      publishedDate TEXT,
      pageCount INTEGER,
      status TEXT DEFAULT 'to_read',
      rating INTEGER DEFAULT 0,
      note TEXT DEFAULT '',
      addedAt TEXT DEFAULT (datetime('now'))
    );
  `);
};

export const addBook = async (book) => {
  const database = await getDB();
  await database.runAsync(
    `INSERT OR REPLACE INTO books
      (id, title, authors, description, thumbnail, publishedDate, pageCount, status, rating, note)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
    [book.id, book.title, book.authors, book.description || '',
     book.thumbnail || '', book.publishedDate || '', book.pageCount || 0,
     book.status || 'to_read', book.rating || 0, book.note || '']
  );
};

export const getAllBooks = async () => {
  const database = await getDB();
  return await database.getAllAsync('SELECT * FROM books ORDER BY addedAt DESC;');
};

export const getBooksByStatus = async (status) => {
  const database = await getDB();
  return await database.getAllAsync(
    'SELECT * FROM books WHERE status = ? ORDER BY addedAt DESC;', [status]
  );
};

export const getBookById = async (id) => {
  const database = await getDB();
  return await database.getFirstAsync('SELECT * FROM books WHERE id = ?;', [id]);
};

export const updateBook = async (id, updates) => {
  const database = await getDB();
  const fields = Object.keys(updates).map((k) => `${k} = ?`).join(', ');
  const values = Object.values(updates);
  await database.runAsync(
    `UPDATE books SET ${fields} WHERE id = ?;`, [...values, id]
  );
};

export const deleteBook = async (id) => {
  const database = await getDB();
  await database.runAsync('DELETE FROM books WHERE id = ?;', [id]);
};