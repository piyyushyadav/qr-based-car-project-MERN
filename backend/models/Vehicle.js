import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema({
  qrId: { type: String, required: true, unique: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vehicleInfo: {
    color: { type: String },
    model: { type: String },
    plateNumber: { type: String, required: true }
  }
}, { timestamps: true });

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
export default Vehicle;
