const express = require('express');
const categoryController = require('../controllers/categoryController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// Public routes (semua user bisa akses)
router.get('/', categoryController.getAll);
router.get('/:id', categoryController.getById);

// Admin only routes
router.post('/', authMiddleware, roleMiddleware('admin'), categoryController.create);
router.put('/:id', authMiddleware, roleMiddleware('admin'), categoryController.update);
router.delete('/:id', authMiddleware, roleMiddleware('admin'), categoryController.delete);

module.exports = router;
