const express = require('express');
const reportController = require('../controllers/reportController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// Admin/Petugas only - export laporan
router.get('/loans', authMiddleware, roleMiddleware('admin', 'petugas'), reportController.exportLoans);
router.get('/returns', authMiddleware, roleMiddleware('admin', 'petugas'), reportController.exportReturns);
router.get('/tools', authMiddleware, roleMiddleware('admin', 'petugas'), reportController.exportTools);

module.exports = router;
