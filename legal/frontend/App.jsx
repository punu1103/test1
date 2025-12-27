import React from "react";
import {BrowserRouter, Route,Routes,Router } from "react-router-dom";
import LoginForm from "./src/components/LoginForm1";
import Home from "./src/components/Dashboard1";
import BusinessDashboard from "./src/components/BusinessDashboard";
import PrivateRoute from "./src/components/privateRoute";

const App = ()=>{

    const user = JSON.parse(localStorage.getItem("User"));

return(
    <>
        <Routes>
            <Route path="/" element={<LoginForm/>}/>
            <Route path="/login" element={<LoginForm/>}/>
            <Route path="/dashboard" element={<PrivateRoute><Home/></PrivateRoute>}/>
            <Route path="/businessdashboard" element={ <PrivateRoute requiredRole="Business-User"><BusinessDashboard/></PrivateRoute> }/>
        </Routes>
        </>
)    
}

export default App