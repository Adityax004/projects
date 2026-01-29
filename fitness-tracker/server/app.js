const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const errorMiddleware = require('./src/middleware/errorMiddleware');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Rate Limiting (Global basic limit)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Routes
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/users', require('./src/routes/userRoutes'));
app.use('/api/workouts', require('./src/routes/workoutRoutes'));
app.use('/api/exercise-logs', require('./src/routes/exerciseLogRoutes'));
app.use('/api/activity', require('./src/routes/activityRoutes'));
app.use('/api/admin', require('./src/routes/adminRoutes'));

// Root Endpoint
app.get('/', (req, res) => {
  res.send('Fitness Tracker API is running...');
});

// Error Handling Middleware
app.use(errorMiddleware);

module.exports = app;
