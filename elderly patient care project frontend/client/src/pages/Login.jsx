import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Login() {

  const navigate = useNavigate();

  const [registerMode, setRegisterMode] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "user"
  });

  const [loading, setLoading] = useState(false);


  const changeHandler = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };


  const submitHandler = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);


      if (registerMode) {


        await API.post(
          "/auth/register",
          {
            name: form.name,
            email: form.email,
            phone: form.phone,
            password: form.password,
            role: form.role
          }
        );


        alert(
          "Registration successful. Please login."
        );


        setRegisterMode(false);


        setForm({

          name: "",
          email: "",
          phone: "",
          password: "",
          role: "user"

        });


        return;

      }



      const res = await API.post(
        "/auth/login",
        {
          email: form.email,
          password: form.password
        }
      );



      localStorage.setItem(
        "user",
        JSON.stringify(res.data)
      );



      if(res.data.role === "admin") {

        navigate("/admin-dashboard");

      }
      else if(res.data.role === "caregiver") {

        navigate("/caregiver-dashboard");

      }
      else {

        navigate("/dashboard");

      }



    }
    catch(err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
        "Request failed"
      );

    }
    finally {

      setLoading(false);

    }

  };



  return (

    <div className="container">

      <div className="card">


        <h2>

          {
            registerMode
            ?
            "Create Account"
            :
            "Login"
          }

        </h2>



        <form onSubmit={submitHandler}>


          {
            registerMode &&
            <>

              <input

                name="name"

                placeholder="Name"

                value={form.name}

                onChange={changeHandler}

                required

              />


              <input

                name="phone"

                placeholder="Phone Number"

                type="text"

                value={form.phone}

                onChange={changeHandler}

                required

              />

            </>
          }





          <input

            name="email"

            type="email"

            placeholder="Email"

            value={form.email}

            onChange={changeHandler}

            required

          />





          <input

            name="password"

            type="password"

            placeholder="Password"

            value={form.password}

            onChange={changeHandler}

            required

          />






          {
            registerMode &&

            <select

              name="role"

              value={form.role}

              onChange={changeHandler}

            >

              <option value="user">
                User
              </option>


              <option value="caregiver">
                Caregiver
              </option>


              <option value="admin">
                Admin
              </option>


            </select>

          }





          <button disabled={loading}>

            {
              loading
              ?
              "Please wait..."
              :
              registerMode
              ?
              "Register"
              :
              "Login"
            }

          </button>


        </form>





        <br />




        <button

          className="success"

          onClick={() =>
            setRegisterMode(!registerMode)
          }

        >

          {
            registerMode
            ?
            "Already have account? Login"
            :
            "Create account"
          }


        </button>


      </div>

    </div>

  );

}