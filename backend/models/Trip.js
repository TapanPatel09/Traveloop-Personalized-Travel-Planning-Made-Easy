const mongoose = require('mongoose');

const tripSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    name: {
      type: String,
      required: [true, 'Please add a trip name'],
    },
    startDate: {
      type: Date,
      required: [true, 'Please add a start date'],
    },
    endDate: {
      type: Date,
      required: [true, 'Please add an end date'],
    },
    description: {
      type: String,
    },
    coverPhoto: {
      type: String, // URL to image
    },
    status: {
      type: String,
      enum: ['upcoming', 'ongoing', 'completed'],
      default: 'upcoming',
    },
    destinations: [{
      city: { type: String, required: true },
      startDate: { type: Date },
      endDate: { type: Date },
      activities: [{
        name: { type: String, required: true },
        time: { type: String },
        cost: { type: Number }
      }]
    }]
  },
  {
    timestamps: true,
  }
);

const Trip = mongoose.model('Trip', tripSchema);
module.exports = Trip;
