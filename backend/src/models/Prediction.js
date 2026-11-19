const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  inputDetails: {
    city: { type: String, default: 'Kolhapur' },
    locality: { type: String, required: true },
    propertyType: { type: String, required: true },
    area: { type: Number, required: true },
    bhk: { type: String, required: true },
    bathrooms: { type: Number, default: 2 },
    propertyAge: { type: String, default: '1-3 years' },
    furnishing: { type: String, default: 'Semi-Furnished' },
    parking: { type: String, default: '1 Covered' },
  },
  predictedPrice: {
    type: Number,
    required: true,
  },
  priceRange: {
    min: { type: Number, required: true },
    max: { type: Number, required: true },
  },
  pricePerSqFt: {
    type: Number,
    required: true,
  },
  confidenceScore: {
    type: Number,
    default: 0.92,
  },
  modelUsed: {
    type: String,
    default: 'Random Forest Regressor + Gradient Boosting',
  },
  influencingFactors: [{
    factor: String,
    impact: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.models.Prediction || mongoose.model('Prediction', predictionSchema);
