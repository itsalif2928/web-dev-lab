import React, { useState } from "react";
import CategoryCard from "../components/CategoryCard";

function CategoryPage() {

    const [categories, setCategories] = useState([]);

    const fetchCategories = async () => {
        const response = await fetch(
            "https://www.themealdb.com/api/json/v1/1/categories.php"
        );
        const data = await response.json();
        setCategories(data.categories);
    };

    return (
        <div className="container">
            <div className="row pt-3">
                <div className="col-12">
                    <button 
                        className="btn btn-primary"
                        onClick={fetchCategories}
                    >
                        View Meal Categories
                    </button>
                </div>
            </div>

            <div className="row mt-4">
                {categories.map((category) => (
                    <div className="col-md-4 mb-3" key={category.idCategory}>
                        <CategoryCard category={category} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CategoryPage;