import Sidebar from "../components/Sidebar";

function Dashboard(){

const username=
localStorage.getItem(
"username"
);

const role=
localStorage.getItem(
"role"
);

return(

<div>

<Sidebar/>

<div className="content">

<h1>

Dashboard

</h1>

<div className="card">

<h2>

Welcome {username}

</h2>

<h3>

Role:
{role}

</h3>

</div>

</div>

</div>

);

}

export default Dashboard;