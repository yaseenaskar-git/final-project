import "./App.css"
import { BrowserRouter } from "react-router-dom";
import EventRoutes from "./routes/AppRoutes";

function App() {
  
  return (
    <BrowserRouter>
      {/* Navigation links (optional, stays visible on all pages) */}

      {/* Page switching component */}
      <EventRoutes />
    </BrowserRouter>
  )
}

export default App

