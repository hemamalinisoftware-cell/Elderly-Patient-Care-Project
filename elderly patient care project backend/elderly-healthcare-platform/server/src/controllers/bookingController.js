const Booking = require("../models/Booking");
const Caregiver = require("../models/Caregiver");
const Notification = require("../models/Notification");
const Payment = require("../models/Payment");

// GET USER ID
const getUserId = (req) => req.user?.id || req.user?._id;

// =====================================
// CREATE BOOKING
// =====================================
const createBooking = async (req, res) => {
  try {
    const {
      patientId,
      caregiverId,
      serviceId,
      date,
      bookingType,
      amount
    } = req.body;

    if (!patientId || !caregiverId || !serviceId) {
      return res.status(400).json({
        message: "Caregiver, patient, and service are required"
      });
    }

    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({
        message: "User not authenticated"
      });
    }

    const booking = await Booking.create({
      userId,
      patientId,
      caregiverId,
      serviceId,
      date,
      bookingType,
      amount,
      status: "pending"
    });

    const payment = await Payment.create({
      bookingId: booking._id,
      patientId,
      caregiverId,
      totalAmount: amount || 0,
      caregiverPayout: (amount || 0) * 0.8,
      adminCommission: (amount || 0) * 0.2,
      paymentStatus: "pending",
      workStatus: "pending",
      adminPayoutStatus: "held_in_escrow"
    });

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking,
      paymentId: payment._id
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    return res.status(500).json({
      message: error.message
    });
  }
};

// =====================================
// USER BOOKINGS
// =====================================
const getMyBookings = async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const bookings = await Booking.find({ userId })
      .populate("caregiverId")
      .populate("serviceId")
      .populate("patientId")
      .sort({ createdAt: -1 });

    // Fetch all related payments in a single query instead of querying inside a loop
    const bookingIds = bookings.map((b) => b._id);
    const payments = await Payment.find({ bookingId: { $in: bookingIds } });

    // Map payments to their respective bookings
    const paymentMap = new Map(
      payments.map((p) => [p.bookingId.toString(), p])
    );

    const data = bookings.map((b) => {
      const payment = paymentMap.get(b._id.toString());
      return {
        ...b.toObject(),
        paymentId: payment?._id || null,
        paymentStatus: payment?.paymentStatus || "pending"
      };
    });

    return res.json(data);
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// =====================================
// UPDATE BOOKING STATUS
// =====================================
const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    booking.status = req.body.status;
    await booking.save();

    // Notify user
    await Notification.create({
      userId: booking.userId,
      message: `Booking status changed to ${booking.status}`,
      type: "booking",
      read: false
    });

    // When completed, update payment work status
    if (booking.status === "completed") {
      const payment = await Payment.findOne({ bookingId: booking._id });
      if (payment) {
        payment.workStatus = "completed";
        await payment.save();
      }
    }

    return res.json({
      message: "Booking status updated",
      booking
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// =====================================
// CAREGIVER BOOKINGS
// =====================================
const getAssignedBookings = async (req, res) => {
  try {
    const userId = getUserId(req);
    const caregiver = await Caregiver.findOne({ userId });

    if (!caregiver) {
      return res.status(404).json({
        message: "Caregiver profile not found"
      });
    }

    const bookings = await Booking.find({ caregiverId: caregiver._id })
      .populate("patientId")
      .populate("serviceId")
      .sort({ createdAt: -1 });

    return res.json(bookings);
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// =====================================
// HISTORY & COMPLETED BOOKINGS
// =====================================
const getHistory = async (req, res) => {
  try {
    const userId = getUserId(req);
    const bookings = await Booking.find({
      userId,
      status: "completed"
    })
      .populate("caregiverId")
      .populate("serviceId")
      .populate("patientId")
      .sort({ createdAt: -1 });

    return res.json(bookings);
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

const getCompletedBookings = async (req, res) => {
  return getHistory(req, res);
};

// =====================================
// ADMIN ALL BOOKINGS
// =====================================
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("userId")
      .populate("caregiverId")
      .populate("patientId")
      .populate("serviceId")
      .sort({ createdAt: -1 });

    return res.json(bookings);
  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getHistory,
  getCompletedBookings,
  getAssignedBookings,
  updateBookingStatus,
  getAllBookings
};