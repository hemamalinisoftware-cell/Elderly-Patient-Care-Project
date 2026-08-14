const CareNote =
require("../models/CareNote");



exports.getAllCareNotes =
async(req,res)=>{


try{


const notes =
await CareNote.find()

.populate(
{
path:"bookingId",
populate:[
{
path:"userId"
},
{
path:"serviceId"
}
]
}
)

.populate(
"caregiverId"
)

.sort({
createdAt:-1
});



res.json(notes);



}
catch(error){


res.status(500).json({

message:error.message

});


}


};