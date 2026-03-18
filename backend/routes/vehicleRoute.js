import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import Vehicle from '../models/Vehicle.js';
import User from '../models/User.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/vehicle/create
// @desc    Create a new vehicle & QR code id
// @access  Private
router.post('/create', protect, async (req, res) => {
  try {
    const { color, model, plateNumber } = req.body;
    
    // Generate a unique 6-character ID for the QR code
    const qrId = uuidv4().substring(0, 6).toUpperCase();
    
    const vehicle = await Vehicle.create({
      qrId,
      ownerId: req.user._id,
      vehicleInfo: { color, model, plateNumber }
    });

    // Add vehicle to user's vehicles array
    await User.findByIdAndUpdate(req.user._id, { $push: { vehicles: vehicle._id } });

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/vehicle/my
// @desc    Get all vehicles of logged in user
// @access  Private
router.get('/my', protect, async (req, res) => {
  try {
    const vehicles = await Vehicle.find({ ownerId: req.user._id });
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/vehicle/:qrId
// @desc    Get vehicle public info by qrId
// @access  Public
router.get('/:qrId', async (req, res) => {
  try {
    const vehicle = await Vehicle.findOne({ qrId: req.params.qrId });
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.json({
      qrId: vehicle.qrId,
      vehicleInfo: vehicle.vehicleInfo
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
