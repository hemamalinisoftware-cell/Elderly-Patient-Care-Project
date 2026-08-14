import { useEffect, useState } from "react";
import API from "../api/api";

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    fetchServices();
  }, []);



  const fetchServices = async () => {
    try {

      setLoading(true);

      const res = await API.get("/services");

      setServices(res.data || []);

    } catch (err) {

      console.error(
        "Failed to fetch services:",
        err
      );

    } finally {

      setLoading(false);

    }
  };



  if (loading) {
    return (
      <div className="container">
        <h2>
          Loading services...
        </h2>
      </div>
    );
  }



  return (
    <div className="container">

      <h2>
        Available Services
      </h2>



      {
        services.length === 0 ? (

          <p>
            No services available
          </p>

        ) : (

          <div className="grid">

            {
              services.map((s) => (

                <div
                  className="card"
                  key={s._id}
                >

                  <h3>
                    {s.name || "Care Service"}
                  </h3>



                  <p>
                    {s.description ||
                    "No description available"}
                  </p>



                  <p>
                    <strong>
                      Duration:
                    </strong>
                    {" "}
                    {s.duration || "N/A"}
                  </p>



                  <p>
                    <strong>
                      Price:
                    </strong>
                    {" "}
                    ₹{s.price ?? 0}
                  </p>



                  <p>
                    <strong>
                      Qualification:
                    </strong>
                    {" "}
                    {
                      s.qualificationRequired ||
                      "Not specified"
                    }
                  </p>


                </div>

              ))
            }


          </div>

        )
      }


    </div>
  );
}