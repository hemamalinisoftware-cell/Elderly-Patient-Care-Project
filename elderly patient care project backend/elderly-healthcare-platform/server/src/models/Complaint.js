const mongoose = require("mongoose");


const complaintSchema = new mongoose.Schema(
{
  bookingId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Booking",
    required:true
  },


  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },


  caregiverId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Caregiver",
    required:true
  },


  reason:{
    type:String,
    required:true,
    trim:true
  },


  description:{
    type:String,
    required:true,
    trim:true
  },


  status:{
    type:String,
    enum:[
      "open",
      "in_review",
      "resolved",
      "rejected"
    ],
    default:"open"
  },


  adminResponse:{
    type:String,
    default:"",
    trim:true
  }


},
{
 timestamps:true
}
);



module.exports =
mongoose.model(
"Complaint",
complaintSchema
);