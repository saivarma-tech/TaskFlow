import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import "../styles/app.css";

function Assignments() {

const [users,setUsers]=useState([]);
const [tasks,setTasks]=useState([]);
const [assignments,setAssignments]=useState([]);

const [userId,setUserId]=useState("");
const [taskId,setTaskId]=useState("");

useEffect(()=>{

loadUsers();
loadTasks();
loadAssignments();

},[]);

const loadUsers=async()=>{
const res=await axios.get("http://localhost:8081/users");
setUsers(res.data);
};

const loadTasks=async()=>{
const res=await axios.get("http://localhost:8081/tasks");
setTasks(res.data);
};

const loadAssignments=async()=>{
const res=await axios.get("http://localhost:8081/assignments");
setAssignments(res.data);
};

const assign=async()=>{

if(!userId || !taskId){
alert("Select both");
return;
}

await axios.post(
"http://localhost:8081/assignments",
{
user:{ userId },
task:{ taskId }
}
);

loadAssignments();

setUserId("");
setTaskId("");

};

return(

<div>

<Sidebar/>

<div className="content">

<div className="card">

<h1>Assignments</h1>

<select
value={userId}
onChange={(e)=>setUserId(e.target.value)}
>

<option>Select User</option>

{users.map(u=>(
<option value={u.userId}>
{u.name}
</option>
))}

</select>

<br/><br/>

<select
value={taskId}
onChange={(e)=>setTaskId(e.target.value)}
>

<option>Select Task</option>

{tasks.map(t=>(
<option value={t.taskId}>
{t.title}
</option>
))}

</select>

<br/><br/>

<button onClick={assign}>
Assign Task
</button>

</div>

<div className="card">

<h2>Assignments</h2>

<table className="styled-table">

<thead>

<tr>
<th>ID</th>
<th>User</th>
<th>Task</th>
</tr>

</thead>

<tbody>

{assignments.map(a=>(
<tr key={a.assignmentId}>
<td>{a.assignmentId}</td>
<td>{a.user?.name}</td>
<td>{a.task?.title}</td>
</tr>
))}

</tbody>

</table>

</div>

</div>

</div>

);

}

export default Assignments;