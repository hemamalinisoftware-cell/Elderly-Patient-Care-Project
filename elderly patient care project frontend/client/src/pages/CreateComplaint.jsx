import { useEffect, useState } from "react";
import API from "../api/api";


export default function CreateComplaint() {


  const [bookings, setBookings] = useState([]);


  const [form, setForm] = useState({

    bookingId: "",
    reason: "",
    description: ""

  });



  useEffect(() => {

    getBookings();

  }, []);




  const getBookings = async () => {

    try {

      const res = await API.get(
        "/bookings/my"
      );

      setBookings(
        res.data || []
      );


    } catch(error){

      console.log(error);

    }

  };





  const handleChange = (e)=>{

    setForm({

      ...form,

      [e.target.name]: e.target.value

    });

  };






  const submitComplaint = async(e)=>{


    e.preventDefault();


    try {


      await API.post(
        "/complaints",
        form
      );


      alert(
        "Complaint submitted successfully"
      );


      setForm({

        bookingId:"",
        reason:"",
        description:""

      });



    } catch(error){


      alert(

        error.response?.data?.message ||
        "Complaint failed"

      );


    }


  };






  return (

    <div className="container p-6">


      <h1 className="text-3xl font-bold mb-6">
        Create Complaint
      </h1>




      <div className="card p-6">


        <form onSubmit={submitComplaint}>



          <label>
            Select Booking
          </label>


          <select

            name="bookingId"

            value={form.bookingId}

            onChange={handleChange}

            className="w-full border p-3 mb-4"

            required

          >

            <option value="">
              Select Booking
            </option>



            {

              bookings.map((booking)=>(


                <option

                  key={booking._id}

                  value={booking._id}

                >

                  {
                    booking.serviceId?.name ||
                    "Care Service"
                  }

                  {" - "}

                  {
                    new Date(
                      booking.date
                    ).toLocaleDateString()
                  }

                  {" - "}

                  {
                    booking.status
                  }


                </option>


              ))

            }


          </select>





          <label>
            Reason
          </label>


          <input

            type="text"

            name="reason"

            value={form.reason}

            onChange={handleChange}

            placeholder="Complaint reason"

            className="w-full border p-3 mb-4"

            required

          />





          <label>
            Description
          </label>


          <textarea

            name="description"

            value={form.description}

            onChange={handleChange}

            placeholder="Explain your complaint"

            rows="5"

            className="w-full border p-3 mb-4"

            required

          />





          <button

            className="bg-red-600 text-white px-6 py-3 rounded"

          >

            Submit Complaint

          </button>



        </form>


      </div>


    </div>

  );

}