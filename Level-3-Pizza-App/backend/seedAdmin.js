require('dotenv').config();
const connectDB = require('./config/database');
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    await connectDB();
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@pizzahub.local';
    const adminPass = process.env.ADMIN_PASS || 'Admin@1234';

    let admin = await User.findOne({ email: adminEmail });
    if (admin) {
      console.log('Admin already exists:', adminEmail);
      console.log('If you need to reset the password, delete the user or update via DB.');
      process.exit(0);
    }

    admin = new User({
      name: 'Admin',
      email: adminEmail,
      password: adminPass,
      phone: '0000000000',
      role: 'admin'
    });

    await admin.save();

    console.log('✅ Admin user created');
    console.log('Email:', adminEmail);
    console.log('Password:', adminPass);
    console.log('Please store these credentials securely.');
    process.exit(0);
  } catch (err) {
    console.error('Failed to create admin:', err.message);
    process.exit(1);
  }
};

seedAdmin();
