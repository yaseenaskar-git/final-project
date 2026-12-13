import EventsAtRio from "../components/Header"
import DeptLogin from "../components/DeptLogin"
import EventsCalendar from "../components/EventsCalendar";
import EventsFooter from "../components/footer"
import "../App.css"

function Home() {
  
  return (
    <main className="app">
      <EventsAtRio />
      <DeptLogin />

      <EventsCalendar />
      <EventsFooter />
    </main>
  )
}

export default Home