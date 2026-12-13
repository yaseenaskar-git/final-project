import EventCard from "./EventCard";

function EventList(props) {

    const selectedDate = [
        props.selectedDate.getFullYear(),
        String(props.selectedDate.getMonth() + 1).padStart(2, "0"),
        String(props.selectedDate.getDate()).padStart(2, "0")
    ].join("-");

    const filteredEvents = props.events.filter(function(event) {

        const matchesDate = event.date === selectedDate;

        const matchesCategory =
            props.selectedCategory === "All Athletics Events" ||
            event.category === props.selectedCategory;

        return matchesDate && matchesCategory;
    });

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