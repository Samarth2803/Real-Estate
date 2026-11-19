const express = require('express');
const {
  getAdminStats,
  getAdminUsers,
  getAdminProperties,
  updateListingStatus,
  getAnomalies,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

// Secure all admin routes to Admin role only
router.use(protect, authorize('admin'));

router.get('/stats', getAdminStats);
router.get('/users', getAdminUsers);
router.get('/properties', getAdminProperties);
router.put('/properties/:id/status', updateListingStatus);
router.get('/anomalies', getAnomalies);

module.exports = router;
