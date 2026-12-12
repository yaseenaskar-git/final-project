import trash from "../assets/trash.png"

function DeleteEvent(){
    return (
        <button className="DeleteEvent">
            <img src={trash} alt="Trash icon"/>
            Delete Event
        </button>
    )
}

export default DeleteEvent