const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a property title'],
    trim: true,
    maxlength: [120, 'Title cannot exceed 120 characters'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a detailed property description'],
    trim: true,
  },
  propertyType: {
    type: String,
    required: [true, 'Please specify property type'],
    enum: [
      'Flat / Apartment',
      'Bungalow / Villa',
      'Row House',
      'Commercial Space',
      'Residential Plot',
      'Penthouse'
    ],
    default: 'Flat / Apartment',
  },
  listingType: {
    type: String,
    required: [true, 'Please specify listing type'],
    enum: ['Sale', 'Rent'],
    default: 'Sale',
  },
  price: {
    type: Number,
    required: [true, 'Please enter property price in INR'],
    min: [1000, 'Price must be positive'],
  },
  pricePerSqFt: {
    type: Number,
  },
  priceNegotiable: {
    type: Boolean,
    default: true,
  },
  city: {
    type: String,
    required: true,
    default: 'Kolhapur',
  },
  locality: {
    type: String,
    required: [true, 'Please provide locality / area'],
    trim: true,
  },
  address: {
    type: String,
    required: [true, 'Please provide street address'],
  },
  pincode: {
    type: String,
    default: '416001',
  },
  location: {
    lat: { type: Number, default: 16.7050 },
    lng: { type: Number, default: 74.2433 },
  },
  area: {
    type: Number,
    required: [true, 'Please specify super built-up area in sq.ft'],
  },
  carpetArea: {
    type: Number,
  },
  bhk: {
    type: String,
    enum: ['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK', 'Plot', 'Commercial'],
    default: '2 BHK',
  },
  bathrooms: {
    type: Number,
    default: 2,
  },
  balconies: {
    type: Number,
    default: 1,
  },
  parking: {
    type: String,
    default: '1 Covered Car Parking',
  },
  propertyAge: {
    type: String,
    enum: ['Under Construction', 'New (0-1 yrs)', '1-3 years', '3-5 years', '5-10 years', '10+ years'],
    default: 'New (0-1 yrs)',
  },
  furnishing: {
    type: String,
    enum: ['Unfurnished', 'Semi-Furnished', 'Fully Furnished'],
    default: 'Semi-Furnished',
  },
  floor: {
    type: Number,
    default: 2,
  },
  totalFloors: {
    type: Number,
    default: 5,
  },
  amenities: [{
    type: String,
  }],
  images: [{
    type: String,
  }],
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  sellerName: {
    type: String,
    default: 'Property Owner',
  },
  sellerPhone: {
    type: String,
    default: '+91 98220 12345',
  },
  sellerEmail: {
    type: String,
    default: 'seller@realestatehub.in',
  },
  ownerType: {
    type: String,
    enum: ['Direct Owner', 'Verified Builder', 'Verified Agent'],
    default: 'Direct Owner',
  },
  status: {
    type: String,
    enum: ['approved', 'pending', 'rejected', 'sold'],
    default: 'approved',
  },
  featured: {
    type: Boolean,
    default: false,
  },
  verified: {
    type: Boolean,
    default: true,
  },
  viewsCount: {
    type: Number,
    default: 0,
  },
  inquiriesCount: {
    type: Number,
    default: 0,
  },
  // Anomaly & Fraud Detection Fields
  isSuspicious: {
    type: Boolean,
    default: false,
  },
  suspiciousReason: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Auto-calculate pricePerSqFt before saving
propertySchema.pre('save', function (next) {
  if (this.price && this.area && this.area > 0) {
    this.pricePerSqFt = Math.round(this.price / this.area);
  }
  this.updatedAt = Date.now();
  next();
});

// Index for search performance
propertySchema.index({ city: 1, locality: 1, propertyType: 1, price: 1 });

module.exports = mongoose.models.Property || mongoose.model('Property', propertySchema);
