const express = require('express');
const mongoose = require('mongoose');
const Itinerary = require('../models/Itinerary');
const { protect, ensureApproved } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication and approval
router.use(protect);
router.use(ensureApproved);

// Get itineraries (own or shared with user)
router.get('/', async (req, res) => {
  try {
    let query = {
      $or: [{ creator: req.user.id }, { sharedWith: req.user.id }]
    };

    // Filters
    if (req.query.destination) {
      query.destination = { $regex: req.query.destination, $options: 'i' };
    }
    if (req.query.startDate) {
      query.startDate = { $gte: new Date(req.query.startDate) };
    }
    if (req.query.endDate) {
      query.endDate = { $lte: new Date(req.query.endDate) };
    }
    if (req.query.activity) {
      query.activities = { $regex: req.query.activity, $options: 'i' };
    }

    const itineraries = await Itinerary.find(query)
      .populate('creator', 'name email')
      .populate('sharedWith', 'name email')
      .sort({ startDate: 1 });

    res.status(200).json({ success: true, count: itineraries.length, data: itineraries });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get single itinerary
router.get('/:id', async (req, res) => {
  try {
    const itinerary = await Itinerary.findById(req.params.id)
      .populate('creator', 'name email')
      .populate('sharedWith', 'name email');

    if (!itinerary) {
      return res.status(404).json({ success: false, message: 'Itinerary not found' });
    }

    // Ensure user has access
    if (itinerary.creator._id.toString() !== req.user.id && !itinerary.sharedWith.some(u => u._id.toString() === req.user.id)) {
      return res.status(403).json({ success: false, message: 'Not authorized to access this itinerary' });
    }

    res.status(200).json({ success: true, data: itinerary });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create itinerary
router.post('/', async (req, res) => {
  try {
    req.body.creator = req.user.id;
    const itinerary = await Itinerary.create(req.body);
    res.status(201).json({ success: true, data: itinerary });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Share itinerary
router.put('/:id/share', async (req, res) => {
  try {
    const { userId } = req.body; // Array of user IDs or single ID

    if (!userId) {
      return res.status(400).json({ success: false, message: 'Please provide user ID(s) to share with' });
    }

    let itinerary = await Itinerary.findById(req.params.id);

    if (!itinerary) {
      return res.status(404).json({ success: false, message: 'Itinerary not found' });
    }

    // Only creator can share
    if (itinerary.creator.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to share this itinerary' });
    }

    const userIdsArray = Array.isArray(userId) ? userId : [userId];
    
    // Add unique userIds
    userIdsArray.forEach(id => {
      if (!itinerary.sharedWith.includes(id)) {
        itinerary.sharedWith.push(id);
      }
    });

    await itinerary.save();
    
    itinerary = await Itinerary.findById(req.params.id).populate('sharedWith', 'name email');

    res.status(200).json({ success: true, data: itinerary });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
