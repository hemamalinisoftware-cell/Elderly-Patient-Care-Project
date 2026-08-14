const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

const {
  getCaregivers,
  getAllCaregiversAdmin,
  registerCaregiver,
  verifyCaregiver,
  updateAvailability,
  updateAreas,
  getEarnings,
  getProfile
} = require("../controllers/caregiverController");


// USER - VIEW CAREGIVERS
router.get(
  "/",
  auth,
  getCaregivers
);


// CAREGIVER PROFILE
router.get(
  "/profile",
  auth,
  role("caregiver"),
  getProfile
);


// ADMIN - ALL CAREGIVERS
router.get(
  "/admin/all",
  auth,
  role("admin"),
  getAllCaregiversAdmin
);


// CAREGIVER REGISTER
router.post(
  "/register",
  auth,
  registerCaregiver
);


// ADMIN VERIFY CAREGIVER
router.patch(
  "/verify/:id",
  auth,
  role("admin"),
  verifyCaregiver
);


// CAREGIVER UPDATE AVAILABILITY
router.patch(
  "/availability/:id",
  auth,
  role("caregiver"),
  updateAvailability
);


// CAREGIVER UPDATE AREAS
router.patch(
  "/areas/:id",
  auth,
  role("caregiver"),
  updateAreas
);


// CAREGIVER EARNINGS
router.get(
  "/earnings/:id",
  auth,
  role("caregiver"),
  getEarnings
);


module.exports = router;