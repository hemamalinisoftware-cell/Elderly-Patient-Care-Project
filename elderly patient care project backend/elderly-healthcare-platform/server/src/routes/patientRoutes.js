const express = require("express");
const router = express.Router();

const auth = require("../middlewares/authMiddleware");


const {
  createPatient,
  getMyPatients,
  getPatientById,
  updatePatient,
  deletePatient
} = require("../controllers/patientController");



// GET USER PATIENTS
router.get(
  "/my",
  auth,
  getMyPatients
);



// CREATE PATIENT
router.post(
  "/",
  auth,
  createPatient
);



// GET ALL USER PATIENTS
router.get(
  "/",
  auth,
  getMyPatients
);



// GET SINGLE PATIENT
router.get(
  "/:id",
  auth,
  getPatientById
);



// UPDATE PATIENT
router.put(
  "/:id",
  auth,
  updatePatient
);



// DELETE PATIENT
router.delete(
  "/:id",
  auth,
  deletePatient
);


module.exports = router;