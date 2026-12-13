import EventsAtRio from "../components/Header"
import DeptLogin from "../components/DeptLogin"
import EventsCalendar from "../components/EventsCalendar";
import EventsFooter from "../components/Footer"
import "../App.css"
import { useState, useEffect } from "react";
import FilterButton from "../components/FilterButton";
function Home() {
  const [events, setEvents] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(
      "All Athletics Events"
  );
  useEffect(() => {
      fetch(`${import.meta.env.VITE_API_URL}/api/events`)
          .then(response => response.json())
          .then(data => {
              const formattedEvents = data.map(event => ({
                  ...event,
                  time: event.time.slice(0, 5)
              }));

              setEvents(formattedEvents);
          })
          .catch(error => {
              console.error("Error retrieving events:", error);
          });
  }, []);

  return (
    <main className="app">
      <EventsAtRio />
      <DeptLogin />
      <FilterButton
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
      />
      <EventsCalendar
          events={events}
          selectedCategory={selectedCategory}
      />
      <EventsFooter />
      
    </main>
  )
}

export default Home