import { Link } from "react-router";
import { totalTime } from "../recipes/format";

/** A clickable card used in the home and profile grids. */
export default function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipes/${recipe.id}`} className="recipe-card">
      <div className="recipe-card-image">
        {recipe.image_url ? <img src={recipe.image_url} alt="" loading="lazy" /> : <span aria-hidden>🍽</span>}
      </div>
      <div className="recipe-card-body">
        <h3>{recipe.title}</h3>
        <p className="muted">
          {totalTime(recipe)} · by @{recipe.author_username}
        </p>
      </div>
    </Link>
  );
}
