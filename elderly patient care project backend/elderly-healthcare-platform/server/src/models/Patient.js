const mongoose = require("mongoose");


const patientSchema = new mongoose.Schema(
{
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },


  name:{
    type:String,
    required:true,
    trim:true
  },


  age:{
    type:Number,
    required:true,
    min:0,
    max:120
  },


  gender:{
    type:String,
    enum:[
      "male",
      "female",
      "other"
    ],
    required:true
  },


  medicalNeeds:{
    type:String,
    default:"",
    trim:true
  },


  medicalConditions:{
    type:String,
    default:"",
    trim:true
  },


  medications:{
    type:String,
    default:"",
    trim:true
  },


  emergencyContact:{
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
"Patient",
patientSchema
);