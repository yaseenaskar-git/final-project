import EventsAtRio from "../components/Header"
import FilterButton from "../components/FilterButton"
import EventsFooter from "../components/footer"
import CreateEvent from "../components/createEvent"
import EditEvent from "../components/editEvent"
import DeleteEvent from "../components/deleteEvent"
import EventsCalendar from "../components/EventsCalendar";
import "../App.css"

function DeptDashboard() {
  
  return (
    <main className="app">
        <EventsAtRio />
        <CreateEvent />
        <EditEvent />
        <DeleteEvent />
        <FilterButton />
        <EventsCalendar />
        <EventsFooter />
    </main>
  )
}

export default DeptDashboard