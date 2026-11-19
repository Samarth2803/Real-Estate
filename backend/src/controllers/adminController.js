const dbStore = require('../services/dbStore');

// @desc    Get complete platform stats and analytics for admin
// @route   GET /api/admin/stats
// @access  Private (Admin only)
exports.getAdminStats = async (req, res, next) => {
  try {
    const stats = await dbStore.getPlatformStats();
    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registered users
// @route   GET /api/admin/users
// @access  Private (Admin only)
exports.getAdminUsers = async (req, res, next) => {
  try {
    const users = await dbStore.getAllUsers();
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all properties (approved, pending, suspicious)
// @route   GET /api/admin/properties
// @access  Private (Admin only)
exports.getAdminProperties = async (req, res, next) => {
  try {
    const result = await dbStore.getProperties({ status: 'all', limit: 100 });
    res.status(200).json({
      success: true,
      count: result.properties.length,
      data: result.properties,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update listing approval status (approve / reject)
// @route   PUT /api/admin/properties/:id/status
// @access  Private (Admin only)
exports.updateListingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['approved', 'pending', 'rejected', 'sold'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value. Must be approved, pending, rejected, or sold.',
      });
    }

    const updated = await dbStore.updateProperty(req.params.id, { 
      status,
      // If approved by admin, clear suspicious flag
      isSuspicious: status === 'approved' ? false : undefined,
    });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Property listing not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: `Property status updated to ${status}.`,
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all suspicious/flagged listings (Anomaly Detection)
// @route   GET /api/admin/anomalies
// @access  Private (Admin only)
exports.getAnomalies = async (req, res, next) => {
  try {
    const all = await dbStore.getProperties({ status: 'all', limit: 100 });
    const suspicious = all.properties.filter(p => p.isSuspicious);

    res.status(200).json({
      success: true,
      count: suspicious.length,
      data: suspicious,
    });
  } catch (error) {
    next(error);
  }
};
