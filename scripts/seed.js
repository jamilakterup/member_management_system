const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/district-portal';

// Define models
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  photo: String,
  address: String,
  role: String,
  adminLevel: String,
  parentId: mongoose.Schema.Types.ObjectId,
  password: String,
  status: String,
}, { timestamps: true });

const locationSchema = new mongoose.Schema({
  name: String,
  type: String,
  parentId: mongoose.Schema.Types.ObjectId,
  adminId: mongoose.Schema.Types.ObjectId,
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Location = mongoose.model('Location', locationSchema);

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Location.deleteMany({});

    // Create District Admin
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    const districtAdmin = await User.create({
      name: 'District Admin',
      email: 'admin@example.com',
      phone: '+8801700000000',
      address: 'District Office, Dhaka',
      role: 'admin',
      adminLevel: 'district',
      password: hashedPassword,
      status: 'active',
    });

    console.log('✓ Created District Admin');
    console.log('  Email: admin@example.com');
    console.log('  Password: Admin@123');

    // Create Sample District
    const district = await Location.create({
      name: 'Dhaka District',
      type: 'district',
      adminId: districtAdmin._id,
    });

    // Create Upazila Admins
    const upazilaAdmin1 = await User.create({
      name: 'Upazila Admin 1',
      email: 'upazila1@example.com',
      phone: '+8801700000001',
      address: 'Upazila Office, Dhanmondi',
      role: 'admin',
      adminLevel: 'upazila',
      parentId: districtAdmin._id,
      password: hashedPassword,
      status: 'active',
    });

    const upazila1 = await Location.create({
      name: 'Dhanmondi Upazila',
      type: 'upazila',
      parentId: district._id,
      adminId: upazilaAdmin1._id,
    });

    // Create Union Admins
    const unionAdmin1 = await User.create({
      name: 'Union Admin 1',
      email: 'union1@example.com',
      phone: '+8801700000002',
      address: 'Union Office, Bashundhara',
      role: 'admin',
      adminLevel: 'union',
      parentId: upazilaAdmin1._id,
      password: hashedPassword,
      status: 'active',
    });

    const union1 = await Location.create({
      name: 'Bashundhara Union',
      type: 'union',
      parentId: upazila1._id,
      adminId: unionAdmin1._id,
    });

    console.log('✓ Created Upazila and Union hierarchy');
    console.log('  Upazila Admin: upazila1@example.com');
    console.log('  Union Admin: union1@example.com');

    console.log('\n✓ Database seeded successfully!');
    console.log('\nYou can now login with:');
    console.log('  Email: admin@example.com');
    console.log('  Password: Admin@123');

    await mongoose.disconnect();
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();
