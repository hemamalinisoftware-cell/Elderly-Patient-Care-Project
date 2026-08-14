const CareNote = require("../models/CareNote");
const Booking = require("../models/Booking");
const Caregiver = require("../models/Caregiver");

// Create Care Note
const createCareNote = async (req, res) => {
  try {
    const caregiver = await Caregiver.findOne({
      userId: req.user.id,
    });

    if (!caregiver) {
      return res.status(404).json({
        message: "Caregiver not found",
      });
    }

    const booking = await Booking.findById(req.body.bookingId);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (
      booking.caregiverId.toString() !== caregiver._id.toString()
    ) {
      return res.status(403).json({
        message: "You are not assigned to this booking",
      });
    }

    const careNote = await CareNote.create({
      bookingId: booking._id,
      caregiverId: caregiver._id,
      notes: req.body.notes,
      healthObservations: req.body.healthObservations,
    });

    res.status(201).json(careNote);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Care Notes By Booking
const getCareNotesByBooking = async (req, res) => {
  try {
    const careNotes = await CareNote.find({
      bookingId: req.params.bookingId,
    })
      .populate("bookingId")
      .populate("caregiverId");

    res.status(200).json(careNotes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get My Care Notes
const getMyCareNotes = async (req, res) => {
  try {
    const caregiver = await Caregiver.findOne({
      userId: req.user.id,
    });

    if (!caregiver) {
      return res.status(404).json({
        message: "Caregiver not found",
      });
    }

    const careNotes = await CareNote.find({
      caregiverId: caregiver._id,
    })
      .populate("bookingId")
      .populate("caregiverId");

    res.status(200).json(careNotes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createCareNote,
  getCareNotesByBooking,
  getMyCareNotes,
};