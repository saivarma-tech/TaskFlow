import { useNavigate } from "react-router-dom";

function Sidebar(){

const navigate=
useNavigate();

const username=
localStorage.getItem(
"username"
);

const role=
localStorage.getItem(
"role"
);

const logout=()=>{

localStorage.clear();

window.location="/";

};

return(

<div className="sidebar">

<h1>

TaskFlow

</h1>

<h2>

Logged in as

</h2>

<h3>

{username}

</h3>

<ul>

<li
onClick={()=>
navigate(
"/dashboard"
)
}
>

Dashboard

</li>

{role==="ADMIN"&&(

<>

<li
onClick={()=>
navigate(
"/users"
)
}
>

Users

</li>

<li
onClick={()=>
navigate(
"/teams"
)
}
>

Teams

</li>

<li
onClick={()=>
navigate(
"/tasks"
)
}
>

Tasks

</li>

<li
onClick={()=>
navigate(
"/assignments"
)
}
>

Assignments

</li>

</>

)}

{role==="MANAGER"&&(

<>

<li
onClick={()=>
navigate(
"/teams"
)
}
>

Teams

</li>

<li
onClick={()=>
navigate(
"/tasks"
)
}
>

Tasks

</li>

</>

)}

{role==="USER"&&(

<li
onClick={()=>
navigate(
"/tasks"
)
}
>

My Tasks

</li>

)}

</ul>

<button
onClick={logout}
>

Logout

</button>

</div>

);

}

export default Sidebar;