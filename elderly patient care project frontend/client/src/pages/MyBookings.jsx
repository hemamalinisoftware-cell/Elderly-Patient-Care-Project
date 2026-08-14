import { useEffect, useState } from "react";
import API from "../api/api";


export default function MyBookings() {


  const [bookings,setBookings] = useState([]);
  const [loading,setLoading] = useState(true);



  useEffect(()=>{

    fetchBookings();

  },[]);





  const fetchBookings = async()=>{

    try{


      const res = await API.get(
        "/bookings/my"
      );


      const data =
      Array.isArray(res.data)
      ? res.data
      : res.data.bookings || [];


      setBookings(data);


    }
    catch(error){

      console.error(
        "Booking loading error:",
        error.response?.data || error.message
      );

    }
    finally{

      setLoading(false);

    }

  };






  const payNow = async(paymentId)=>{


    try{


      if(!paymentId){

        alert(
          "Payment record not found"
        );

        return;

      }



      await API.patch(

        `/admin/payments/pay/${paymentId}`

      );



      alert(
        "Payment successful"
      );



      fetchBookings();


    }
    catch(error){


      console.error(
        "Payment error:",
        error.response?.data || error.message
      );



      alert(

        error.response?.data?.message ||
        "Payment failed"

      );


    }

  };






  const formatDate=(date)=>{


    if(!date){

      return "Not available";

    }


    return new Date(date)
    .toLocaleDateString();


  };






  if(loading){

    return(

      <div className="container">

        <h2>
          Loading bookings...
        </h2>

      </div>

    );

  }





  return(


    <div className="container">


      <h2>
        My Bookings
      </h2>




      {
        bookings.length === 0

        ?

        <p>
          No bookings found.
        </p>


        :


        bookings.map((booking)=>(


          <div

          className="card"

          key={booking._id}

          >



            <h3>

              {
                booking.serviceId?.name ||
                "Care Service"
              }

            </h3>





            <p>

              <b>
              Caregiver:
              </b>

              {" "}

              {
                booking.caregiverId?.userId?.name ||
                booking.caregiverId?.name ||
                "Not assigned"
              }

            </p>





            <p>

              <b>
              Patient:
              </b>

              {" "}

              {
                booking.patientId?.name ||
                "Not available"
              }

            </p>





            <p>

              <b>
              Date:
              </b>

              {" "}

              {
                formatDate(
                  booking.date
                )
              }

            </p>





            <p>

              <b>
              Booking Status:
              </b>

              {" "}

              {booking.status}


            </p>





            <p>

              <b>
              Amount:
              </b>

              ₹
              {
                booking.amount ||
                booking.serviceId?.price ||
                0
              }

            </p>





            <p>

              <b>
              Payment Status:
              </b>

              {" "}

              {
                booking.paymentStatus ||
                "pending"
              }

            </p>





            {
              booking.paymentStatus !== "paid"

              &&

              booking.paymentId

              &&

              <button

              className="success"

              onClick={()=>payNow(
                booking.paymentId
              )}

              >

              💳 Pay Admin

              </button>

            }





            {
              booking.paymentStatus === "paid"

              &&

              <p

              style={{
                color:"green",
                fontWeight:"bold"
              }}

              >

              ✅ Payment Completed

              </p>

            }



          </div>


        ))

      }



    </div>


  );


}