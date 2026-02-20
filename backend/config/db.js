const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`❌ MongoDB Error: ${error.message}`);
    console.log('\n📚 To fix this, you have 2 options:\n');
    console.log('1️⃣  Use MongoDB Atlas (Cloud - Recommended):');
    console.log('   - Go to https://www.mongodb.com/atlas');
    console.log('   - Create a free account');
    console.log('   - Create a cluster and get your connection string');
    console.log('   - Update MONGODB_URI in backend/.env\n');
    console.log('2️⃣  Install MongoDB locally:');
    console.log('   - Ubuntu: sudo apt install mongodb');
    console.log('   - Mac: brew install mongodb-community');
    console.log('   - Windows: Download from mongodb.com\n');
    return false;
  }
};

module.exports = connectDB;
