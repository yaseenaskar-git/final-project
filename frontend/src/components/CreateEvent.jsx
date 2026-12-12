import plus from "../assets/plus.png"

function CreateEvent(){
    return (
        <button className="CreateEvent">
            <img src={plus} alt="plus icon"/> 
            Create Event
        </button>
    )
}

export default CreateEvent