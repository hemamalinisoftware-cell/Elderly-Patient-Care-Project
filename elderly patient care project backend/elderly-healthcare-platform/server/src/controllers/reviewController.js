const Review = require("../models/Review");
const Booking = require("../models/Booking");
const Caregiver = require("../models/Caregiver");

// CREATE REVIEW
const createReview = async (req, res) => {
  try {
    const { bookingId, rating, review } = req.body;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (booking.userId.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not your booking",
      });
    }

    if (booking.status !== "completed") {
      return res.status(400).json({
        message: "Only completed bookings can be reviewed",
      });
    }

    const alreadyReviewed = await Review.findOne({
      bookingId,
    });

    if (alreadyReviewed) {
      return res.status(400).json({
        message: "Review already submitted",
      });
    }

    const newReview = await Review.create({
      bookingId,
      userId: req.user.id,
      caregiverId: booking.caregiverId,
      rating: Number(rating),
      review,
    });

    const reviews = await Review.find({
      caregiverId: booking.caregiverId,
    });

    const totalRating = reviews.reduce(
      (sum, item) => sum + item.rating,
      0
    );

    const averageRating =
      reviews.length > 0
        ? Number((totalRating / reviews.length).toFixed(1))
        : 0;

    await Caregiver.findByIdAndUpdate(
      booking.caregiverId,
      {
        rating: averageRating,
        totalReviews: reviews.length,
      },
      {
        new: true,
      }
    );

    res.status(201).json({
      message: "Review submitted successfully",
      review: newReview,
    });
  } catch (error) {
    console.error("Create review error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET CAREGIVER REVIEWS
const getCaregiverReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      caregiverId: req.params.caregiverId,
    })
      .populate("userId", "name email role")
      .populate("bookingId")
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    console.error("Get caregiver reviews error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createReview,
  getCaregiverReviews,
};