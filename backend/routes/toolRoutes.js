const express = require('express');
const toolController = require('../controllers/toolController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const upload = require('../config/multer');

const router = express.Router();

// Public routes (semua user bisa akses)
router.get('/', toolController.getAll);
router.get('/:id', toolController.getById);

// Admin only routes
router.post('/', authMiddleware, roleMiddleware(['admin']), upload.single('gambar'), toolController.create);
router.put('/:id', authMiddleware, roleMiddleware(['admin']), upload.single('gambar'), toolController.update);
router.delete('/:id', authMiddleware, roleMiddleware(['admin']), toolController.delete);

module.exports = router;
