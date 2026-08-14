const express = require("express");

const router = express.Router();

const auth =
require("../middlewares/authMiddleware");

const role =
require("../middlewares/roleMiddleware");


const {
  getDashboardStats
}
=
require("../controllers/adminAnalyticsController");


const {
  getUsers
}
=
require("../controllers/adminUserController");


const {
  getAllCareNotes
}
=
require("../controllers/adminCareNoteController");


const {
  getPatients
}
=
require("../controllers/adminPatientController");




// Dashboard statistics
router.get(
  "/dashboard",
  auth,
  role("admin"),
  getDashboardStats
);




// All users
router.get(
  "/users",
  auth,
  role("admin"),
  getUsers
);




// All patients
router.get(
  "/patients",
  auth,
  role("admin"),
  getPatients
);




// All care notes
router.get(
  "/care-notes",
  auth,
  role("admin"),
  getAllCareNotes
);



module.exports = router;