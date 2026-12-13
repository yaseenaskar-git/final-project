import { useState } from "react";
import filter from "../assets/filter.png";

const categories = [
    "All Athletics Events",
    "Men's Soccer",
    "Men's Soccer JV",
    "Women's Soccer",
    "Women's Basketball",
    "Women's Basketball JV",
    "Men's Basketball",
    "Men's Basketball JV",
    "Softball",
    "Baseball",
    "Volleyball",
    "Rugby",
    "Football"
];

function FilterButton(props) {
    const [isOpen, setIsOpen] = useState(false);
    const [draftCategory, setDraftCategory] = useState(props.selectedCategory);

    function openDropdown() {
        setDraftCategory(props.selectedCategory);
        setIsOpen(true);
    }

    function saveFilter() {
        props.setSelectedCategory(draftCategory);
        setIsOpen(false);
    }

    return (
        <div className="FilterContainer">

            <button
                className="FilterButton"
                onClick={() => {
                    if (isOpen) {
                        setIsOpen(false);
                    } else {
                        openDropdown();
                    }
                }}
            >
                <img src={filter} alt="Filter icon" />
                Filter Events
            </button>

            {props.selectedCategory !== "All Athletics Events" && (
                <span className="FilterOn">FILTER ON</span>
            )}

            {isOpen && (
                <div className="FilterDropdown">

                    <h3>Athletics Department</h3>

                    {categories.map(function(category) {
                        return (
                            <button
                                key={category}
                                className={
                                    draftCategory === category
                                        ? "CategorySelected"
                                        : ""
                                }
                                onClick={() => setDraftCategory(category)}
                            >
                                {category}
                            </button>
                        );
                    })}

                    <button
                        className="SaveFilter"
                        onClick={saveFilter}
                    >
                        Save Filter
                    </button>

                </div>
            )}

        </div>
    );
}

export default FilterButton;