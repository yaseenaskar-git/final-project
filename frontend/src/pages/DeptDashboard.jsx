import { useState, useEffect } from "react";

import EventsAtRio from "../components/Header";
import EventsFooter from "../components/footer";
import CreateEvent from "../components/CreateEvent";
import EditEvent from "../components/EditEvent";
import DeleteEvent from "../components/DeleteEvent";
import EventsCalendar from "../components/EventsCalendar";
import FilterButton from "../components/FilterButton";
import { initialEvents } from "../components/eventsData";

import "../App.css";

function DeptDashboard() {

    const [events, setEvents] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(
        "All Athletics Events"
    );

    useEffect(() => {
    fetch("http://localhost:5000/api/events")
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

    function addEvent(newEvent) {
        setEvents(function(previousEvents) {
            return [...previousEvents, newEvent];
        });
    }

    function updateEvent(updatedEvent) {
        setEvents(function(previousEvents) {
            return previousEvents.map(function(event) {
                return event.id === updatedEvent.id
                    ? updatedEvent
                    : event;
            });
        });
    }

    function deleteEvent(eventId) {
    setEvents(function(previousEvents) {
        return previousEvents.filter(function(event) {
            return event.id !== eventId;
        });
    });
}

    return (
        <main className="app">

            <EventsAtRio />

            <div className="DepartmentActions">

                <CreateEvent onAddEvent={addEvent} />

                <EditEvent
                    events={events}
                    onUpdateEvent={updateEvent}
                />

                <DeleteEvent
                    events={events}
                    onDeleteEvent={deleteEvent}
                />

                <FilterButton
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                />

            </div>

            <EventsCalendar
                events={events}
                selectedCategory={selectedCategory}
            />

            <EventsFooter />

        </main>
    );
}

export default DeptDashboard;