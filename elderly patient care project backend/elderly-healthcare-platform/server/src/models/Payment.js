const mongoose = require("mongoose");


const paymentSchema = new mongoose.Schema(

{

  // Booking Reference
  bookingId: {

    type: mongoose.Schema.Types.ObjectId,

    ref: "Booking",

    required: true,

    unique: true,

  },


  // Patient
  patientId: {

    type: mongoose.Schema.Types.ObjectId,

    ref: "Patient",

    required: true,

  },


  // Caregiver
  caregiverId: {

    type: mongoose.Schema.Types.ObjectId,

    ref: "Caregiver",

    required: true,

  },


  // Total amount paid by user
  totalAmount: {

    type: Number,

    required: true,

    default: 0,

    min: 0,

  },


  // Caregiver earning 80%
  caregiverPayout: {

    type: Number,

    default: 0,

    min: 0,

  },


  // Admin commission 20%
  adminCommission: {

    type: Number,

    default: 0,

    min: 0,

  },


  // Razorpay Order ID
  razorpayOrderId: {

    type: String,

    default: null,

  },


  // Razorpay Payment ID
  razorpayPaymentId: {

    type: String,

    default: null,

  },


  // User payment status
  paymentStatus: {

    type: String,

    enum: [

      "pending",

      "paid"

    ],

    default: "pending",

  },


  // Payment completed date
  paidAt: {

    type: Date,

    default: null,

  },


  // Service completion status
  workStatus: {

    type: String,

    enum: [

      "pending",

      "completed"

    ],

    default: "pending",

  },


  // Admin holds money until work completion
  adminPayoutStatus: {

    type: String,

    enum: [

      "held_in_escrow",

      "released"

    ],

    default: "held_in_escrow",

  },


  // Caregiver payout release date
  payoutDate: {

    type: Date,

    default: null,

  },


},

{

  timestamps:true

}

);



module.exports = mongoose.model(

"Payment",

paymentSchema

);