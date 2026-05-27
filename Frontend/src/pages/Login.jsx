import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/app.css";

function Login() {

const [username,setUsername]=useState("");
const [password,setPassword]=useState("");

const login=async()=>{

if(!username||!password){

alert(
"Enter Username and Password"
);

return;

}

try{

const res=

await axios.post(

"http://localhost:8000/login",

{

username,
password

}

);

if(res.data){

localStorage.setItem(
"username",
res.data.username
);

localStorage.setItem(
"role",
res.data.role
);

localStorage.setItem(
"user",
JSON.stringify(
res.data
)
);

window.location=
"/dashboard";

}

else{

alert(
"Invalid Credentials"
);

}

}

catch(err){

console.log(err);

alert(
"Invalid Credentials"
);

}

};

return(

<div className="login-page">

<div className="login-card">

<h1>

TaskFlow

</h1>

<p>

Task Assignment System

</p>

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
type="password"
placeholder="Password"
value={password}
onChange={(e)=>
setPassword(
e.target.value
)}
/>

<button
onClick={login}
>

Login

</button>

<p
style={{
marginTop:"20px"
}}
>

Not signed up?

<Link to="/signup">

 Signup

</Link>

</p>

</div>

</div>

);

}

export default Login;