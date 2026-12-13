import { useState } from "react";
import Calendar from "./Calendar";
import EventList from "./EventList";
import FilterButton from "./FilterButton";

function EventsCalendar() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedCategory, setSelectedCategory] = useState("All Athletics Events");

    return (
        <div className="EventsCalendar">

            <FilterButton
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
            />

            <Calendar
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
            />

            <EventList
                selectedDate={selectedDate}
                selectedCategory={selectedCategory}
            />

        </div>
    );
}

export default EventsCalendar;