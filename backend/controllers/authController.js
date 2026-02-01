const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authController = {
  // Register user baru (bisa untuk seeding awal peminjam)
  async register(req, res) {
    try {
      const { username, password, role } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: 'Username dan password wajib diisi' });
      }

      const existing = await User.findByUsername(username);
      if (existing) {
        return res.status(409).json({ message: 'Username sudah digunakan' });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const user = await User.create({ username, password: hashedPassword, role });

      return res.status(201).json({
        message: 'User berhasil dibuat',
        user: { id: user.id, username: user.username, role: user.role }
      });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
  },

  // Login & generate JWT
  async login(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: 'Username dan password wajib diisi' });
      }

      const user = await User.findByUsername(username);
      if (!user) {
        return res.status(401).json({ message: 'Username atau password salah' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Username atau password salah' });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET || 'secret_dev_key',
        { expiresIn: '1d' }
      );

      return res.json({
        message: 'Login berhasil',
        token,
        user: { id: user.id, username: user.username, role: user.role }
      });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
  },

  // Cek profil user dari token
  async me(req, res) {
    try {
      const user = await User.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ message: 'User tidak ditemukan' });
      }

      return res.json({
        id: user.id,
        username: user.username,
        role: user.role
      });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
  },

  // Get all users (Admin only)
  async getAllUsers(req, res) {
    try {
      const users = await User.getAll();
      return res.json(users);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
  },

  // Delete user (Admin only)
  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      // Cek apakah user yang akan dihapus adalah admin
      const user = await User.findById(id);
      if (!user) {
        return res.status(404).json({ message: 'User tidak ditemukan' });
      }

      if (user.role === 'admin') {
        return res.status(403).json({ message: 'Tidak dapat menghapus user admin' });
      }

      const deleted = await User.deleteById(id);
      if (!deleted) {
        return res.status(404).json({ message: 'User tidak ditemukan' });
      }

      return res.json({ message: 'User berhasil dihapus' });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
  },

  // Update user role (Admin only)
  async updateUserRole(req, res) {
    try {
      const { id } = req.params;
      const { role } = req.body;

      // Validate role
      if (!['peminjam', 'petugas', 'admin'].includes(role)) {
        return res.status(400).json({ message: 'Role tidak valid' });
      }

      // Check if user exists
      const user = await User.findById(id);
      if (!user) {
        return res.status(404).json({ message: 'User tidak ditemukan' });
      }

      // Prevent changing own role
      if (req.user.id === parseInt(id)) {
        return res.status(403).json({ message: 'Tidak dapat mengubah role sendiri' });
      }

      await User.updateRole(id, role);
      return res.json({ message: 'Role berhasil diupdate' });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
  }
};

module.exports = authController;

