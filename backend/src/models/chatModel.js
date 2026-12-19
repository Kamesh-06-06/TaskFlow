import pool from '../config/db.js';

export async function saveChat(userId, message, response) {
  const [result] = await pool.execute(
    'INSERT INTO chat_history (user_id, message, response) VALUES (?, ?, ?)',
    [userId, message, response]
  );
  const [rows] = await pool.execute(
    'SELECT id, user_id, message, response, created_at FROM chat_history WHERE id = ?',
    [result.insertId]
  );
  return rows[0];
}

export async function getChatHistory(userId, limit = 50) {
  const safeLimit = Math.min(Math.max(Number(limit) || 50, 1), 100);
  const [rows] = await pool.execute(
    `SELECT id, message, response, created_at
     FROM chat_history
     WHERE user_id = ?
     ORDER BY created_at ASC, id ASC
     LIMIT ${safeLimit}`,
    [userId]
  );
  return rows;
}

export async function getRecentTurns(userId, limit = 5) {
  const safeLimit = Math.min(Math.max(Number(limit) || 5, 1), 10);
  const [rows] = await pool.execute(
    `SELECT message, response
     FROM chat_history
     WHERE user_id = ?
     ORDER BY created_at DESC, id DESC
     LIMIT ${safeLimit}`,
    [userId]
  );
  return rows.reverse();
}
