import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const checkDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/qrcar');
    console.log('Connected to DB');
    
    const users = await mongoose.connection.db.collection('users').find({}).toArray();
    console.log(`Found ${users.length} users:`);
    for (const u of users) {
      console.log(`Email: ${u.email}`);
    }

    const vehicles = await mongoose.connection.db.collection('vehicles').find({}).toArray();
    for (const v of vehicles) {
       console.log(`Vehicle ${v._id}: owner=${v.ownerId}, qrId=${v.qrId}, hasInfo=${!!v.vehicleInfo}`);
       if (v.vehicleInfo) {
         console.log(`info.plateNumber: ${v.vehicleInfo.plateNumber}`);
       }
    }
  } catch (error) {
    console.error('Error:', error);
  } finally {
    process.exit(0);
  }
};

checkDB();
