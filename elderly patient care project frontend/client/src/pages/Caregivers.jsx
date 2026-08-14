import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Caregivers() {

  const [caregivers, setCaregivers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [showReviews, setShowReviews] = useState(false);
  const [selectedCaregiver, setSelectedCaregiver] = useState("");

  const navigate = useNavigate();


  useEffect(() => {
    loadCaregivers();
  }, []);


  const loadCaregivers = async () => {
    try {

      const res = await API.get("/caregivers");

      setCaregivers(
        res.data.caregivers ||
        res.data ||
        []
      );

    } catch (error) {

      console.error(
        "Caregiver loading error:",
        error.response?.data || error.message
      );

    }
  };



  const viewReviews = async (caregiver) => {

    try {

      const res = await API.get(
        `/reviews/${caregiver._id}`
      );


      setReviews(
        res.data.reviews ||
        res.data ||
        []
      );


      setSelectedCaregiver(
        caregiver.name ||
        caregiver.userId?.name ||
        "Caregiver"
      );


      setShowReviews(true);


    } catch (error) {

      console.error(
        "Review loading error:",
        error.response?.data || error.message
      );

    }

  };



  return (

    <div className="container">


      <h2>
        Available Caregivers
      </h2>



      <div className="grid">

      {
        caregivers.map((c)=>(

          <div
            className="card"
            key={c._id}
          >


            <h3>
              {c.name || c.userId?.name}
            </h3>


            <p>
              <b>Email:</b>{" "}
              {c.userId?.email || "N/A"}
            </p>


            <p>
              <b>Rating:</b>{" "}
              ⭐ {c.rating || 0}/5
              {" "}
              ({c.totalReviews || 0} reviews)
            </p>


            <p>
              <b>Specialization:</b>{" "}
              {c.specialization}
            </p>


            <p>
              <b>Qualification:</b>{" "}
              {c.qualification}
            </p>


            <p>
              <b>Experience:</b>{" "}
              {c.experience} years
            </p>


            <p>
              <b>Areas:</b>{" "}
              {c.serviceAreas?.join(", ")}
            </p>



            <button
              className="success"
              onClick={() =>
                navigate(`/book/${c._id}`)
              }
            >
              Book Caregiver
            </button>


            <button
              style={{
                marginLeft:"10px",
                background:"#64748b",
                color:"#fff"
              }}
              onClick={() => viewReviews(c)}
            >
              View Reviews
            </button>


          </div>

        ))
      }

      </div>




      {showReviews && (

        <div
          style={{
            position:"fixed",
            inset:0,
            background:"rgba(0,0,0,.5)",
            display:"flex",
            justifyContent:"center",
            alignItems:"center"
          }}
        >

          <div
            className="card"
            style={{
              width:"400px",
              background:"#fff"
            }}
          >

            <h3>
              Reviews for {selectedCaregiver}
            </h3>


            {
              reviews.length === 0 ?

              (
                <p>
                  No reviews found
                </p>
              )

              :

              reviews.map((r,index)=>(

                <div
                  key={r._id || index}
                  style={{
                    borderBottom:"1px solid #ddd",
                    padding:"10px"
                  }}
                >

                  <p>
                    ⭐ {r.rating}/5
                  </p>

                  <p>
                    {r.review || "No comment"}
                  </p>

                  <p>
                    Patient:{" "}
                    {r.userId?.name || "Anonymous"}
                  </p>

                </div>

              ))

            }


            <button
              className="danger"
              onClick={() => setShowReviews(false)}
            >
              Close
            </button>


          </div>

        </div>

      )}


    </div>

  );

}