import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "../styles/app.css";

function Teams(){

const [teamName,setTeamName]=useState("");

const [description,setDescription]=useState("");

const [teams,setTeams]=useState([]);

useEffect(()=>{

loadTeams();

},[]);

const loadTeams=async()=>{

const res=
await axios.get(
"http://localhost:8081/teams"
);

setTeams(
res.data
);

};

const saveTeam=
async()=>{

await axios.post(

"http://localhost:8081/teams",

{

teamName,
description

}

);

alert(
"Team Added"
);

setTeamName("");

setDescription("");

loadTeams();

};

const deleteTeam=
async(id)=>{

await axios.delete(

`http://localhost:8081/teams/${id}`

);

loadTeams();

};

return(

<div>

<Sidebar/>

<div className="content">

<div className="card">

<h1>
Teams
</h1>

<input
placeholder="Team Name"
value={teamName}
onChange={(e)=>
setTeamName(
e.target.value
)}
/>

<input
placeholder="Description"
value={description}
onChange={(e)=>
setDescription(
e.target.value
)}
/>

<button
onClick={saveTeam}
>

Add Team

</button>

</div>

<div className="card">

<h2>

All Teams

</h2>

<table
className="styled-table"
>

<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Description</th>

<th>Delete</th>

</tr>

</thead>

<tbody>

{

teams.map((t)=>(

<tr key={t.teamId}>

<td>
{t.teamId}
</td>

<td>
{t.teamName}
</td>

<td>
{t.description}
</td>

<td>

<button
onClick={()=>
deleteTeam(
t.teamId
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

export default Teams;