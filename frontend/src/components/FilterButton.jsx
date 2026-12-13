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
    const [draftCategory, setDraftCategory] = useState(
        props.selectedCategory
    );

    function saveFilter() {
        props.setSelectedCategory(draftCategory);
        setIsOpen(false);
    }

    function resetFilter() {
        props.setSelectedCategory("All Athletics Events");
        setDraftCategory("All Athletics Events");
        setIsOpen(false);
    }

    return (
        <div className="FilterContainer">

            <button
                className="FilterButton"
                onClick={() => setIsOpen(!isOpen)}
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
                                type="button"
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
                        type="button"
                        className="SaveFilter"
                        onClick={saveFilter}
                    >
                        Save Filter
                    </button>

                    <button
                        type="button"
                        className="ResetFilter"
                        onClick={resetFilter}
                    >
                        Reset Filter
                    </button>

                </div>
            )}

        </div>
    );
}

export default FilterButton;