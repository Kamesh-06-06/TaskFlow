import pool from '../config/db.js';

export async function findByEmail(email) {
  const [rows] = await pool.execute(
    'SELECT id, name, email, password, created_at FROM users WHERE email = ? LIMIT 1',
    [email]
  );
  return rows[0] || null;
}

export async function findById(id) {
  const [rows] = await pool.execute(
    'SELECT id, name, email, created_at FROM users WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
}

export async function findByIdWithPassword(id) {
  const [rows] = await pool.execute(
    'SELECT id, name, email, password, created_at FROM users WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
}

export async function createUser({ name, email, passwordHash }) {
  const [result] = await pool.execute(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [name, email, passwordHash]
  );
  return findById(result.insertId);
}

export async function updatePassword(id, passwordHash) {
  await pool.execute('UPDATE users SET password = ? WHERE id = ?', [passwordHash, id]);
}
