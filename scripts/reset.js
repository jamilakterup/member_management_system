const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/district-portal';

async function resetDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get all collections
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();

    console.log(`Found ${collections.length} collections`);
    console.log('Clearing all data...\n');

    // Drop all collections
    for (const collection of collections) {
      await db.dropCollection(collection.name);
      console.log(`✓ Dropped collection: ${collection.name}`);
    }

    console.log('\n✅ Database reset successfully!');
    console.log('\nRun "node scripts/seed.js" to populate demo data');

    await mongoose.disconnect();
  } catch (error) {
    console.error('Reset error:', error);
    process.exit(1);
  }
}

// Confirm before resetting
const args = process.argv.slice(2);
if (args.includes('--confirm')) {
  resetDatabase();
} else {
  console.log('⚠️  WARNING: This will delete all data from the database!');
  console.log('\nTo confirm reset, run:');
  console.log('  node scripts/reset.js --confirm\n');
  process.exit(0);
}
