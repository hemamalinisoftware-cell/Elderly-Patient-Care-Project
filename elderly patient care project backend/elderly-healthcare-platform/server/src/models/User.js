const mongoose = require("mongoose");


const userSchema = new mongoose.Schema(
{
  name:{
    type:String,
    required:true,
    trim:true
  },


  email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    trim:true
  },


  phone:{
    type:String,
    required:true
  },


  password:{
    type:String,
    required:true
  },


  role:{
    type:String,
    enum:[
      "user",
      "caregiver",
      "admin"
    ],
    default:"user"
  }

},
{
 timestamps:true
}
);



userSchema.methods.toJSON=function(){

const user=this.toObject();

delete user.password;

return user;

};


module.exports=
mongoose.model(
"User",
userSchema
);