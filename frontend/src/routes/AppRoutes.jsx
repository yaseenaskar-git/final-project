// using react routes to create routes for different pages
import { Routes, Route } from "react-router-dom";
import Home from "../pages/home"
import Login from "../pages/login"
import DeptDashboard from "../pages/deptDashboard"

function EventRoutes(){
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/deptdashboard" element={<DeptDashboard />} />
      </Routes>
    )
}

export default EventRoutes