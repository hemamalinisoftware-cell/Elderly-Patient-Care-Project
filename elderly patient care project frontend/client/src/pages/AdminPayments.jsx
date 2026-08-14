import { useEffect, useState } from "react";
import API from "../api/api";


export default function AdminPayments() {


  const [payments,setPayments] = useState([]);
  const [loading,setLoading] = useState(true);



  useEffect(()=>{

    loadPayments();

  },[]);





  const loadPayments = async()=>{

    try{


      const response = await API.get(
        "/admin/payments"
      );


      setPayments(
        response.data.payments || []
      );


    }
    catch(error){


      console.log(
        "Payment loading error:",
        error.response?.data || error.message
      );


    }
    finally{

      setLoading(false);

    }

  };







  const releasePayment = async(id)=>{


    try{


      await API.patch(

        `/admin/payments/release/${id}`

      );



      alert(
        "Caregiver payout released"
      );



      loadPayments();


    }
    catch(error){


      console.log(
        error.response?.data || error.message
      );


      alert(

        error.response?.data?.message ||
        "Release failed"

      );


    }


  };






  if(loading){

    return(

      <div className="container">

        <h2>
          Loading payments...
        </h2>

      </div>

    );

  }







  return(


    <div className="container">


      <h2>
        Admin Payments
      </h2>





      {
        payments.length === 0

        ?

        <p>
          No payments found
        </p>


        :


        payments.map(payment=>(



          <div

          className="card"

          key={payment._id}

          >




            <h3>

              Amount:
              ₹{payment.totalAmount}

            </h3>





            <p>

              Patient:

              {" "}

              {
                payment.patientId?.name ||
                "Patient"

              }

            </p>





            <p>

              Caregiver:

              {" "}

              {
                payment.caregiverId?.name ||
                payment.caregiverId?.userId?.name ||
                "Caregiver"

              }

            </p>





            <p>

              User Payment Status:

              {" "}

              {
                payment.paymentStatus

              }

            </p>





            <p>

              Caregiver Amount:

              ₹

              {
                payment.caregiverPayout

              }

            </p>





            <p>

              Admin Commission:

              ₹

              {
                payment.adminCommission ||
                payment.totalAmount * 0.2

              }

            </p>





            <p>

              Payout Status:

              {" "}

              {
                payment.adminPayoutStatus

              }

            </p>







            {
              payment.paymentStatus === "paid"

              &&

              payment.adminPayoutStatus === "held_in_escrow"

              &&


              <button

              className="success"

              onClick={()=>releasePayment(
                payment._id
              )}

              >

              Release Caregiver Money

              </button>


            }





            {
              payment.adminPayoutStatus === "released"

              &&

              <p

              style={{
                color:"green",
                fontWeight:"bold"
              }}

              >

              ✅ Caregiver Paid

              </p>

            }





          </div>


        ))

      }



    </div>


  );


}