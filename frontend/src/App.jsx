import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home"
import Login from "./pages/login"
import DeptDashboard from "./pages/deptDashboard"

function App() {
  
  return (
    <BrowserRouter>
      {/* Navigation links (optional, stays visible on all pages) */}

      {/* Page switching area */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/deptdashboard" element={<DeptDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

