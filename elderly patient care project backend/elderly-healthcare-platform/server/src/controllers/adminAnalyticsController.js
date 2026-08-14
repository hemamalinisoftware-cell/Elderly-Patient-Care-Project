const User = require("../models/User");
const Caregiver = require("../models/Caregiver");
const Booking = require("../models/Booking");
const Patient = require("../models/Patient");
const Review = require("../models/Review");
const Complaint = require("../models/Complaint");


const getDashboardStats = async(req,res)=>{

try{


const [

totalUsers,

totalPatients,

totalCaregivers,

verifiedCaregivers,

pendingCaregivers,

totalBookings,

pendingBookings,

acceptedBookings,

completedBookings,

totalReviews,

totalComplaints,

pendingComplaints


]=await Promise.all([


User.countDocuments(),


Patient.countDocuments(),


Caregiver.countDocuments(),


Caregiver.countDocuments({
verified:true
}),



Caregiver.countDocuments({
verified:false
}),



Booking.countDocuments(),



Booking.countDocuments({
status:"pending"
}),



Booking.countDocuments({
status:"accepted"
}),



Booking.countDocuments({
status:"completed"
}),



Review.countDocuments(),



Complaint.countDocuments(),



Complaint.countDocuments({
status:"pending"
})



]);




const completionRate =
totalBookings > 0

?

(
(completedBookings / totalBookings)
*
100
).toFixed(2)

:

0;





res.status(200).json({

success:true,


data:{


totalUsers,

totalPatients,

totalCaregivers,

verifiedCaregivers,

pendingCaregivers,

totalBookings,

pendingBookings,

acceptedBookings,

completedBookings,

totalReviews,

totalComplaints,

pendingComplaints,


bookingCompletionRate:
`${completionRate}%`


}


});



}
catch(error){


res.status(500).json({

success:false,

message:error.message

});


}


};



module.exports={
getDashboardStats
};