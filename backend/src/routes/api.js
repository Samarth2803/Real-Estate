const express = require('express');
const mongoose = require('mongoose');

const authRoutes = require('./authRoutes');
const propertyRoutes = require('./propertyRoutes');
const favoriteRoutes = require('./favoriteRoutes');
const inquiryRoutes = require('./inquiryRoutes');
const aiRoutes = require('./aiRoutes');
const adminRoutes = require('./adminRoutes');

const router = express.Router();

// Mount Feature Routers
router.use('/auth', authRoutes);
router.use('/properties', propertyRoutes);
router.use('/favorites', favoriteRoutes);
router.use('/inquiries', inquiryRoutes);
router.use('/', aiRoutes); // mounts /predictions, /recommendations, /analytics, /chat
router.use('/admin', adminRoutes);

// GET /api/health - System Healthcheck
router.get('/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'in-memory-fallback';
  res.status(200).json({
    success: true,
    service: 'Real Estate Hub Backend API',
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: `${process.uptime().toFixed(2)}s`,
    database: dbStatus,
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0'
  });
});

module.exports = router;
