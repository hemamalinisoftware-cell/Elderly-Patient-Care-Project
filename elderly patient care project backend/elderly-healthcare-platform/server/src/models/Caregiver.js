const mongoose = require("mongoose");


const caregiverSchema = new mongoose.Schema(

{

userId:{

type:mongoose.Schema.Types.ObjectId,

ref:"User",

required:true,

unique:true

},



name:{

type:String,

required:true,

trim:true

},



specialization:{

type:String,

default:"General Care",

trim:true

},



qualification:{

type:String,

default:"Certified Caregiver"

},



experience:{

type:Number,

default:0

},



serviceAreas:[

{

type:String

}

],



verified:{

type:Boolean,

default:false

},



availability:{

type:Boolean,

default:true

},



assignedRequests:[

{

type:mongoose.Schema.Types.ObjectId,

ref:"Booking"

}

],



earnings:{

type:Number,

default:0

},



workHistory:[

{

service:String,

date:{

type:Date,

default:Date.now

},

amount:{

type:Number,

default:0

}

}

],



rating:{

type:Number,

default:0

},



totalReviews:{

type:Number,

default:0

}


},

{

timestamps:true

}

);



module.exports =
mongoose.model(
"Caregiver",
caregiverSchema
);