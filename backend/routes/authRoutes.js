const express = require('express');
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// POST /api/auth/register
router.post('/register', authController.register);

// POST /api/auth/login
router.post('/login', authController.login);

// GET /api/auth/me
router.get('/me', authMiddleware, authController.me);

// GET /api/auth/users (Admin only)
router.get('/users', authMiddleware, roleMiddleware(['admin']), authController.getAllUsers);

// DELETE /api/auth/users/:id (Admin only)
router.delete('/users/:id', authMiddleware, roleMiddleware(['admin']), authController.deleteUser);

// PUT /api/auth/users/:id/role (Admin only)
router.put('/users/:id/role', authMiddleware, roleMiddleware(['admin']), authController.updateUserRole);

module.exports = router;

