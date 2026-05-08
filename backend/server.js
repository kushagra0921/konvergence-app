require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const { authLimiter } = require('./middleware/rateLimiter');

const authRoutes = require('./routes/authRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Security HTTP Headers
app.use(helmet());

// CORS Configuration - allow only specific origins in production
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Payload size limit
app.use(express.json({ limit: '10kb' }));

// Apply rate limiters to specific routes
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/feedback', feedbackRoutes);

// Generic Error Handling (hides internal errors from users)
app.use((err, req, res, next) => {
  console.error('[SERVER ERROR]:', err);
  // Send generic response to client
  res.status(500).json({ message: 'Something went wrong. Please try again later.' });
});

// Database Connection and Server Startup
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error("Mongo connection error:", err);
  });
