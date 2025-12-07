const User = require('../models/User');

const seedAdmin = async () => {
  try {
    const adminEmail = 'admin@mygoceylon.lk';
    
    // Check if admin already exists
    const adminExists = await User.findOne({ email: adminEmail });

    if (!adminExists) {
      await User.create({
        name: 'Super Admin',
        email: adminEmail,
        password: '123456', // Will be hashed by the Model pre-save hook
        role: 'admin'
      });
      console.log('👑 Admin Account Seeded: admin@mygoceylon.lk / 123456');
    } else {
      // Optional: console.log('Admin account already exists.');
    }
  } catch (error) {
    console.error(`❌ Admin Seeding Failed: ${error.message}`);
  }
};

module.exports = seedAdmin;