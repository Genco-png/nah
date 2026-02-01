const express = require('express');
const returnController = require('../controllers/returnController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// Peminjam routes - request pengembalian
router.post('/request', authMiddleware, roleMiddleware(['peminjam']), returnController.requestReturn);

// Admin/Petugas routes - validasi pengembalian
router.get('/', authMiddleware, roleMiddleware(['admin', 'petugas']), returnController.getAll);
router.put('/:id/validate', authMiddleware, roleMiddleware(['admin', 'petugas']), returnController.validateReturn);

// Shared routes
router.get('/loan/:loanId', authMiddleware, returnController.getByLoan);

module.exports = router;
