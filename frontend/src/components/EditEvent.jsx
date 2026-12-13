import { useState } from "react";

const categories = [
    "Men's Soccer",
    "Men's Soccer JV",
    "Women's Soccer",
    "Women's Basketball",
    "Women's Basketball JV",
    "Men's Basketball",
    "Men's Basketball JV",
    "Softball",
    "Baseball",
    "Volleyball",
    "Rugby",
    "Football"
];

function EditEvent(props) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedEventId, setSelectedEventId] = useState("");
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [location, setLocation] = useState("");

    function handleEventSelect(eventId) {
        setSelectedEventId(eventId);

        const selectedEvent = props.events.find(function(event) {
            return event.id === Number(eventId);
        });

        if (selectedEvent) {
            setName(selectedEvent.name);
            setCategory(selectedEvent.category);
            setDate(selectedEvent.date);
            setTime(selectedEvent.time);
            setLocation(selectedEvent.location);
        }
    }

    function handleSubmit(event) {
        event.preventDefault();

        const updatedEvent = {
            id: Number(selectedEventId),
            name: name,
            category: category,
            date: date,
            time: time,
            location: location
        };

        props.onUpdateEvent(updatedEvent);

        setSelectedEventId("");
        setName("");
        setCategory("");
        setDate("");
        setTime("");
        setLocation("");
        setIsOpen(false);
    }

    return (
        <div className="EditEventContainer">

            <button
                type="button"
                className="EditEvent"
                onClick={() => setIsOpen(!isOpen)}
            >
                Edit Event
            </button>

            {isOpen && (
                <form className="EditEventForm" onSubmit={handleSubmit}>

                    <h2>Edit Athletics Event</h2>

                    <label>Select Event</label>

                    <select
                        value={selectedEventId}
                        onChange={(e) => handleEventSelect(e.target.value)}
                        required
                    >
                        <option value="">Select an event</option>

                        {props.events.map(function(event) {
                            return (
                                <option key={event.id} value={event.id}>
                                    {event.name} - {event.date}
                                </option>
                            );
                        })}
                    </select>

                    <label>Event Name</label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Category</label>

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    >
                        <option value="">Select a category</option>

                        {categories.map(function(category) {
                            return (
                                <option key={category} value={category}>
                                    {category}
                                </option>
                            );
                        })}
                    </select>

                    <label>Date</label>

                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />

                    <label>Time</label>

                    <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                    />

                    <label>Location</label>

                    <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={!selectedEventId}>
                        Save Changes
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                    >
                        Cancel
                    </button>

                </form>
            )}

        </div>
    );
}

export default EditEvent;