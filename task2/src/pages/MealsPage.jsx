import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MealCard from "../components/MealCard";

function MealsPage() {
  const { name } = useParams();
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    const fetchMeals = async () => {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`
      );
      const data = await response.json();
      setMeals(data.meals);
    };

    fetchMeals();
  }, [name]);

  return (
    <div>
      <h1>{name} Meals</h1>

      {meals.map((meal) => (
        <MealCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  );
}

export default MealsPage;