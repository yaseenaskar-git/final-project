import { useState } from "react";
import Calendar from "./Calendar";
import EventList from "./EventList";
import { initialEvents } from "./eventsData";

function EventsCalendar(props) {
    const [selectedDate, setSelectedDate] = useState(new Date());

    const events = props.events || initialEvents;

    return (
        <div className="EventsCalendar">

            <Calendar
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
            />

            <EventList
                selectedDate={selectedDate}
                selectedCategory={props.selectedCategory || "All Athletics Events"}
                events={events}
            />

        </div>
    );
}

export default EventsCalendar;