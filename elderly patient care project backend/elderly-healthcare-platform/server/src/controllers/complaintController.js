const Complaint =
require("../models/Complaint");

const Booking =
require("../models/Booking");




// Create Complaint (User)

exports.createComplaint =
async(req,res)=>{


try{


const {

bookingId,

reason,

description


}=req.body;



const booking =
await Booking.findById(
bookingId
);



if(!booking){

return res.status(404).json({

message:"Booking not found"

});

}




if(
booking.userId.toString()
!==
req.user.id
){


return res.status(403).json({

message:"You cannot complain about this booking"

});


}




const complaint =
await Complaint.create({

bookingId,

userId:req.user.id,

caregiverId:booking.caregiverId,

reason,

description

});




res.status(201).json(complaint);



}
catch(error){


res.status(500).json({

message:error.message

});


}


};







// Admin - Get Complaints

exports.getAllComplaints =
async(req,res)=>{


try{


const complaints =
await Complaint.find()

.populate(
"userId",
"name email"
)

.populate(
"caregiverId",
"name"
)

.populate(
"bookingId"
)

.sort({
createdAt:-1
});



res.json(complaints);



}
catch(error){

res.status(500).json({

message:error.message

});

}


};









// Admin Update Complaint

exports.updateComplaintStatus =
async(req,res)=>{


try{


const complaint =
await Complaint.findByIdAndUpdate(

req.params.id,

{

status:req.body.status,

adminResponse:
req.body.adminResponse || ""

},

{
new:true
}

);



if(!complaint){

return res.status(404).json({

message:"Complaint not found"

});

}




res.json(complaint);



}
catch(error){


res.status(500).json({

message:error.message

});


}


};