import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/app.css";

function Signup() {

const [name,setName]=useState("");
const [username,setUsername]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const [role,setRole]=useState("");

const signup=async()=>{

if(
!name||
!username||
!email||
!password||
!role
){

alert(
"Fill all fields"
);

return;

}

try{

await axios.post(

"http://localhost:8081/users",

{

name,
username,
email,
password,
role

}

);

alert(
"Signup Successful"
);

window.location="/";

}

catch(err){

console.log(
err
);

alert(
"Signup Failed"
);

}

};

return(

<div className="login-page">

<div className="login-card">

<h1>

Signup

</h1>

<p>

Create New Account

</p>

<input
type="text"
placeholder="Name"
value={name}
onChange={(e)=>
setName(
e.target.value
)}
/>

<input
type="text"
placeholder="Username"
value={username}
onChange={(e)=>
setUsername(
e.target.value
)}
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>
setEmail(
e.target.value
)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>
setPassword(
e.target.value
)}
/>

<select
value={role}
onChange={(e)=>
setRole(
e.target.value
)}
>

<option value="">
Select Role
</option>

<option value="MANAGER">
MANAGER
</option>

<option value="USER">
USER
</option>

</select>

<button
onClick={signup}
>

Signup

</button>

<p>

Already have account?

<Link to="/">

 Login

</Link>

</p>

</div>

</div>

);

}

export default Signup;