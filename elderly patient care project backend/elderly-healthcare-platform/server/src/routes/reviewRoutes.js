const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

const {
  createReview,
  getCaregiverReviews,
} = require("../controllers/reviewController");

router.post(
  "/",
  auth,
  role("user"),
  createReview
);

router.get(
  "/:caregiverId",
  getCaregiverReviews
);

module.exports = router;