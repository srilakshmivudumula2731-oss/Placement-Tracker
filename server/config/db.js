const mongoose = require('mongoose');

/**
 * Establishes a connection to MongoDB using Mongoose.
 * Reads the connection string from MONGODB_URI or falls back to the provided URI.
 */
const connectDB = async (mongoUri = process.env.MONGODB_URI) => {
  if (!mongoUri) {
    throw new Error(
      'MONGODB_URI is not defined. Please configure it in server/.env.'
    );
  }

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${conn.connection.host} (${conn.connection.name})`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;
