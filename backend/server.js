// ========================================
// MAIN SERVER FILE
// Pet Care and Animal Rescue Support Platform
// Author: Sachhist Rajdeep Bedwal (Ricky)
// ========================================
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const http = require('http');
const { testConnection } = require('./config/database');
const { errorHandler } = require('./middleware/errorHandler.middleware');
const { apiLimiter } = require('./middleware/rateLimit.middleware');

const app = express();
const server = http.createServer(app);

// ========================================
// MIDDLEWARE
// ========================================
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:3000',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin) || origin.startsWith('http://localhost:')) {
      return callback(null, true);
    }
    return callback(new Error('CORS policy block: Origin not allowed.'));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/api', apiLimiter);

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ========================================
// SOCKET.IO SETUP
// ========================================
let io;
try {
  const { Server } = require('socket.io');
  io = new Server(server, {
    cors: { origin: process.env.FRONTEND_URL || 'http://localhost:5173', methods: ['GET', 'POST'] }
  });
  io.on('connection', (socket) => {
    console.log('🔌 Socket connected:', socket.id);
    socket.on('join_room', (room) => socket.join(room));
    socket.on('rescue_update', (data) => io.to('rescues').emit('rescue_updated', data));
    socket.on('disconnect', () => console.log('🔌 Socket disconnected:', socket.id));
  });
  app.set('io', io);
} catch (e) {
  console.log('Socket.io not available, running without real-time features');
}

// ========================================
// API ROUTES
// ========================================
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/pets', require('./routes/pet.routes'));
app.use('/api/rescue', require('./routes/rescue.routes'));
app.use('/api/adoptions', require('./routes/adoption.routes'));
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/donations', require('./routes/donation.routes'));
app.use('/api/lost-found', require('./routes/lostfound.routes'));
app.use('/api/analytics', require('./routes/analytics.routes'));
app.use('/api/content', require('./routes/content.routes'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'PawSafe API is running!', timestamp: new Date().toISOString() });
});

// ========================================
// ERROR HANDLING
// ========================================
app.use((req, res) => res.status(404).json({ success: false, error: 'Route not found.' }));
app.use(errorHandler);

// ========================================
// START SERVER
// ========================================
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  const dbConnected = await testConnection();
  if (!dbConnected) {
    console.log('⚠️ Starting without database. Make sure XAMPP MySQL is running.');
  }
  server.listen(PORT, () => {
    console.log(`\n🚀 PawSafe API Server running on port ${PORT}`);
    console.log(`📡 API: http://localhost:${PORT}/api`);
    console.log(`🏥 Health: http://localhost:${PORT}/api/health`);
    console.log(`🌐 Frontend: ${process.env.FRONTEND_URL}\n`);
  });
};

startServer();

module.exports = { app, server };
