const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { testConnection } = require('./database/connection');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const bookRoutes = require('./routes/books');
const categoryRoutes = require('./routes/categories');
const authorRoutes = require('./routes/authors');
const publisherRoutes = require('./routes/publishers');
const loanRoutes = require('./routes/loans');
const reservationRoutes = require('./routes/reservations');
const fineRoutes = require('./routes/fines');
const announcementRoutes = require('./routes/announcements');
const settingsRoutes = require('./routes/settings');
const dashboardRoutes = require('./routes/dashboard');
const uploadRoutes = require('./routes/upload');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request & Response Logger
app.use((req, res, next) => {
  const originalJson = res.json;
  res.json = function(body) {
    console.log(`[API RESPONSE] ${req.method} ${req.originalUrl} - Status: ${res.statusCode} - Body:`, JSON.stringify(body));
    return originalJson.call(this, body);
  };
  console.log(`[API REQUEST] ${req.method} ${req.originalUrl} - Auth Header: ${req.headers['authorization']}`);
  next();
});

// Serve uploaded book covers statically
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Test route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Lexora API Server is running 🚀',
    version: '1.0.0'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/publishers', publisherRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/fines', fineRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/upload', uploadRoutes);

// Error handler (must be last)
app.use(errorHandler);

// Start server
const startServer = async () => {
  await testConnection();
  app.listen(PORT, () => {
    console.log(`🚀 Lexora API Server running on http://localhost:${PORT}`);
    console.log(`📚 API Base URL: http://localhost:${PORT}/api`);
  });
};

startServer();
