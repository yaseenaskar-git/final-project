import { useState } from "react";

function DeleteEvent(props) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedEventId, setSelectedEventId] = useState("");

    async function handleDelete(event) {
        event.preventDefault();

        if (!selectedEventId) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/events/${selectedEventId}`,
                {
                    method: "DELETE"
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Could not delete event.");
            }

            props.onDeleteEvent(Number(selectedEventId));

            setSelectedEventId("");
            setIsOpen(false);

        } catch (error) {
            console.error("Error deleting event:", error);
            alert(error.message);
        }
    }

    return (
        <div className="DeleteEventContainer">

            <button
                type="button"
                className="DeleteEvent"
                onClick={() => setIsOpen(!isOpen)}
            >
                Delete Event
            </button>

            {isOpen && (
                <form
                    className="DeleteEventForm"
                    onSubmit={handleDelete}
                >
                    <h2>Delete Athletics Event</h2>

                    <label>Select Event</label>

                    <select
                        value={selectedEventId}
                        onChange={(e) => setSelectedEventId(e.target.value)}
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

                    <button
                        type="submit"
                        disabled={!selectedEventId}
                    >
                        Delete Event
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

export default DeleteEvent;