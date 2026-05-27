import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function Tasks(){

const role=
localStorage.getItem(
"role"
);

const [tasks,setTasks]=
useState([]);

const [taskName,setTaskName]=
useState("");

const [description,setDescription]=
useState("");

const load=async()=>{

const res=

await axios.get(
"http://localhost:8081/tasks"
);

setTasks(
res.data
);

};

useEffect(()=>{

load();

},[]);

const addTask=
async()=>{

try{

await axios.post(

"http://localhost:8081/tasks",

{

taskName,

description,

status:
"PENDING"

}

);

setTaskName("");

setDescription("");

load();

}

catch{

alert(
"Failed"
);

}

};

const deleteTask=
async(id)=>{

await axios.delete(

`http://localhost:8081/tasks/${id}`

);

load();

};

const updateStatus=
async(
id,
status
)=>{

await axios.put(

`http://localhost:8081/tasks/${id}`,

{

status

}

);

load();

};

return(

<div>

<Sidebar/>

<div className="content">

<h1>

Tasks

</h1>

{

role!=="USER"

&&

<div className="card">

<input
placeholder="Task Name"
value={taskName}
onChange={(e)=>
setTaskName(
e.target.value
)}
/>

<br/><br/>

<input
placeholder="Description"
value={description}
onChange={(e)=>
setDescription(
e.target.value
)}
/>

<br/><br/>

<button
onClick={addTask}
>

Add Task

</button>

</div>

}

<div className="card">

<h2>

All Tasks

</h2>

<table>

<thead>

<tr>

<th>ID</th>

<th>Task</th>

<th>Description</th>

<th>Status</th>

{

role!=="USER"

&&

<th>

Delete

</th>

}

</tr>

</thead>

<tbody>

{

tasks.map(
(t)=>(

<tr
key={
t.taskId
}
>

<td>

{
t.taskId
}

</td>

<td>

{
t.taskName
}

</td>

<td>

{
t.description
}

</td>

<td>

{

role==="USER"

?

<select

value={
t.status
}

onChange={
(e)=>

updateStatus(

t.taskId,

e.target.value

)

}

>

<option>

PENDING

</option>

<option>

IN_PROGRESS

</option>

<option>

COMPLETED

</option>

</select>

:

t.status

}

</td>

{

role!=="USER"

&&

<td>

<button

onClick={()=>

deleteTask(

t.taskId

)

}

>

Delete

</button>

</td>

}

</tr>

)

)

}

</tbody>

</table>

</div>

</div>

</div>

);

}

export default Tasks;