import { Link } from "react-router-dom";

function CategoryCard({ category }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{category.strCategory}</h3>
      <img
        src={category.strCategoryThumb}
        alt={category.strCategory}
        width="200"
      />
      <p>{category.strCategoryDescription.slice(0, 100)}...</p>

      <Link to={`/category/${category.strCategory}`}>
        View Food
      </Link>
    </div>
  );
}

export default CategoryCard;