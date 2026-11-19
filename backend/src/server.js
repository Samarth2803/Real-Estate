require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Mount Routes
app.use('/api', apiRoutes);

// Welcome Root Route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Real Estate Hub API',
    healthCheck: '/api/health',
    documentation: '/api/docs'
  });
});

// 404 Catch-All
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Resource not found at ${req.originalUrl}`
  });
});

// Global Error Handler
app.use(errorHandler);

// Start Server if run directly
let server;
if (require.main === module) {
  server = app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(` Real Estate Hub Backend running on PORT ${PORT}`);
    console.log(` Health Check: http://localhost:${PORT}/api/health`);
    console.log(` Environment:  ${process.env.NODE_ENV || 'development'}`);
    console.log(`===============================================`);
  });
}

module.exports = { app, server };
