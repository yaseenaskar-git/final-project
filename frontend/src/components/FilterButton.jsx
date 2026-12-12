import filter from "../assets/filter.png"

function FilterButton(){
    return (
        <button>
            <img src={filter} alt="Filter icon"></img>
            Filter Events
        </button>
    )
}

export default FilterButton