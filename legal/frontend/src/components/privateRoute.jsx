import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({children, requiredRole})=>{
    const user = JSON.parse(localStorage.getItem("User"));

  if (!user) return <Navigate to="/login" replace />;

    if (requiredRole && user.role !== requiredRole){
        return <Navigate to="/dashboard" replace/>
    }

    return children;
}

export default PrivateRoute
