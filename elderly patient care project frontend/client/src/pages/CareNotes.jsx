import { useEffect, useState } from "react";
import API from "../api/api";


export default function CareNotes() {


  const [bookings, setBookings] = useState([]);

  const [careNotes, setCareNotes] = useState([]);


  const [formData, setFormData] = useState({

    bookingId: "",
    notes: "",
    healthObservations: ""

  });



  const [loading, setLoading] = useState(false);



  useEffect(() => {

    getAssignedBookings();

    getMyCareNotes();

  }, []);





  const getAssignedBookings = async () => {

    try {

      const res = await API.get(
        "/bookings/assigned"
      );


      console.log(
        "Assigned bookings:",
        res.data
      );


      setBookings(
        res.data || []
      );


    } catch(error) {

      console.log(
        error.response?.data || error.message
      );

    }

  };





  const getMyCareNotes = async () => {

    try {

      const res = await API.get(
        "/carenotes/my"
      );


      setCareNotes(
        res.data || []
      );


    } catch(error) {

      console.log(
        error.response?.data || error.message
      );

    }

  };





  const handleChange = (e)=>{


    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });


  };






  const handleSubmit = async(e)=>{


    e.preventDefault();


    try {


      setLoading(true);



      await API.post(
        "/carenotes",
        formData
      );



      alert(
        "Care Note Added Successfully"
      );



      setFormData({

        bookingId:"",
        notes:"",
        healthObservations:""

      });



      getMyCareNotes();



    } catch(error) {


      console.log(
        error.response?.data || error.message
      );


      alert(
        error.response?.data?.message ||
        "Failed to save care note"
      );


    } finally {


      setLoading(false);


    }


  };





  return (

    <div className="container p-6">


      <h1 className="text-3xl font-bold mb-6">
        Care Notes
      </h1>




      <div className="card p-5 mb-8">


        <h2 className="text-xl font-bold mb-4">
          Add Care Note
        </h2>




        <form onSubmit={handleSubmit}>



          <label className="block mb-2 font-semibold">
            Select Booking
          </label>


          <select

            name="bookingId"

            value={formData.bookingId}

            onChange={handleChange}

            className="w-full border p-3 rounded mb-4"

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

                  Patient:

                  {" "}

                  {
                    booking.userId?.name ||
                    "Unknown"
                  }


                  {" | "}


                  Date:

                  {" "}

                  {
                    new Date(
                      booking.date
                    ).toLocaleDateString()
                  }


                  {" | "}


                  Status:

                  {" "}

                  {
                    booking.status
                  }


                </option>


              ))

            }


          </select>





          <label className="block mb-2 font-semibold">
            Notes
          </label>


          <textarea

            name="notes"

            value={formData.notes}

            onChange={handleChange}

            placeholder="Write care notes"

            className="w-full border p-3 rounded mb-4"

            rows="4"

            required

          />





          <label className="block mb-2 font-semibold">
            Health Observations
          </label>



          <textarea

            name="healthObservations"

            value={formData.healthObservations}

            onChange={handleChange}

            placeholder="Enter health observations"

            className="w-full border p-3 rounded mb-4"

            rows="3"

          />





          <button

            type="submit"

            disabled={loading}

            className="bg-blue-600 text-white px-6 py-3 rounded"

          >

            {
              loading
              ?
              "Saving..."
              :
              "Save Care Note"
            }


          </button>



        </form>


      </div>







      <h2 className="text-2xl font-bold mb-4">
        My Care Notes
      </h2>




      {

        careNotes.length === 0

        ?

        (

          <p>
            No Care Notes Found
          </p>

        )

        :

        (

          careNotes.map((note)=>(


            <div

              key={note._id}

              className="card p-5 mb-4"

            >


              <p>

                <b>
                  Booking ID:
                </b>

                {" "}

                {
                  note.bookingId?._id ||
                  note.bookingId
                }

              </p>



              <p className="mt-3">

                <b>
                  Notes:
                </b>

              </p>


              <p>
                {note.notes}
              </p>




              <p className="mt-3">

                <b>
                  Health Observations:
                </b>

              </p>


              <p>
                {
                  note.healthObservations ||
                  "None"
                }
              </p>



              <p className="text-gray-500 mt-3">

                {
                  new Date(
                    note.createdAt
                  ).toLocaleString()
                }

              </p>



            </div>


          ))

        )

      }



    </div>

  );

}