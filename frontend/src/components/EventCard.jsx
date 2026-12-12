
function EventCard(props) {
    return(
        //JSX uses className not class
        <div className="eventCard">     
            <p>{props.name}</p>
            <p>Date: {props.date}</p>
            <p>Time: {props.time}</p>
            <p>Location: {props.location}</p>
            <p>{props.category}</p>  
        </div>
    )
    
}

export default EventCard