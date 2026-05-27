import { useEffect,useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function Admin(){

const [users,setUsers]=useState(0);
const [teams,setTeams]=useState(0);
const [tasks,setTasks]=useState(0);
const [assignments,setAssignments]=useState(0);

useEffect(()=>{

load();

},[]);

const load=async()=>{

try{

const u=
await axios.get(
"http://localhost:8081/users"
);

const tm=
await axios.get(
"http://localhost:8081/teams"
);

const tk=
await axios.get(
"http://localhost:8081/tasks"
);

const a=
await axios.get(
"http://localhost:8081/assignments"
);

setUsers(
u.data?.length||0
);

setTeams(
tm.data?.length||0
);

setTasks(
tk.data?.length||0
);

setAssignments(
a.data?.length||0
);

}
catch(err){

console.log(
err
);

}

};

return(

<div>

<Sidebar/>

<div className="content">

<h1>

Admin Dashboard

</h1>

<div className="stats-grid">

<div className="card">
<h2>Users</h2>
<h1>{users}</h1>
</div>

<div className="card">
<h2>Teams</h2>
<h1>{teams}</h1>
</div>

<div className="card">
<h2>Tasks</h2>
<h1>{tasks}</h1>
</div>

<div className="card">
<h2>Assignments</h2>
<h1>{assignments}</h1>
</div>

</div>

</div>

</div>

);

}

export default Admin;