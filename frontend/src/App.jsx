import EventsAtRio from "./components/Header"
import DeptLogin from "./components/DeptLogin"
import FilterButton from "./components/FilterButton"
import Calendar from "./components/Calendar"
import EventList from "./components/EventList"


function App() {
  
  return (
    // using jsx fragments to keep everything inside one parent element
    <>
      <EventsAtRio />
      <DeptLogin />
      <FilterButton />
      <Calendar  />
      <EventList />

    </>
  )
}

export default App

