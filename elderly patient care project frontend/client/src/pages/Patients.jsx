import { useEffect, useState } from "react";
import API from "../api/api";


const initialForm = {

  name:"",
  age:"",
  gender:"",
  medicalConditions:"",
  medications:"",
  emergencyContact:""

};



export default function Patients(){


const [patients,setPatients] = useState([]);

const [form,setForm] = useState(initialForm);

const [loading,setLoading] = useState(true);

const [creating,setCreating] = useState(false);




useEffect(()=>{

loadPatients();

},[]);





const loadPatients = async()=>{

try{


setLoading(true);


const res =
await API.get("/patients");


setPatients(
res.data || []
);


}
catch(error){

console.log(
"Patient loading error",
error
);


}
finally{

setLoading(false);

}

};





const handleChange=(e)=>{


setForm({

...form,

[e.target.name]:
e.target.value

});


};






const createPatient = async(e)=>{


e.preventDefault();



if(
!form.name ||
!form.age ||
!form.gender
){

alert(
"Please fill required fields"
);

return;

}



try{


setCreating(true);



await API.post(
"/patients",
{

...form,

age:Number(form.age)

}

);



alert(
"Patient created successfully"
);



setForm(initialForm);



loadPatients();



}
catch(error){


alert(

error.response?.data?.message ||
"Failed to create patient"

);


}
finally{

setCreating(false);

}


};






const deletePatient = async(id)=>{


try{


await API.delete(
`/patients/${id}`
);


alert(
"Patient deleted"
);


loadPatients();



}
catch(error){

console.log(error);

}


};






if(loading){

return (

<div className="container">

<h2>
Loading patients...
</h2>

</div>

);

}






return (

<div className="container">


<h2>
Patient Profiles
</h2>





<form
className="card"
onSubmit={createPatient}
>


<h3>
Create Patient Profile
</h3>




<input

name="name"

placeholder="Patient Name"

value={form.name}

onChange={handleChange}

required

/>





<input

name="age"

type="number"

placeholder="Age"

min="0"

max="120"

value={form.age}

onChange={handleChange}

required

/>






<select

name="gender"

value={form.gender}

onChange={handleChange}

required

>


<option value="">
Select Gender
</option>


<option value="male">
Male
</option>


<option value="female">
Female
</option>


<option value="other">
Other
</option>


</select>






<textarea

name="medicalConditions"

placeholder="Medical Conditions"

value={form.medicalConditions}

onChange={handleChange}

/>






<textarea

name="medications"

placeholder="Medications"

value={form.medications}

onChange={handleChange}

/>





<input

name="emergencyContact"

placeholder="Emergency Contact"

value={form.emergencyContact}

onChange={handleChange}

/>






<button

className="success"

disabled={creating}

>

{

creating
?
"Creating..."
:
"Create Patient"

}


</button>



</form>







<h3>
My Patients
</h3>





{

patients.length===0

?

<p>
No patient profiles found
</p>


:

patients.map((p)=>(


<div
className="card"
key={p._id}
>


<h3>
{p.name}
</h3>



<p>
<strong>
Age:
</strong>
{" "}
{p.age}
</p>



<p>
<strong>
Gender:
</strong>
{" "}
{p.gender}
</p>



<p>
<strong>
Medical Conditions:
</strong>
{" "}
{p.medicalConditions || "None"}
</p>



<p>
<strong>
Medications:
</strong>
{" "}
{p.medications || "None"}
</p>



<p>
<strong>
Emergency Contact:
</strong>
{" "}
{p.emergencyContact || "N/A"}
</p>




<button

className="danger"

onClick={()=>deletePatient(p._id)}

>

Delete

</button>



</div>


))


}



</div>

);


}