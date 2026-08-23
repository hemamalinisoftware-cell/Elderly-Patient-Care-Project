import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";


export default function PaymentPage(){

const {id}=useParams();

const navigate=useNavigate();



const startPayment = async()=>{


try{


const res = await API.post(
`/payments/create-order/${id}`
);



const options={


key:res.data.key,


amount:res.data.amount,


currency:"INR",


name:"Elderly Healthcare",


description:"Caregiver Service Payment",


order_id:res.data.orderId,



handler:async function(response){


try{


await API.post(

"/payments/verify",

{

razorpay_order_id:
response.razorpay_order_id,


razorpay_payment_id:
response.razorpay_payment_id,


razorpay_signature:
response.razorpay_signature

}

);



alert(
"Payment Successful"
);


navigate("/my-bookings");


}

catch(error){

alert(
"Payment verification failed"
);

}


},



prefill:{


name:"Hemamalini",

email:"hema@gmail.com",

contact:"8147321964"


},



theme:{


color:"#3399cc"


},



modal:{


ondismiss:function(){

alert(
"Payment cancelled"
);

}


}


};



const razorpay =
new window.Razorpay(options);



razorpay.on(
"payment.failed",
function(response){


alert(
response.error.description
);


});



razorpay.open();



}

catch(error){


console.log(
error.response?.data
);


alert(
"Unable to start payment"
);


}


};



return(

<div className="container">


<h2>
Pay Caregiver Service
</h2>



<button

className="success"

onClick={startPayment}

>

Pay ₹ Amount using UPI / Card

</button>


</div>

);


}