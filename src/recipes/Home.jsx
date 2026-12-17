import { useSearchParams } from "react-router";
import RecipeCard from "../components/RecipeCard";
import Pagination from "../components/Pagination";
import useApi from "../components/useApi";

/** Home: the newest recipes, 12 per page. */
export default function Home() {
  const [params] = useSearchParams();
  const page = Math.max(1, Number(params.get("page")) || 1);
  const { data, error, loading } = useApi(`/recipes?page=${page}`);

  return (
    <>
      <div className="page-header">
        <h1>Latest recipes</h1>
      </div>
      {loading && !data && <p className="muted">Loading recipes…</p>}
      {error && <output className="error">{error.message}</output>}
      {data && data.recipes.length === 0 && <p className="muted">No recipes yet. Be the first to share one!</p>}
      {data && (
        <>
          <div className="recipe-grid">
            {data.recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
          <Pagination page={data.page} totalPages={data.totalPages} />
        </>
      )}
    </>
  );
}
