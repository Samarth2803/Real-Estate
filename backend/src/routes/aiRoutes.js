const express = require('express');
const {
  predictPrice,
  getPredictionHistory,
  getRecommendations,
  getInvestmentAnalysis,
  handleChat,
} = require('../controllers/aiController');

const router = express.Router();

router.post('/predictions/predict', predictPrice);
router.get('/predictions/history', getPredictionHistory);
router.get('/recommendations', getRecommendations);
router.get('/analytics/investment/:propertyId', getInvestmentAnalysis);
router.post('/chat', handleChat);

module.exports = router;
