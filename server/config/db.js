const mongoose = require('mongoose');

let mongoMemoryServer = null;
let listenersRegistered = false;

const registerConnectionListeners = () => {
  if (listenersRegistered) return;
  listenersRegistered = true;

  mongoose.connection.on('connected', () => {
    console.log('[DB] Mongoose connection established.');
  });

  mongoose.connection.on('error', (err) => {
    console.error('[DB] Mongoose connection error:', err.message);
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[DB] Mongoose disconnected from MongoDB.');
  });

  mongoose.connection.on('reconnected', () => {
    console.log('[DB] Mongoose reconnected to MongoDB.');
  });
};

const getDBStatus = () => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };
  const readyState = mongoose.connection.readyState;
  return {
    connected: readyState === 1,
    state: states[readyState] || 'unknown',
    readyState,
    mode: process.env.MONGODB_URI ? 'configured_uri' : (mongoMemoryServer ? 'memory_server' : 'local_mongodb')
  };
};

const connectDB = async () => {
  registerConnectionListeners();

  try {
    const uri = process.env.MONGODB_URI;

    if (uri) {
      console.log(`[DB] Attempting connection to configured MONGODB_URI...`);
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      console.log(`[DB] Successfully connected to MongoDB Atlas / Remote Cluster.`);
      return;
    }

    if (process.env.NODE_ENV === 'production') {
      console.warn('[DB] WARNING: MONGODB_URI is not set in production mode. Falling back to local/embedded database.');
    }

    // Try default local MongoDB
    try {
      console.log(`[DB] Checking local MongoDB at mongodb://127.0.0.1:27017/techpulse...`);
      await mongoose.connect('mongodb://127.0.0.1:27017/techpulse', {
        serverSelectionTimeoutMS: 2000
      });
      console.log(`[DB] Connected to local MongoDB instance.`);
      return;
    } catch (localErr) {
      console.log(`[DB] Local MongoDB not running. Initializing embedded MongoMemoryServer...`);
    }

    // Fall back to MongoMemoryServer
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongoMemoryServer = await MongoMemoryServer.create();
    const memUri = mongoMemoryServer.getUri();
    console.log(`[DB] MongoMemoryServer spun up at: ${memUri}`);
    await mongoose.connect(memUri);
    console.log(`[DB] Successfully connected to embedded MongoDB!`);
  } catch (error) {
    console.error(`[DB] Error initializing MongoDB:`, error.message);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongoMemoryServer) {
    await mongoMemoryServer.stop();
    mongoMemoryServer = null;
  }
};

module.exports = { connectDB, disconnectDB, getDBStatus };
