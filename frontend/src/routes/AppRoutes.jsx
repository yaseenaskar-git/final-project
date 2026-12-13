// using react routes to create routes for different pages
import { Routes, Route } from "react-router-dom";

import Home from "../pages/home";
import Login from "../pages/login";
import DeptDashboard from "../pages/deptDashboard";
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