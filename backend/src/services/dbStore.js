const mongoose = require('mongoose');
const User = require('../models/User');
const Property = require('../models/Property');
const Inquiry = require('../models/Inquiry');
const Favorite = require('../models/Favorite');
const Prediction = require('../models/Prediction');
const Comparison = require('../models/Comparison');
const { seedUsers, seedProperties } = require('../data/seedData');

// In-Memory store for zero-config demo resilience
class MemoryStore {
  constructor() {
    this.users = JSON.parse(JSON.stringify(seedUsers));
    this.properties = JSON.parse(JSON.stringify(seedProperties));
    this.inquiries = [];
    this.favorites = [
      { id: 'fav-1', user: '65e012345678901234567001', property: '65e012345678901234567101', createdAt: new Date() },
      { id: 'fav-2', user: '65e012345678901234567001', property: '65e012345678901234567103', createdAt: new Date() },
    ];
    this.predictions = [];
    this.comparisons = [];
  }

  isMongoConnected() {
    return mongoose.connection.readyState === 1;
  }

  // --- USER METHODS ---
  async findUserByEmail(email) {
    if (this.isMongoConnected()) {
      return await User.findOne({ email }).select('+password');
    }
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  async findUserById(id) {
    if (this.isMongoConnected()) {
      return await User.findById(id).select('-password');
    }
    const user = this.users.find(u => u._id.toString() === id.toString());
    if (!user) return null;
    const { password, ...safeUser } = user;
    return safeUser;
  }

  async createUser(userData) {
    if (this.isMongoConnected()) {
      return await User.create(userData);
    }
    const newUser = {
      _id: 'usr_' + Date.now(),
      ...userData,
      favorites: [],
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  async getAllUsers() {
    if (this.isMongoConnected()) {
      return await User.find().select('-password');
    }
    return this.users.map(({ password, ...u }) => u);
  }

  // --- PROPERTY METHODS ---
  async getProperties({
    city,
    locality,
    propertyType,
    listingType,
    minPrice,
    maxPrice,
    bhk,
    status = 'approved',
    sort = 'newest',
    page = 1,
    limit = 12,
    search
  }) {
    if (this.isMongoConnected()) {
      const query = {};
      if (status && status !== 'all') query.status = status;
      if (city) query.city = new RegExp(city, 'i');
      if (locality) query.locality = new RegExp(locality, 'i');
      if (propertyType) query.propertyType = propertyType;
      if (listingType) query.listingType = listingType;
      if (bhk) query.bhk = bhk;
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
      }
      if (search) {
        query.$or = [
          { title: new RegExp(search, 'i') },
          { locality: new RegExp(search, 'i') },
          { description: new RegExp(search, 'i') },
        ];
      }

      let sortOption = { createdAt: -1 };
      if (sort === 'price_asc') sortOption = { price: 1 };
      if (sort === 'price_desc') sortOption = { price: -1 };
      if (sort === 'area_desc') sortOption = { area: -1 };

      const total = await Property.countDocuments(query);
      const properties = await Property.find(query)
        .sort(sortOption)
        .skip((page - 1) * limit)
        .limit(Number(limit));

      return { total, page: Number(page), pages: Math.ceil(total / limit), properties };
    }

    // In-memory query simulation
    let results = [...this.properties];

    if (status && status !== 'all') {
      results = results.filter(p => p.status === status);
    }
    if (city) {
      results = results.filter(p => p.city.toLowerCase().includes(city.toLowerCase()));
    }
    if (locality) {
      results = results.filter(p => p.locality.toLowerCase().includes(locality.toLowerCase()));
    }
    if (propertyType) {
      results = results.filter(p => p.propertyType === propertyType);
    }
    if (listingType) {
      results = results.filter(p => p.listingType === listingType);
    }
    if (bhk) {
      results = results.filter(p => p.bhk === bhk);
    }
    if (minPrice) {
      results = results.filter(p => p.price >= Number(minPrice));
    }
    if (maxPrice) {
      results = results.filter(p => p.price <= Number(maxPrice));
    }
    if (search) {
      const q = search.toLowerCase();
      results = results.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.locality.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q)
      );
    }

    if (sort === 'price_asc') {
      results.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc') {
      results.sort((a, b) => b.price - a.price);
    } else if (sort === 'area_desc') {
      results.sort((a, b) => b.area - a.area);
    } else {
      results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    const total = results.length;
    const startIndex = (page - 1) * limit;
    const paginated = results.slice(startIndex, startIndex + Number(limit));

    return { total, page: Number(page), pages: Math.ceil(total / limit) || 1, properties: paginated };
  }

  async getPropertyById(id) {
    if (this.isMongoConnected()) {
      return await Property.findById(id).populate('seller', 'name email phone avatar');
    }
    const prop = this.properties.find(p => p._id.toString() === id.toString());
    if (prop) {
      prop.viewsCount = (prop.viewsCount || 0) + 1;
    }
    return prop;
  }

  async createProperty(propertyData) {
    if (this.isMongoConnected()) {
      return await Property.create(propertyData);
    }
    const newProperty = {
      _id: 'prop_' + Date.now(),
      ...propertyData,
      pricePerSqFt: Math.round(propertyData.price / (propertyData.area || 1)),
      status: 'approved',
      viewsCount: 0,
      inquiriesCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.properties.unshift(newProperty);
    return newProperty;
  }

  async updateProperty(id, updateData) {
    if (this.isMongoConnected()) {
      return await Property.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    }
    const idx = this.properties.findIndex(p => p._id.toString() === id.toString());
    if (idx === -1) return null;
    this.properties[idx] = { ...this.properties[idx], ...updateData, updatedAt: new Date() };
    return this.properties[idx];
  }

  async deleteProperty(id) {
    if (this.isMongoConnected()) {
      return await Property.findByIdAndDelete(id);
    }
    const idx = this.properties.findIndex(p => p._id.toString() === id.toString());
    if (idx === -1) return null;
    const deleted = this.properties.splice(idx, 1);
    return deleted[0];
  }

  // --- INQUIRIES ---
  async createInquiry(inquiryData) {
    if (this.isMongoConnected()) {
      return await Inquiry.create(inquiryData);
    }
    const newInquiry = {
      _id: 'inq_' + Date.now(),
      ...inquiryData,
      status: 'pending',
      createdAt: new Date(),
    };
    this.inquiries.unshift(newInquiry);
    // increment inquiry counter on property
    const prop = this.properties.find(p => p._id.toString() === inquiryData.property.toString());
    if (prop) prop.inquiriesCount = (prop.inquiriesCount || 0) + 1;
    return newInquiry;
  }

  async getInquiriesForSeller(sellerId) {
    if (this.isMongoConnected()) {
      return await Inquiry.find({ seller: sellerId }).populate('property', 'title locality price');
    }
    return this.inquiries.filter(i => !i.seller || i.seller.toString() === sellerId.toString());
  }

  // --- FAVORITES ---
  async getFavorites(userId) {
    if (this.isMongoConnected()) {
      return await Favorite.find({ user: userId }).populate('property');
    }
    const userFavs = this.favorites.filter(f => f.user.toString() === userId.toString());
    return userFavs.map(f => {
      const prop = this.properties.find(p => p._id.toString() === f.property.toString());
      return { ...f, property: prop };
    }).filter(f => f.property);
  }

  async addFavorite(userId, propertyId) {
    if (this.isMongoConnected()) {
      return await Favorite.findOneAndUpdate(
        { user: userId, property: propertyId },
        { user: userId, property: propertyId },
        { upsert: true, new: true }
      );
    }
    const exists = this.favorites.find(f => f.user.toString() === userId.toString() && f.property.toString() === propertyId.toString());
    if (!exists) {
      const newFav = { _id: 'fav_' + Date.now(), user: userId, property: propertyId, createdAt: new Date() };
      this.favorites.push(newFav);
      return newFav;
    }
    return exists;
  }

  async removeFavorite(userId, propertyId) {
    if (this.isMongoConnected()) {
      return await Favorite.findOneAndDelete({ user: userId, property: propertyId });
    }
    const idx = this.favorites.findIndex(f => f.user.toString() === userId.toString() && f.property.toString() === propertyId.toString());
    if (idx !== -1) {
      return this.favorites.splice(idx, 1)[0];
    }
    return null;
  }

  // --- PREDICTIONS HISTORY ---
  async savePrediction(predictionData) {
    if (this.isMongoConnected()) {
      return await Prediction.create(predictionData);
    }
    const newPred = {
      _id: 'pred_' + Date.now(),
      ...predictionData,
      createdAt: new Date(),
    };
    this.predictions.unshift(newPred);
    return newPred;
  }

  async getPredictionHistory(userId) {
    if (this.isMongoConnected()) {
      return await Prediction.find(userId ? { user: userId } : {}).sort({ createdAt: -1 }).limit(20);
    }
    if (userId) {
      return this.predictions.filter(p => !p.user || p.user.toString() === userId.toString());
    }
    return this.predictions.slice(0, 20);
  }

  // --- COMPARISONS ---
  async getPropertiesByIds(ids) {
    if (this.isMongoConnected()) {
      return await Property.find({ _id: { $in: ids } });
    }
    return this.properties.filter(p => ids.includes(p._id.toString()));
  }

  // --- STATS FOR ADMIN & SELLER ---
  async getPlatformStats() {
    const properties = this.isMongoConnected() ? await Property.find() : this.properties;
    const users = this.isMongoConnected() ? await User.find() : this.users;
    const inquiries = this.isMongoConnected() ? await Inquiry.find() : this.inquiries;

    const totalProperties = properties.length;
    const approved = properties.filter(p => p.status === 'approved').length;
    const pending = properties.filter(p => p.status === 'pending').length;
    const suspicious = properties.filter(p => p.isSuspicious).length;

    const buyers = users.filter(u => u.role === 'buyer').length;
    const sellers = users.filter(u => u.role === 'seller').length;

    // Distribution by locality
    const localityCounts = {};
    properties.forEach(p => {
      localityCounts[p.locality] = (localityCounts[p.locality] || 0) + 1;
    });

    // Distribution by property type
    const typeCounts = {};
    properties.forEach(p => {
      typeCounts[p.propertyType] = (typeCounts[p.propertyType] || 0) + 1;
    });

    return {
      totalUsers: users.length,
      buyers,
      sellers,
      totalProperties,
      approvedListings: approved,
      pendingListings: pending,
      suspiciousListings: suspicious,
      totalInquiries: inquiries.length,
      localityDistribution: Object.entries(localityCounts).map(([name, count]) => ({ name, count })),
      typeDistribution: Object.entries(typeCounts).map(([name, count]) => ({ name, count })),
    };
  }
}

const dbStore = new MemoryStore();

module.exports = dbStore;
