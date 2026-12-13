import EventCard from "./EventCard";

// Sample athletics events for testing
const events = [
    {
        id: 1,
        name: "Men's Soccer Match",
        date: "2026-12-15",
        time: "3:00 PM",
        location: "Bob Evans Field",
        category: "Men's Soccer"
    },
    {
        id: 2,
        name: "Women's Basketball Match",
        date: "2026-12-15",
        time: "6:00 PM",
        location: "Newt Oliver Arena",
        category: "Women's Basketball"
    },
    {
        id: 3,
        name: "Men's Soccer JV Match",
        date: "2026-12-17",
        time: "2:00 PM",
        location: "Bob Evans Field",
        category: "Men's Soccer JV"
    },
    {
        id: 4,
        name: "Men's Basketball Match",
        date: "2026-12-17",
        time: "7:00 PM",
        location: "Newt Oliver Arena",
        category: "Men's Basketball"
    },
    {
        id: 5,
        name: "Softball Practice",
        date: "2026-12-19",
        time: "10:00 AM",
        location: "Softball Field",
        category: "Softball"
    },
    {
        id: 6,
        name: "Women's Soccer Match",
        date: "2026-12-19",
        time: "1:00 PM",
        location: "Bob Evans Field",
        category: "Women's Soccer"
    }
];

function EventList(props) {

    // Convert selected date into YYYY-MM-DD format
    const selectedDate = [
        props.selectedDate.getFullYear(),
        String(props.selectedDate.getMonth() + 1).padStart(2, "0"),
        String(props.selectedDate.getDate()).padStart(2, "0")
    ].join("-");

    // Filter events by selected date and category
    const filteredEvents = events.filter(function(event) {

        const matchesDate = event.date === selectedDate;

        const matchesCategory =
            props.selectedCategory === "All Athletics Events" ||
            event.category === props.selectedCategory;

        return matchesDate && matchesCategory;
    });

    // Create an EventCard for every matching event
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
            {eventsList.length > 0
                ? eventsList
                : <p>No events scheduled for this date and category.</p>
            }
        </div>
    );
}

export default EventList;