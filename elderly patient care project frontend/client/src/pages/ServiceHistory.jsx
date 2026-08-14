import {useEffect,useState} from "react";
import API from "../api/api";


export default function ServiceHistory(){


const [history,setHistory]=useState([]);

const [loading,setLoading]=useState(true);




useEffect(()=>{

loadHistory();

},[]);





const loadHistory=async()=>{

try{


const res =
await API.get(
"/bookings/history"
);


setHistory(
res.data || []
);



}
catch(error){

console.log(error);

}
finally{

setLoading(false);

}


};






if(loading){

return(

<div className="container">

<h2>
Loading history...
</h2>

</div>

);

}





return(

<div className="container">


<h2>
Service History
</h2>




{
history.length===0?


<p>
No completed services found
</p>


:

history.map((b)=>(


<div
className="card"
key={b._id}
>


<h3>

{
b.serviceId?.name ||
"Service"

}

</h3>



<p>

<strong>
Caregiver:
</strong>

{" "}

{
b.caregiverId?.name ||
"N/A"
}

</p>




<p>

<strong>
Booking Type:
</strong>

{" "}

{
b.bookingType
}

</p>




<p>

<strong>
Date:
</strong>

{" "}

{
new Date(
b.date
).toLocaleDateString()
}

</p>




<p>

<strong>
Status:
</strong>

{" "}

{
b.status
}

</p>



<p>

<strong>
Amount:
</strong>

₹{b.amount}

</p>




</div>


))

}



</div>

);


}