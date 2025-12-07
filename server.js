require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const connectDB = require('./config/db');
const seedAdmin = require('./utils/seeder'); // Import the seeder
const apiRoutes = require('./routes'); // The Router Hub

const authRoutes = require('./routes/authRoutes');

// Initialize App
const app = express();

// 1. Database Connection
connectDB().then(async () => {
  if (process.env.RUN_SEEDER === "true") {
    await seedAdmin();
  }
});


// 2. Security Middleware (Helmet)
// Sets various HTTP headers to prevent attacks like XSS, Clickjacking, etc.
app.use(helmet());

// 3. Performance Middleware (Compression)
// Gzips the response body. Crucial for RoadGuard LK during floods
// when mobile networks are congested/slow.
app.use(compression());

// 4. CORS Configuration
// Dynamically allow origins defined in .env
/* const allowedOrigins = process.env.ALLOWED_ORIGINS.split(','); */

app.use(cors(/* {
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true // Allow cookies/headers
} */));

// 5. Body Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 6. Mount API Routes
// All API requests will be prefixed with /api/v1
// Example: localhost:5000/api/v1/health
app.use('/api/v1', apiRoutes);

app.use('/auth', authRoutes);

// 7. Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Server Error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined 
  });
});

// 8. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});