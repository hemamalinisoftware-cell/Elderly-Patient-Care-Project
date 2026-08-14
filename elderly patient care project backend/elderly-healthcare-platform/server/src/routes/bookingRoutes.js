const express=require("express");

const router=express.Router();


const auth =
require("../middlewares/authMiddleware");


const role =
require("../middlewares/roleMiddleware");



const {

createBooking,

getMyBookings,

getHistory,

getAssignedBookings,

updateBookingStatus,

getAllBookings,

getCompletedBookings

}=require("../controllers/bookingController");





// USER CREATE BOOKING

router.post(
"/",
auth,
role("user"),
createBooking
);





// USER BOOKINGS

router.get(
"/my",
auth,
role("user"),
getMyBookings
);





// USER SERVICE HISTORY

router.get(
"/history",
auth,
role("user"),
getHistory
);





// USER COMPLETED BOOKINGS

router.get(
"/completed",
auth,
role("user"),
getCompletedBookings
);





// CAREGIVER BOOKINGS

router.get(
"/assigned",
auth,
role("caregiver"),
getAssignedBookings
);





// CAREGIVER UPDATE STATUS

router.patch(
"/:id",
auth,
role("caregiver"),
updateBookingStatus
);





// ADMIN BOOKINGS

router.get(
"/",
auth,
role("admin"),
getAllBookings
);



module.exports=router;