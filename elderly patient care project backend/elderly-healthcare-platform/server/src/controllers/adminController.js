const User = require("../models/User");
const Patient = require("../models/Patient");


// GET ALL USERS
const getUsers = async (req, res) => {
  try {

    const users = await User.find()
      .select("-password")
      .sort({
        createdAt: -1
      });


    res.status(200).json(users);


  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};



// GET ALL PATIENTS FOR ADMIN DASHBOARD
const getPatients = async (req, res) => {

  try {

    const patients = await Patient.find()
      .populate("userId", "name email role")
      .sort({
        createdAt: -1
      });


    res.status(200).json(patients);


  } catch (error) {

    console.error(
      "Patient fetch error:",
      error.message
    );


    res.status(500).json({
      message: error.message,
    });

  }

};



module.exports = {
  getUsers,
  getPatients,
};