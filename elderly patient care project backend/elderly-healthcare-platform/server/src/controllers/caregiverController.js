const Caregiver = require("../models/Caregiver");

// USER - GET AVAILABLE CAREGIVERS
exports.getCaregivers = async (req, res) => {
  try {
    const caregivers = await Caregiver.find({
      verified: true,
      availability: true,
    }).populate("userId", "name email role");

    res.status(200).json(caregivers);
  } catch (error) {
    console.error("Get caregivers error:", error);
    res.status(500).json({ message: error.message });
  }
};

// CAREGIVER - REGISTER / UPDATE PROFILE
exports.registerCaregiver = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "User authentication required" });
    }

    const { name, specialization, qualification, experience, serviceAreas } = req.body;

    // Standardize serviceAreas array processing
    let formattedAreas = [];
    if (Array.isArray(serviceAreas)) {
      formattedAreas = serviceAreas.map((area) => String(area).trim()).filter(Boolean);
    } else if (typeof serviceAreas === "string" && serviceAreas.trim() !== "") {
      formattedAreas = serviceAreas.split(",").map((area) => area.trim()).filter(Boolean);
    }

    const caregiverData = {
      name,
      specialization,
      qualification,
      experience: Number(experience) || 0,
      serviceAreas: formattedAreas,
      verified: false, // Reset verification on profile update/create
      availability: true,
    };

    const existingCaregiver = await Caregiver.findOne({ userId: req.user.id });

    if (existingCaregiver) {
      const updatedCaregiver = await Caregiver.findByIdAndUpdate(
        existingCaregiver._id,
        caregiverData,
        { new: true, runValidators: true }
      );

      return res.status(200).json({
        message: "Profile updated. Wait for admin approval",
        caregiver: updatedCaregiver,
      });
    }

    const newCaregiver = await Caregiver.create({
      userId: req.user.id,
      ...caregiverData,
    });

    res.status(201).json({
      message: "Profile submitted. Wait for admin approval",
      caregiver: newCaregiver,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADMIN - GET ALL CAREGIVERS
exports.getAllCaregiversAdmin = async (req, res) => {
  try {
    const caregivers = await Caregiver.find()
      .populate("userId", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json(caregivers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADMIN - VERIFY CAREGIVER
exports.verifyCaregiver = async (req, res) => {
  try {
    const caregiver = await Caregiver.findByIdAndUpdate(
      req.params.id,
      { verified: true },
      { new: true, runValidators: true }
    );

    if (!caregiver) {
      return res.status(404).json({ message: "Caregiver not found" });
    }

    res.status(200).json(caregiver);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CAREGIVER - UPDATE AVAILABILITY
exports.updateAvailability = async (req, res) => {
  try {
    // SECURITY: Ensure the logged-in user owns the record being updated
    const caregiver = await Caregiver.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { availability: Boolean(req.body.availability) },
      { new: true, runValidators: true }
    );

    if (!caregiver) {
      return res.status(404).json({
        message: "Caregiver record not found or unauthorized to perform this action",
      });
    }

    res.status(200).json(caregiver);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CAREGIVER - UPDATE SERVICE AREAS
exports.updateAreas = async (req, res) => {
  try {
    let formattedAreas = [];
    const { serviceAreas } = req.body;

    if (Array.isArray(serviceAreas)) {
      formattedAreas = serviceAreas.map((area) => String(area).trim()).filter(Boolean);
    } else if (typeof serviceAreas === "string" && serviceAreas.trim() !== "") {
      formattedAreas = serviceAreas.split(",").map((area) => area.trim()).filter(Boolean);
    }

    // SECURITY: Ensure ownership check
    const caregiver = await Caregiver.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { serviceAreas: formattedAreas },
      { new: true, runValidators: true }
    );

    if (!caregiver) {
      return res.status(404).json({
        message: "Caregiver record not found or unauthorized to perform this action",
      });
    }

    res.status(200).json(caregiver);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CAREGIVER - GET EARNINGS
exports.getEarnings = async (req, res) => {
  try {
    // SECURITY: Limit retrieval to the logged-in caregiver's profile
    const caregiver = await Caregiver.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!caregiver) {
      return res.status(404).json({
        message: "Caregiver record not found or unauthorized to access earnings",
      });
    }

    res.status(200).json({
      earnings: caregiver.earnings || 0,
      history: caregiver.workHistory || [],
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CAREGIVER PROFILE
exports.getProfile = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "User authentication required" });
    }

    const caregiver = await Caregiver.findOne({ userId: req.user.id });

    if (!caregiver) {
      return res.status(404).json({ message: "Caregiver profile not found" });
    }

    res.status(200).json(caregiver);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};