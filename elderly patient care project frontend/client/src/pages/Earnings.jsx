import {useEffect,useState} from "react";
import API from "../api/api";


export default function Earnings(){

const [payments,setPayments]=useState([]);


useEffect(()=>{

API.get("/caregivers/earnings")
.then(res=>{

setPayments(
res.data.payments || []
);

});


},[]);



const total =
payments.reduce(
(sum,p)=>sum+p.caregiverPayout,
0
);



return(

<div className="container">

<h1>
💰 Earnings
</h1>


<h2>
Total Earnings:
₹{total}
</h2>


{
payments.map(p=>(

<div className="card" key={p._id}>

<p>
Booking:
{p.bookingId}
</p>


<p>
Amount:
₹{p.caregiverPayout}
</p>


<p>
Status:
{p.adminPayoutStatus}
</p>


</div>

))
}


</div>

);


}