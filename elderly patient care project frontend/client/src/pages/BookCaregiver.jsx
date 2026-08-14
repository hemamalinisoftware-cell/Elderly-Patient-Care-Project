import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../api/api";

export default function BookCaregiver() {

  const location = useLocation();

  const selectedFromPage = location.state?.caregiver;


  const [caregivers, setCaregivers] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);


  const [form, setForm] = useState({
    caregiverId: selectedFromPage?._id || "",
    serviceId: "",
    date: "",
  });



  useEffect(() => {
    fetchData();
  }, []);



  const fetchData = async () => {

    try {

      setLoading(true);


      const [caregiverRes, serviceRes] = await Promise.all([
        API.get("/caregivers"),
        API.get("/services"),
      ]);


      setCaregivers(caregiverRes.data || []);
      setServices(serviceRes.data || []);


    } catch(err){

      console.log(err);

    }
    finally{

      setLoading(false);

    }

  };




  const submitHandler = async(e)=>{

    e.preventDefault();


    if(
      !form.caregiverId ||
      !form.serviceId ||
      !form.date
    ){

      alert("Please fill all fields");
      return;

    }



    try{


      const res = await API.post(
        "/bookings",
        form
      );


      alert("Booking Created Successfully");


      console.log(res.data);


      setForm({
        caregiverId:"",
        serviceId:"",
        date:""
      });



    }catch(err){

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Booking failed"
      );

    }

  };



  if(loading){

    return(
      <div className="container">
        <h2>Loading...</h2>
      </div>
    );

  }




  const selectedCaregiver = caregivers.find(
    c => c._id === form.caregiverId
  );



  return(

    <div className="container">


      <h2>Book Caregiver</h2>



      <div className="card">

        <h3>Selected Caregiver</h3>

        <p>
          {
            selectedCaregiver
            ? selectedCaregiver.name
            : "None selected"
          }
        </p>


      </div>




      <form onSubmit={submitHandler}>


        <div className="card">


          <label>
            Service
          </label>


          <select

            value={form.serviceId}

            onChange={(e)=>
              setForm(prev=>({
                ...prev,
                serviceId:e.target.value
              }))
            }

          >

            <option value="">
              Select Service
            </option>


            {
              services.map(service=>(

                <option
                  key={service._id}
                  value={service._id}
                >
                  {service.name}
                </option>

              ))
            }


          </select>




          <br/><br/>




          <label>
            Date
          </label>


          <input

            type="date"

            min={
              new Date()
              .toISOString()
              .split("T")[0]
            }

            value={form.date}

            onChange={(e)=>
              setForm(prev=>({
                ...prev,
                date:e.target.value
              }))
            }

          />



        </div>





        <h3>
          Choose Caregiver
        </h3>



        {
          caregivers.map(c=>(


            <div
              className="card"
              key={c._id}
            >


              <h3>
                👩‍⚕️ {c.name}
              </h3>


              <p>
                {c.specialization}
              </p>


              <p>
                {c.experience} years experience
              </p>



              <button

                type="button"

                onClick={()=>setForm(prev=>({
                  ...prev,
                  caregiverId:c._id
                }))}

              >

                {
                  form.caregiverId===c._id
                  ? "Selected"
                  : "Select"
                }


              </button>


            </div>


          ))
        }




        <br/>


        <button
          className="success"
          type="submit"
        >
          Confirm Booking
        </button>



      </form>



    </div>

  );

}
