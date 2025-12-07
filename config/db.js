const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // CRITICAL: Prevents DB crashes under sudden high load
      maxPoolSize: 10, 
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    // If DB fails, the API is useless. Exit to trigger restart/failover.
    process.exit(1); 
  }
};

module.exports = connectDB;