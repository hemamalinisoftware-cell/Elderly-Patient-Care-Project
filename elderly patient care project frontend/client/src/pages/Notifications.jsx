import { useEffect, useState } from "react";
import API from "../api/api";


export default function Notifications() {

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {

    loadNotifications();

  }, []);




  const loadNotifications = async () => {

    try {

      setLoading(true);


      const res = await API.get("/notifications");


      // Supports both:
      // {notifications: []}
      // OR []
      const data =
        Array.isArray(res.data)
          ? res.data
          : res.data.notifications || [];


      setNotifications(data);


    } catch (error) {

      console.log(
        "Notification Error:",
        error
      );

      setNotifications([]);


    } finally {

      setLoading(false);

    }

  };





  const markAsRead = async (id) => {

    try {

      await API.patch(
        `/notifications/${id}`
      );


      loadNotifications();


    } catch (error) {

      console.log(
        "Mark Read Error:",
        error
      );

    }

  };





  if (loading) {

    return (

      <div className="container">

        <h2>
          Notifications
        </h2>

        <p>
          Loading notifications...
        </p>

      </div>

    );

  }





  return (

    <div className="container">


      <h2>
        Notifications
      </h2>



      {
        notifications.length === 0 ?


        <p>
          No notifications
        </p>


        :


        notifications.map((n) => (


          <div

            className="card"

            key={n._id}

            style={{

              backgroundColor:
                n.read
                ? "#f3f4f6"
                : "#ffffff"

            }}

          >


            <p>
              {n.message}
            </p>



            <p>

              <strong>
                Type:
              </strong>

              {" "}

              {n.type}

            </p>



            <p>

              {new Date(
                n.createdAt
              ).toLocaleString()}

            </p>




            {
              !n.read &&

              <button

                className="success"

                onClick={() =>
                  markAsRead(n._id)
                }

              >

                Mark as Read

              </button>

            }



          </div>


        ))

      }



    </div>

  );

}