import {
BrowserRouter,
Routes,
Route
}
from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Teams from "./pages/Teams";
import Tasks from "./pages/Tasks";
import Assignments from "./pages/Assignments";
import Admin from "./pages/Admin";

function App(){

return(

<BrowserRouter>

<Routes>



<Route
path="/"
element={<Login/>}
/>

<Route
path="/signup"
element={<Signup/>}
/>

<Route
path="/dashboard"
element={<Dashboard/>}
/>

<Route
path="/users"
element={<Users/>}
/>

<Route
path="/teams"
element={<Teams/>}
/>

<Route
path="/tasks"
element={<Tasks/>}
/>

<Route
path="/assignments"
element={<Assignments/>}
/>

<Route
path="/admin"
element={<Admin/>}
/>

</Routes>

</BrowserRouter>

);

}

export default App;