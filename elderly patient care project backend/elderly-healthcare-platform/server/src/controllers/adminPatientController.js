const Patient = require("../models/Patient");


const getPatients = async (req, res) => {

  try {

    const patients = await Patient.find()
      .populate("userId", "name email role")
      .sort({
        createdAt: -1
      });


    res.status(200).json({
      patients
    });


  } catch (error) {

    console.error(
      "Admin patient fetch error:",
      error.message
    );


    res.status(500).json({
      message: error.message
    });

  }

};


module.exports = {
  getPatients
};