const dbStore = require('../services/dbStore');

// @desc    Get logged in user's favorite properties
// @route   GET /api/favorites
// @access  Private
exports.getFavorites = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const favorites = await dbStore.getFavorites(userId);

    res.status(200).json({
      success: true,
      count: favorites.length,
      data: favorites,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add property to favorites
// @route   POST /api/favorites/:propertyId
// @access  Private
exports.addFavorite = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const propertyId = req.params.propertyId;

    const fav = await dbStore.addFavorite(userId, propertyId);

    res.status(201).json({
      success: true,
      message: 'Property added to saved favorites',
      data: fav,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove property from favorites
// @route   DELETE /api/favorites/:propertyId
// @access  Private
exports.removeFavorite = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const propertyId = req.params.propertyId;

    await dbStore.removeFavorite(userId, propertyId);

    res.status(200).json({
      success: true,
      message: 'Property removed from saved favorites',
    });
  } catch (error) {
    next(error);
  }
};
