const express = require('express');
const {
  getProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getMyListings,
  getLocalitySummary,
} = require('../controllers/propertyController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

router.get('/localities/summary', getLocalitySummary);
router.get('/seller/my-listings', protect, authorize('seller', 'admin'), getMyListings);

router.route('/')
  .get(getProperties)
  .post(protect, authorize('seller', 'admin'), createProperty);

router.route('/:id')
  .get(getPropertyById)
  .put(protect, authorize('seller', 'admin'), updateProperty)
  .delete(protect, authorize('seller', 'admin'), deleteProperty);

module.exports = router;
