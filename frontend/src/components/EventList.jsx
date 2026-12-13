import EventCard from "./EventCard";

// Sample events for testing
const events = [
    {
        id: 1,
        name: "Soccer Match",
        date: "2026-12-15",
        time: "3:00 PM",
        location: "Bob Evans Field",
        category: "Sports"
    },
    {
        id: 2,
        name: "Music Festival",
        date: "2026-12-17",
        time: "6:00 PM",
        location: "Campus Center",
        category: "Social"
    },
    {
        id: 3,
        name: "Basketball Match",
        date: "2026-12-19",
        time: "7:00 PM",
        location: "Newt Oliver Arena",
        category: "Sports"
    }
];

function EventList(props) {
    // Convert selectedDate into YYYY-MM-DD format
    const selectedDate = [
        props.selectedDate.getFullYear(),
        String(props.selectedDate.getMonth() + 1).padStart(2, "0"),
        String(props.selectedDate.getDate()).padStart(2, "0")
    ].join("-");

    // Only keep events matching the selected date
    const filteredEvents = events.filter(function(event) {
        return event.date === selectedDate;
    });

    // Create an EventCard for each matching event
    const eventsList = filteredEvents.map(function(event) {
        return (
            <EventCard
                key={event.id}
                name={event.name}
                date={event.date}
                time={event.time}
                location={event.location}
                category={event.category}
            />
        );
    });

    return (
        <div className="EventList">
            {eventsList.length > 0 ? eventsList : <p>No events scheduled for this date.</p>}
        </div>
    );
}

export default EventList;