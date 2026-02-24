import React from "react";

function MealCard({ meal }) {

  if (!meal) {
    return null;
  }

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={meal.strMealThumb}
        className="card-img-top"
        alt={meal.strMeal}
      />

      <div className="card-body text-center">
        <h5 className="card-title">{meal.strMeal}</h5>
      </div>
    </div>
  );
}

export default MealCard;