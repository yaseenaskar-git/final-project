// using react routes to create routes for different pages
import { Routes, Route } from "react-router-dom";

import Home from "../pages/home.jsx";
import Login from "../pages/login.jsx";
import DeptDashboard from "../pages/deptDashboard.jsx";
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