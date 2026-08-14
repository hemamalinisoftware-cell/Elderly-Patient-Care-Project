import {useEffect,useState} from "react";
import API from "../api/api";


export default function Reviews(){


const [bookings,setBookings]=useState([]);


const [form,setForm]=useState({

bookingId:"",
rating:5,
review:""

});


const [loading,setLoading]=useState(false);





useEffect(()=>{

loadBookings();

},[]);






const loadBookings=async()=>{

try{


const res=
await API.get(
"/bookings/completed"
);


setBookings(res.data || []);


}catch(error){

console.log(error);

}

};






const submitReview=async(e)=>{

e.preventDefault();



if(!form.bookingId){

alert(
"Please select caregiver"
);

return;

}



try{


setLoading(true);



await API.post(
"/reviews",
{

bookingId:form.bookingId,

rating:Number(form.rating),

review:form.review

}

);



alert(
"Review submitted successfully"
);



setForm({

bookingId:"",

rating:5,

review:""

});



}catch(error){


alert(

error.response?.data?.message ||

"Review failed"

);



}
finally{

setLoading(false);

}


};








return(

<div className="container">


<h2>
Submit Review
</h2>



<form
className="card"
onSubmit={submitReview}
>



<label>
Select Caregiver
</label>



<select

value={form.bookingId}

onChange={(e)=>

setForm({

...form,

bookingId:e.target.value

})

}

>


<option value="">
Select caregiver
</option>



{

bookings.map((b)=>(

<option

key={b._id}

value={b._id}

>

{b.caregiverId?.name}

</option>


))

}


</select>




<br/><br/>



<label>
Rating
</label>



<input

type="number"

min="1"

max="5"

value={form.rating}

onChange={(e)=>

setForm({

...form,

rating:e.target.value

})

}

/>



<br/><br/>



<textarea

placeholder="Write review"

value={form.review}

onChange={(e)=>

setForm({

...form,

review:e.target.value

})

}

/>



<br/><br/>



<button
className="success"
disabled={loading}
>

{
loading
?
"Submitting..."
:
"Submit Review"
}


</button>



</form>


</div>

);


}
