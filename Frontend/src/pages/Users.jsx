import { useEffect,useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "../styles/app.css";

function Users(){

const [users,setUsers]=useState([]);

const [name,setName]=useState("");
const [username,setUsername]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const [role,setRole]=useState("");

useEffect(()=>{

loadUsers();

},[]);

const loadUsers=async()=>{

const res=
await axios.get(
"http://localhost:8081/users"
);

setUsers(
res.data
);

};

const save=async()=>{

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
"User Added"
);

loadUsers();

};

const remove=
async(id)=>{

await axios.delete(

`http://localhost:8081/users/${id}`

);

loadUsers();

};

return(

<div>

<Sidebar/>

<div className="content">

<div className="card">

<h1>
Users
</h1>

<input
placeholder="Name"
onChange={(e)=>
setName(
e.target.value
)}
/>

<input
placeholder="Username"
onChange={(e)=>
setUsername(
e.target.value
)}
/>

<input
placeholder="Email"
onChange={(e)=>
setEmail(
e.target.value
)}
/>

<input
placeholder="Password"
onChange={(e)=>
setPassword(
e.target.value
)}
/>

<select
onChange={(e)=>
setRole(
e.target.value
)}
>

<option>
Select
</option>

<option>
ADMIN
</option>

<option>
MANAGER
</option>

<option>
USER
</option>

</select>

<button
onClick={save}
>

Add User

</button>

</div>

<div className="card">

<table
className="styled-table"
>

<thead>

<tr>

<th>ID</th>
<th>Name</th>
<th>User</th>
<th>Role</th>
<th>Delete</th>

</tr>

</thead>

<tbody>

{

users.map((u)=>(

<tr key={u.userId}>

<td>
{u.userId}
</td>

<td>
{u.name}
</td>

<td>
{u.username}
</td>

<td>
{u.role}
</td>

<td>

<button
onClick={()=>
remove(
u.userId
)
}
>

Delete

</button>

</td>

</tr>

))

}

</tbody>

</table>

</div>

</div>

</div>

);

}

export default Users;