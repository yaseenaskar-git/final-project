import EventsAtRio from "../components/Header"
import FilterButton from "../components/FilterButton"
import Calendar from "../components/Calendar"
import EventList from "../components/EventList"
import EventsFooter from "../components/footer"
import CreateEvent from "../components/createEvent"
import EditEvent from "../components/editEvent"
import DeleteEvent from "../components/deleteEvent"
import "../App.css"

function DeptDashboard() {
  
  return (
    <main className="app">
        <EventsAtRio />
        <CreateEvent />
        <EditEvent />
        <DeleteEvent />
        <FilterButton />
        <Calendar  />
        <EventList />
        <EventsFooter />
    </main>
  )
}

export default DeptDashboard