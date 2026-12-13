// using react routes to create routes for different pages
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home.jsx";
import Login from "../pages/Login.jsx";
import DeptDashboard from "../pages/DeptDashboard.jsx";
import ProtectedRoute from "../components/ProtectedRoute";

function EventRoutes() {
    return (
        <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            {/* Protected department route */}
            <Route
                path="/deptdashboard"
                element={
                    <ProtectedRoute>
                        <DeptDashboard />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}

export default EventRoutes;