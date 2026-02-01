const db = require('../config/db');

const User = {
  async findByUsername(username) {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0];
  },

  async findById(id) {
    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  },

  async create({ username, password, role }) {
    const [result] = await db.query(
      'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
      [username, password, role || 'peminjam']
    );
    return { id: result.insertId, username, role: role || 'peminjam' };
  },

  async getAll() {
    const [rows] = await db.query('SELECT id, username, role, created_at FROM users ORDER BY created_at DESC');
    return rows;
  },

  async deleteById(id) {
    const [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },

  async updateRole(id, role) {
    const [result] = await db.query(
      'UPDATE users SET role = ? WHERE id = ?',
      [role, id]
    );
    return result.affectedRows > 0;
  }
};

module.exports = User;

