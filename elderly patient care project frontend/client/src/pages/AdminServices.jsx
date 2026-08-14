import { useState, useEffect } from "react";
import API from "../api/api";


export default function AdminServices(){


const [services,setServices]=useState([]);


const [form,setForm]=useState({

name:"",
description:"",
duration:"",
price:"",
qualificationRequired:""

});




useEffect(()=>{

loadServices();

},[]);





const loadServices=async()=>{

try{

const res = await API.get("/services");

setServices(res.data || []);

}

catch(error){

console.log(
error.response?.data || error.message
);

}

};






const addService=async(e)=>{

e.preventDefault();


try{


await API.post(

"/services",

form,

{

headers:{

Authorization:

`Bearer ${localStorage.getItem("token")}`

}

}

);



setForm({

name:"",
description:"",
duration:"",
price:"",
qualificationRequired:""

});



loadServices();


}

catch(error){

console.log(
error.response?.data || error.message
);

}

};








const deleteService=async(id)=>{


try{


await API.delete(

`/services/${id}`,

{

headers:{

Authorization:

`Bearer ${localStorage.getItem("token")}`

}

}

);



loadServices();


}

catch(error){

console.log(
error.response?.data || error.message
);

}

};







return(

<div className="container">


<h1>
Manage Services
</h1>





<form

className="card"

onSubmit={addService}

>




<input

type="text"

placeholder="Service Name"

value={form.name}

onChange={(e)=>

setForm({

...form,

name:e.target.value

})

}

/>





<input

type="text"

placeholder="Description"

value={form.description}

onChange={(e)=>

setForm({

...form,

description:e.target.value

})

}

/>





<input

type="text"

placeholder="Duration"

value={form.duration}

onChange={(e)=>

setForm({

...form,

duration:e.target.value

})

}

/>





<input

type="number"

placeholder="Price"

value={form.price}

onChange={(e)=>

setForm({

...form,

price:e.target.value

})

}

/>





<input

type="text"

placeholder="Qualification Required"

value={form.qualificationRequired}

onChange={(e)=>

setForm({

...form,

qualificationRequired:e.target.value

})

}

/>





<button

className="success"

type="submit"

>

Add Service

</button>



</form>







<h2>
Existing Services
</h2>





{

services.length===0

?

<p>
No services available
</p>


:


services.map((s)=>(


<div

className="card"

key={s._id}

>


<h3>
{s.name}
</h3>



<p>
{s.description}
</p>



<p>
Duration: {s.duration}
</p>



<p>
Price: ₹{s.price}
</p>



<p>
Qualification:
{" "}
{s.qualificationRequired || "Not specified"}
</p>




<button

className="danger"

onClick={()=>deleteService(s._id)}

>

Delete

</button>




</div>


))


}



</div>

);


}