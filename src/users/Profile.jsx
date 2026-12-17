import { useParams, useSearchParams } from "react-router";
import RecipeCard from "../components/RecipeCard";
import Pagination from "../components/Pagination";
import useApi from "../components/useApi";
import NotFound from "../layout/NotFound";

/** A user's public profile and their recipes. */
export default function Profile() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const page = Math.max(1, Number(params.get("page")) || 1);
  const { data: profile, error, loading } = useApi(`/users/${id}?page=${page}`);

  if (error?.status === 404) return <NotFound />;
  if (error) return <output className="error">{error.message}</output>;
  if (loading && !profile) return <p className="muted">Loading…</p>;

  return (
    <>
      <div className="profile-header">
        <div className="avatar" aria-hidden>
          {profile.avatar_url ? <img src={profile.avatar_url} alt="" /> : profile.username[0].toUpperCase()}
        </div>
        <div>
          <h1>@{profile.username}</h1>
          {profile.bio && <p>{profile.bio}</p>}
          <p className="muted">
            {profile.total} {profile.total === 1 ? "recipe" : "recipes"} · joined {new Date(profile.created_at).getFullYear()}
          </p>
        </div>
      </div>
      <h2>Recipes by @{profile.username}</h2>
      {profile.recipes.length === 0 ? (
        <p className="muted">No recipes yet.</p>
      ) : (
        <div className="recipe-grid">
          {profile.recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
      <Pagination page={profile.page} totalPages={profile.totalPages} basePath={`/users/${id}`} />
    </>
  );
}
