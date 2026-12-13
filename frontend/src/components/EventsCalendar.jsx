import { useState } from "react";
import Calendar from "./Calendar";
import EventList from "./EventList";

function EventsCalendar() {
    // Keeps track of the currently selected date
    const [selectedDate, setSelectedDate] = useState(new Date());

    return (
        <div className="EventsCalendar">
            <Calendar
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
            />

            <EventList selectedDate={selectedDate} />
        </div>
    );
}

export default EventsCalendar;