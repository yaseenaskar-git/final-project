import EventCard from "./EventCard";

function EventList(){
    return(
        <div className="eventList" >
            <EventCard name="test" date="test" time="test" location="test" category="test" />
            <EventCard name="secondtest" date="test" time="test" location="test" category="test" />
        </div>
    )
}

export default EventList