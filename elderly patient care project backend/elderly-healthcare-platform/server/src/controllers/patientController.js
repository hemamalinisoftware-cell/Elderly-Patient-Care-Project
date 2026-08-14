const Patient = require("../models/Patient");

// Helper function to reliably get user ID from auth middleware
const getUserId = (req) => req.user?.id || req.user?._id;

// Create Patient
exports.createPatient = async (req, res) => {
  try {
    const userId = getUserId(req);

    if (!userId) {
      return res.status(401).json({ message: "User authentication required" });
    }

    const patient = await Patient.create({
      userId,
      ...req.body,
    });

    return res.status(201).json(patient);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get All Patients for Logged-In User
exports.getMyPatients = async (req, res) => {
  try {
    const userId = getUserId(req);

    const patients = await Patient.find({ userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json(patients);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get Single Patient by ID
exports.getPatientById = async (req, res) => {
  try {
    const userId = getUserId(req);

    const patient = await Patient.findOne({
      _id: req.params.id,
      userId,
    });

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    return res.status(200).json(patient);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Update Patient
exports.updatePatient = async (req, res) => {
  try {
    const userId = getUserId(req);

    const patient = await Patient.findOneAndUpdate(
      {
        _id: req.params.id,
        userId,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    return res.status(200).json(patient);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Delete Patient
exports.deletePatient = async (req, res) => {
  try {
    const userId = getUserId(req);

    const patient = await Patient.findOneAndDelete({
      _id: req.params.id,
      userId,
    });

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    return res.status(200).json({
      message: "Patient deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};