const express = require("express");

const router = express.Router();


const auth =
require("../middlewares/authMiddleware");


const role =
require("../middlewares/roleMiddleware");



const {

  createComplaint,

  getAllComplaints,

  updateComplaintStatus

} = require("../controllers/complaintController");




// User creates complaint

router.post(
  "/",
  auth,
  createComplaint
);





// Admin views all complaints

router.get(
  "/",
  auth,
  role("admin"),
  getAllComplaints
);





// Admin updates complaint status

router.patch(
  "/:id",
  auth,
  role("admin"),
  updateComplaintStatus
);



module.exports = router;