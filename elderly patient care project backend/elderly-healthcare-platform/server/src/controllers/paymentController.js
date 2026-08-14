const Payment = require("../models/Payment");
const Booking = require("../models/Booking");
const Razorpay = require("razorpay");
const crypto = require("crypto");



const razorpay = new Razorpay({

    key_id: process.env.RAZORPAY_KEY_ID,

    key_secret: process.env.RAZORPAY_KEY_SECRET

});





// ======================================
// CREATE RAZORPAY ORDER
// ======================================

exports.createOrder = async(req,res)=>{

try{


const payment = await Payment.findById(
    req.params.id
);



if(!payment){

return res.status(404).json({

message:"Payment not found"

});

}




if(payment.paymentStatus==="paid"){

return res.status(400).json({

message:"Payment already completed"

});

}




const amount = payment.totalAmount * 100;



if(amount < 100){

return res.status(400).json({

message:"Minimum payment amount is ₹1"

});

}





const order = await razorpay.orders.create({

amount: amount,

currency:"INR",

receipt:payment._id.toString()

});





payment.razorpayOrderId = order.id;


await payment.save();





res.json({

success:true,

key:process.env.RAZORPAY_KEY_ID,

order_id:order.id,

amount:order.amount,

currency:order.currency

});



}
catch(error){

console.log(error);


res.status(500).json({

message:error.message

});


}

};









// ======================================
// VERIFY PAYMENT
// ======================================

exports.verifyPayment = async(req,res)=>{

try{


const {

razorpay_order_id,

razorpay_payment_id,

razorpay_signature

}=req.body;





if(
!razorpay_order_id ||
!razorpay_payment_id ||
!razorpay_signature
){

return res.status(400).json({

message:"Payment details missing"

});

}





const body =
razorpay_order_id
+
"|"
+
razorpay_payment_id;





const expectedSignature =
crypto
.createHmac(

"sha256",

process.env.RAZORPAY_KEY_SECRET

)
.update(body)
.digest("hex");





if(expectedSignature !== razorpay_signature){

return res.status(400).json({

message:"Invalid payment signature"

});

}





const payment =
await Payment.findOne({

razorpayOrderId:razorpay_order_id

});





if(!payment){

return res.status(404).json({

message:"Payment record not found"

});

}





payment.paymentStatus="paid";

payment.razorpayPaymentId =
razorpay_payment_id;


payment.paidAt =
new Date();



await payment.save();





res.json({

success:true,

message:"Payment successful",

payment

});



}
catch(error){


res.status(500).json({

message:error.message

});


}

};









// ======================================
// GET ALL PAYMENTS ADMIN
// ======================================

exports.getPayments = async(req,res)=>{

try{


const payments =
await Payment.find()

.populate("bookingId")

.populate("patientId")

.populate("caregiverId")

.sort({

createdAt:-1

});





res.json({

success:true,

payments

});



}
catch(error){


res.status(500).json({

message:error.message

});


}

};









// ======================================
// GET SINGLE PAYMENT
// ======================================

exports.getPayment = async(req,res)=>{

try{


const payment =
await Payment.findById(req.params.id)

.populate("bookingId")

.populate("patientId")

.populate("caregiverId");





if(!payment){

return res.status(404).json({

message:"Payment not found"

});

}




res.json(payment);



}
catch(error){


res.status(500).json({

message:error.message

});


}

};









// ======================================
// ADMIN RELEASE CAREGIVER PAYOUT
// ======================================

exports.releasePayout = async(req,res)=>{

try{


const payment =
await Payment.findById(req.params.id);





if(!payment){

return res.status(404).json({

message:"Payment not found"

});

}




if(payment.paymentStatus !== "paid"){

return res.status(400).json({

message:"User payment not completed"

});

}





const booking =
await Booking.findById(
payment.bookingId
);





if(!booking){

return res.status(404).json({

message:"Booking not found"

});

}





if(booking.status !== "completed"){

return res.status(400).json({

message:"Service is not completed yet"

});

}





if(payment.adminPayoutStatus==="released"){

return res.status(400).json({

message:"Payout already released"

});

}





payment.adminPayoutStatus="released";

payment.payoutDate=new Date();



await payment.save();





res.json({

success:true,

message:"Caregiver payout released",

payment

});



}
catch(error){


res.status(500).json({

message:error.message

});


}

};