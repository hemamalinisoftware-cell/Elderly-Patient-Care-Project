const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
{
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true,
  },

  caregiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Caregiver",
    required: true,
  },

  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    required: true,
  },

  date: {
    type: Date,
    required: true,
  },

  bookingType: {
    type: String,
    enum: [
      "hourly",
      "daily",
      "long-term"
    ],
    default: "hourly",
  },

  amount: {
    type: Number,
    default: 0,
    min: 0,
  },

  status: {
    type: String,
    enum: [
      "pending",
      "accepted",
      "rejected",
      "completed"
    ],
    default: "pending",
  }

},
{
  timestamps:true
});


module.exports = mongoose.model(
  "Booking",
  bookingSchema
);