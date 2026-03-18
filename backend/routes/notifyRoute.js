import express from 'express';
import Notification from '../models/Notification.js';
import Vehicle from '../models/Vehicle.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/notify/:qrId
// @desc    Send notification to vehicle owner
// @access  Public
router.post('/:qrId', async (req, res) => {
  try {
    const { message } = req.body;
    const vehicle = await Vehicle.findOne({ qrId: req.params.qrId });
    
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    const notification = await Notification.create({
      vehicleId: vehicle._id,
      message
    });

    // In a real app, this is where you would send an SMS/Push Notification
    // to the owner using vehicle.ownerId.
    console.log(`[Mock SMS] Sending to Owner of vehicle ${vehicle.vehicleInfo.plateNumber}: ${message}`);

    res.status(201).json({ message: 'Notification sent successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/notify/my
// @desc    Get all notifications for logged in user's vehicles
// @access  Private
router.get('/my', protect, async (req, res) => {
  try {
    // Find all vehicles owned by user
    const vehicles = await Vehicle.find({ ownerId: req.user._id });
    const vehicleIds = vehicles.map(v => v._id);

    // Find notifications for those vehicles
    const notifications = await Notification.find({ vehicleId: { $in: vehicleIds } })
      .sort({ createdAt: -1 })
      .populate('vehicleId', 'vehicleInfo qrId');
      
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
