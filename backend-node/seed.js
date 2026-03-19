const bcrypt = require('bcryptjs');
const { sequelize, User } = require('./models');

const seedUsers = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connected to database. Seeding...');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create Admin
    await User.findOrCreate({
      where: { email: 'admin@citisevak.in' },
      defaults: {
        name: 'Admin User',
        email: 'admin@citisevak.in',
        password: hashedPassword,
        phone: '1234567890',
        district: 'Ahmedabad',
        role: 2 // Admin
      }
    });

    // Create Authority (Zone Head)
    await User.findOrCreate({
      where: { email: 'authority@citisevak.in' },
      defaults: {
        name: 'Zone Head Patel',
        email: 'authority@citisevak.in',
        password: hashedPassword,
        phone: '9876543210',
        district: 'Vadodara',
        role: 1 // Authority
      }
    });

    // Create Citizen
    await User.findOrCreate({
      where: { email: 'citizen@citisevak.in' },
      defaults: {
        name: 'Common Citizen',
        email: 'citizen@citisevak.in',
        password: hashedPassword,
        phone: '5554443333',
        district: 'Surat',
        role: 0 // Citizen
      }
    });

    console.log('\n✅ Successfully seeded users!');
    console.log('--- ADMIN ---');
    console.log('Email: admin@citisevak.in / Password: password123');
    console.log('--- AUTHORITY ---');
    console.log('Email: authority@citisevak.in / Password: password123');
    console.log('--- CITIZEN ---');
    console.log('Email: citizen@citisevak.in / Password: password123\n');
    
    process.exit(0);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      console.log('The admin user already exists!');
    } else {
      console.error('Error seeding data:', error);
    }
    process.exit(1);
  }
};

seedUsers();
