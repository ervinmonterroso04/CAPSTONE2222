import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { apiFetch } from "../api";
import { useAuth } from "../auth/AuthContext";
import useApi from "../components/useApi";
import NotFound from "../layout/NotFound";
import { formatIngredient, minutes } from "./format";

/** One recipe's full details, with Edit/Delete for its author. */
export default function RecipeDetail() {
  const { id } = useParams();
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const { data: recipe, error, loading } = useApi(`/recipes/${id}`);
  const [deleteError, setDeleteError] = useState(null);

  if (error?.status === 404) return <NotFound />;
  if (error) return <output className="error">{error.message}</output>;
  if (loading || !recipe) return <p className="muted">Loading…</p>;

  const isOwner = user?.id === recipe.author_id;

  const onDelete = async () => {
    if (!window.confirm(`Delete "${recipe.title}"? This can't be undone.`)) return;
    try {
      await apiFetch(`/recipes/${recipe.id}`, { method: "DELETE", token });
      navigate(`/users/${user.id}`);
    } catch (e) {
      setDeleteError(e.message);
    }
  };

  return (
    <article className="recipe-detail">
      {recipe.image_url && <img className="hero" src={recipe.image_url} alt={recipe.title} />}
      <h1>{recipe.title}</h1>
      <p className="muted">
        by <Link to={`/users/${recipe.author_id}`}>@{recipe.author_username}</Link>
      </p>
      <p className="meta">
        Prep {minutes(recipe.prep_minutes)} · Cook {minutes(recipe.cook_minutes)} · Serves {recipe.servings}
      </p>
      {recipe.description && <p>{recipe.description}</p>}

      {isOwner && (
        <div className="actions">
          <Link className="button" to={`/recipes/${recipe.id}/edit`}>Edit</Link>
          <button className="danger" onClick={onDelete}>Delete</button>
        </div>
      )}
      {deleteError && <output className="error">{deleteError}</output>}

      <div className="recipe-columns">
        <section>
          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ing) => (
              <li key={ing.id}>{formatIngredient(ing)}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Steps</h2>
          <ol>
            {recipe.steps.map((step) => (
              <li key={step.id}>{step.instruction}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
