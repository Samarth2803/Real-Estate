const dbStore = require('../services/dbStore');

// @desc    Submit buyer inquiry to property owner/seller
// @route   POST /api/inquiries
// @access  Public (Optionally authenticated)
exports.createInquiry = async (req, res, next) => {
  try {
    const { propertyId, name, email, phone, message } = req.body;

    if (!propertyId || !name || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all inquiry fields (property, name, email, phone, message).',
      });
    }

    const property = await dbStore.getPropertyById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    const inquiry = await dbStore.createInquiry({
      property: propertyId,
      seller: property.seller?._id || property.seller,
      buyer: req.user ? (req.user._id || req.user.id) : null,
      name,
      email,
      phone,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Inquiry delivered directly to the property owner/consultant.',
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all inquiries received by seller
// @route   GET /api/inquiries
// @access  Private (Seller, Admin)
exports.getSellerInquiries = async (req, res, next) => {
  try {
    const sellerId = req.user._id || req.user.id;
    const inquiries = await dbStore.getInquiriesForSeller(sellerId);

    res.status(200).json({
      success: true,
      count: inquiries.length,
      data: inquiries,
    });
  } catch (error) {
    next(error);
  }
};
