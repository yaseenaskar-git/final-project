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

    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setIsSaving(true);

        const newEvent = {
            name,
            category,
            date,
            time,
            location
        };

        try {
            const token = sessionStorage.getItem("token");

            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/events`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(newEvent)
            });

            const savedEvent = await response.json();

            if (!response.ok) {
                throw new Error(savedEvent.error || "Could not save event.");
            }

            props.onAddEvent({
                ...savedEvent,
                time: savedEvent.time.slice(0, 5)
            });

            setName("");
            setCategory("");
            setDate("");
            setTime("");
            setLocation("");

            setIsOpen(false);

        } catch (error) {
            setError(error.message);
        } finally {
            setIsSaving(false);
        }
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

                    {error && <p className="FormError">{error}</p>}

                    <button type="submit" disabled={isSaving}>
                        {isSaving ? "Saving..." : "Save Event"}
                    </button>

                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        disabled={isSaving}
                    >
                        Cancel
                    </button>

                </form>
            )}

        </div>
    );
}

export default CreateEvent;