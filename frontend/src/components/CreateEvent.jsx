import { useState } from "react";
import plus from "../assets/plus.png";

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

function CreateEvent(props) {
    const [isOpen, setIsOpen] = useState(false);

    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [location, setLocation] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const newEvent = {
            id: Date.now(),
            name: name,
            category: category,
            date: date,
            time: time,
            location: location
        };

        props.onAddEvent(newEvent);

        // Clear the form
        setName("");
        setCategory("");
        setDate("");
        setTime("");
        setLocation("");

        // Close the form
        setIsOpen(false);
    }

    return (
        <div className="CreateEventContainer">

            <button
                type="button"
                className="CreateEvent"
                onClick={() => setIsOpen(!isOpen)}
            >
                <img src={plus} alt="plus icon" />
                Create Event
            </button>

            {isOpen && (
                <form
                    className="CreateEventForm"
                    onSubmit={handleSubmit}
                >

                    <h2>Create Athletics Event</h2>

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

                    <button type="submit">Save Event</button>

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

export default CreateEvent;