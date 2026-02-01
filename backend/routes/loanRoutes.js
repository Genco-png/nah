const express = require('express');
const loanController = require('../controllers/loanController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// Peminjam routes
router.post('/', authMiddleware, roleMiddleware(['peminjam']), loanController.create);
router.get('/my-loans', authMiddleware, roleMiddleware(['peminjam']), loanController.getMyLoans);

// Admin/Petugas routes
router.get('/', authMiddleware, roleMiddleware(['admin', 'petugas']), loanController.getAll);
router.put('/:id/approve', authMiddleware, roleMiddleware(['admin', 'petugas']), loanController.approve);
router.put('/:id/reject', authMiddleware, roleMiddleware(['admin', 'petugas']), loanController.reject);

// Shared routes (dengan validasi di controller)
router.get('/:id', authMiddleware, loanController.getById);

module.exports = router;
