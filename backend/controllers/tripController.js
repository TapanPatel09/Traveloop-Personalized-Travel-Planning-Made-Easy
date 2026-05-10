const Trip = require('../models/Trip');

// @desc    Get user trips
// @route   GET /api/trips
// @access  Private
const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ user: req.user.id }).sort({ startDate: 1 });
    res.status(200).json(trips);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Create new trip
// @route   POST /api/trips
// @access  Private
const createTrip = async (req, res) => {
  try {
    const { name, startDate, endDate, description, coverPhoto, destinations } = req.body;

    if (!name || !startDate || !endDate) {
      res.status(400);
      throw new Error('Please add all required text fields');
    }

    const trip = await Trip.create({
      user: req.user.id,
      name,
      startDate,
      endDate,
      description,
      coverPhoto,
      destinations,
      status: new Date(startDate) > new Date() ? 'upcoming' : 'ongoing'
    });

    res.status(201).json(trip);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
// @desc    Get trip by ID
// @route   GET /api/trips/:id
// @access  Private
const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      res.status(404);
      throw new Error('Trip not found');
    }

    if (trip.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized');
    }

    res.status(200).json(trip);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete trip
// @route   DELETE /api/trips/:id
// @access  Private
const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      res.status(404);
      throw new Error('Trip not found');
    }

    if (trip.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized');
    }

    await trip.deleteOne();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
module.exports = {
  getTrips,
  createTrip,
  getTripById,
  deleteTrip,
};
