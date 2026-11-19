const express = require('express');
const { getFavorites, addFavorite, removeFavorite } = require('../controllers/favoriteController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.use(protect); // All favorite routes are authenticated

router.route('/')
  .get(getFavorites);

router.route('/:propertyId')
  .post(addFavorite)
  .delete(removeFavorite);

module.exports = router;
