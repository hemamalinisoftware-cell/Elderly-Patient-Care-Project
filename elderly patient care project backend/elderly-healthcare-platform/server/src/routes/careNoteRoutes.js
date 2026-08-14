const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

const {
  createCareNote,
  getCareNotesByBooking,
  getMyCareNotes,
} = require("../controllers/careNoteController");

router.post(
  "/",
  auth,
  role("caregiver"),
  createCareNote
);

router.get(
  "/booking/:bookingId",
  auth,
  getCareNotesByBooking
);

router.get(
  "/my",
  auth,
  role("caregiver"),
  getMyCareNotes
);

module.exports = router;