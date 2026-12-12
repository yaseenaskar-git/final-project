
function EventCard(props) {
    return(
        //JSX uses className not class
        <div className="EventCard">     
            <p>{props.name}</p>
            <p>Date: {props.date}</p>
            <p>Time: {props.time}</p>
            <p>Location: {props.location}</p>
            <p>{props.category}</p>  
        </div>
    )
    
}

export default EventCard