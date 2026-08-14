import axios from "axios";

const API = axios.create({

  baseURL: "http://localhost:5000/api",

  headers:{
    "Content-Type":"application/json",
  },

});



// Attach JWT token

API.interceptors.request.use(

(config)=>{

try{

const storedUser =
localStorage.getItem("user");


let token=null;



if(storedUser){

const parsed =
JSON.parse(storedUser);

token =
parsed?.token || parsed;

}



if(!token){

token =
localStorage.getItem("token");

}



if(token){

config.headers.Authorization =
`Bearer ${token}`;

}


}

catch(error){

console.error(
"Token error:",
error
);

}


return config;


},


(error)=>
Promise.reject(error)

);





// ==========================================
// AUTH APIs
// ==========================================

export const loginUser =
(data)=>
API.post(
"/auth/login",
data
);


export const registerUser =
(data)=>
API.post(
"/auth/register",
data
);





// ==========================================
// USER APIs
// ==========================================


export const getServices =
()=>
API.get(
"/services"
);



export const getCaregivers =
()=>
API.get(
"/caregivers"
);



export const bookService =
(data)=>
API.post(
"/bookings",
data
);



export const getMyBookings =
()=>
API.get(
"/bookings/my"
);



export const getServiceHistory =
()=>
API.get(
"/bookings/history"
);





// ==========================================
// CAREGIVER APIs
// ==========================================


export const getCaregiverDashboard =
()=>
API.get(
"/caregivers/dashboard"
);



export const getCaregiverBookings =
()=>
API.get(
"/bookings/assigned"
);



export const updateBookingStatus =
(bookingId,status)=>
API.patch(
`/bookings/${bookingId}`,
{
status
}
);



export const addCareNote =
(data)=>
API.post(
"/carenotes",
data
);



export const getCareNotes =
()=>
API.get(
"/carenotes"
);



export const getCaregiverProfile =
()=>
API.get(
"/caregivers/profile"
);



export const registerCaregiverProfile =
(data)=>
API.post(
"/caregivers/register",
data
);



// CAREGIVER EARNINGS

export const getCaregiverEarnings =
()=>
API.get(
"/payments/caregiver"
);







// ==========================================
// PAYMENT APIs
// ==========================================


// Create payment after booking completion

export const createPayment =
(data)=>
API.post(
"/admin/payments/create",
data
);



// Admin view all payments

export const getPayments =
()=>
API.get(
"/admin/payments"
);



// Admin release caregiver payout

export const releasePayout =
(paymentId)=>
API.patch(
`/admin/payments/release/${paymentId}`
);







// ==========================================
// ADMIN APIs
// ==========================================


export const getAdminDashboard =
()=>
API.get(
"/admin/dashboard"
);



export const getAllUsers =
()=>
API.get(
"/admin/users"
);



export const verifyCaregiver =
(id)=>
API.put(
`/admin/caregivers/${id}/verify`
);



export const deleteUser =
(id)=>
API.delete(
`/admin/users/${id}`
);



export const getComplaints =
()=>
API.get(
"/complaints"
);



export default API;