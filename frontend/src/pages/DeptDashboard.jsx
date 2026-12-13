import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import EventsAtRio from "../components/Header";
import EventsFooter from "../components/footer";
import CreateEvent from "../components/CreateEvent";
import EditEvent from "../components/EditEvent";
import DeleteEvent from "../components/DeleteEvent";
import EventsCalendar from "../components/EventsCalendar";
import FilterButton from "../components/FilterButton";

import "../App.css";

function DeptDashboard() {

    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(
        "All Athletics Events"
    );

    // Retrieve events from backend
    useEffect(() => {
        fetch(fetch(`${import.meta.env.VITE_API_URL}/api/events`))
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

    // Add event
    function addEvent(newEvent) {
        setEvents(function(previousEvents) {
            return [...previousEvents, newEvent];
        });
    }

    // Update event
    function updateEvent(updatedEvent) {
        setEvents(function(previousEvents) {
            return previousEvents.map(function(event) {
                return event.id === updatedEvent.id
                    ? updatedEvent
                    : event;
            });
        });
    }

    // Delete event
    function deleteEvent(eventId) {
        setEvents(function(previousEvents) {
            return previousEvents.filter(function(event) {
                return event.id !== eventId;
            });
        });
    }

    // Logout
    function handleLogout() {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("department");

        navigate("/login");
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

                <button onClick={handleLogout}>
                    Logout
                </button>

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