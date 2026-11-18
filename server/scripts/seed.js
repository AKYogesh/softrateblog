const dotenv = require('dotenv');
dotenv.config();

const { connectDB, disconnectDB } = require('../config/db');
const { seedDatabase } = require('./seedData');

(async () => {
  try {
    await connectDB();
    await seedDatabase();
    await disconnectDB();
    console.log('[Seed CLI] Seeding process exited cleanly.');
    process.exit(0);
  } catch (err) {
    console.error('[Seed CLI] Error:', err);
    process.exit(1);
  }
})();
