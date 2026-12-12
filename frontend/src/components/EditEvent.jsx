import pen from "../assets/pen.png"


function EditEvent(){
    return (
        <button className="EditEvent">
            <img src={pen} alt="pen icon" />
            Edit Event
        </button>
    )
}

export default EditEvent