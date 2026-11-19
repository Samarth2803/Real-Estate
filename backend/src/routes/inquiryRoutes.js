const express = require('express');
const { createInquiry, getSellerInquiries } = require('../controllers/inquiryController');
const { protect, authorize } = require('../middlewares/auth');

const router = express.Router();

router.post('/', createInquiry);
router.get('/', protect, authorize('seller', 'admin'), getSellerInquiries);

module.exports = router;
