import EventsAtRio from "./components/Header"
import DeptLogin from "./components/DeptLogin"
import FilterButton from "./components/FilterButton"
import Calendar from "./components/Calendar"
import EventList from "./components/EventList"
import EventsFooter from "./components/footer"
import "./App.css"

function App() {
  
  return (
    // using jsx fragments to keep everything inside one parent element
    <main className="app">
      <EventsAtRio />
      <DeptLogin />
      <FilterButton />
      <Calendar  />
      <EventList />
      <EventsFooter />
    </ main>
  )
}

export default App

