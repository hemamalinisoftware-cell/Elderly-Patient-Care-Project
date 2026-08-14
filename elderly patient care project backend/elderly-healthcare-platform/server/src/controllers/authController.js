const User = require("../models/User");
const Caregiver = require("../models/Caregiver");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");



// REGISTER

const register = async (req, res) => {

  try {


    const {
      name,
      email,
      phone,
      password,
      role
    } = req.body;



    if (
      !name ||
      !email ||
      !phone ||
      !password
    ) {

      return res.status(400).json({

        message: "All fields are required"

      });

    }



    // ROLE CHECK

    if (
      role !== "user" &&
      role !== "caregiver" &&
      role !== "admin"
    ) {

      return res.status(400).json({

        message: "Invalid role"

      });

    }



    const exists = await User.findOne({
      email
    });


    if (exists) {

      return res.status(400).json({

        message: "Email already exists"

      });

    }



    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );




    const user = await User.create({

      name,

      email,

      phone,

      password: hashedPassword,

      role

    });






    // CREATE CAREGIVER PROFILE

    if (role === "caregiver") {


      await Caregiver.create({

        userId: user._id,

        name: name,

        specialization: "General Care",

        qualification: "Certified Caregiver",

        experience: 0,

        verified: false,

        availability: true

      });


    }





    res.status(201).json({

      message: "Registered successfully",

      user

    });



  }
  catch (error) {


    console.log(error);


    res.status(500).json({

      message: error.message

    });


  }

};








// LOGIN

const login = async (req, res) => {


  try {


    const {
      email,
      password
    } = req.body;




    const user = await User.findOne({
      email
    });



    if (!user) {

      return res.status(400).json({

        message: "Invalid email"

      });

    }





    const match =
      await bcrypt.compare(
        password,
        user.password
      );



    if (!match) {

      return res.status(400).json({

        message: "Invalid password"

      });

    }




    res.json({

      _id: user._id,

      name: user.name,

      email: user.email,

      phone: user.phone,

      role: user.role,

      token: generateToken(
        user._id,
        user.role
      )

    });




  }
  catch (error) {


    res.status(500).json({

      message: error.message

    });


  }


};







module.exports = {

  register,

  login

};