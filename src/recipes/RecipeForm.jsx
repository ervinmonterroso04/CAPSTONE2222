import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import { apiFetch } from "../api";
import { useAuth } from "../auth/AuthContext";
import NotFound from "../layout/NotFound";

const UNITS = ["tsp", "tbsp", "cup", "oz", "lb", "g", "kg", "ml", "l", "clove", "can", "pinch", "slice"];

let nextKey = 0;
const newIngredient = (ing = {}) => ({ key: nextKey++, quantity: ing.quantity ?? "", unit: ing.unit ?? "", name: ing.name ?? "" });
const newStep = (step = {}) => ({ key: nextKey++, instruction: step.instruction ?? "" });

const EMPTY = {
  title: "",
  description: "",
  image_url: "",
  prep_minutes: "",
  cook_minutes: "",
  servings: "",
};

/** Moves item i of a list up (-1) or down (+1). */
function move(list, i, direction) {
  const j = i + direction;
  if (j < 0 || j >= list.length) return list;
  const copy = [...list];
  [copy[i], copy[j]] = [copy[j], copy[i]];
  return copy;
}

/** Create (/recipes/new) or edit (/recipes/:id/edit) a recipe. */
export default function RecipeForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const [fields, setFields] = useState(EMPTY);
  const [ingredients, setIngredients] = useState([newIngredient()]);
  const [steps, setSteps] = useState([newStep()]);
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);
  const [loadState, setLoadState] = useState(isEdit ? "loading" : "ready");
  const [ownerId, setOwnerId] = useState(null);

  // When editing, pre-fill the form with the saved recipe.
  useEffect(() => {
    if (!isEdit) return;
    apiFetch(`/recipes/${id}`)
      .then((recipe) => {
        setOwnerId(recipe.author_id);
        setFields({
          title: recipe.title,
          description: recipe.description ?? "",
          image_url: recipe.image_url ?? "",
          prep_minutes: recipe.prep_minutes,
          cook_minutes: recipe.cook_minutes,
          servings: recipe.servings,
        });
        setIngredients(recipe.ingredients.map(newIngredient));
        setSteps(recipe.steps.map(newStep));
        setLoadState("ready");
      })
      .catch((e) => setLoadState(e.status === 404 ? "missing" : "error"));
  }, [id, isEdit]);

  if (loadState === "missing") return <NotFound />;
  if (loadState === "error") return <output className="error">Could not load this recipe.</output>;
  if (loadState === "loading" || (isEdit && !user)) return <p className="muted">Loading…</p>;
  // Only the author may edit; everyone else goes back to the recipe page.
  if (isEdit && ownerId !== user.id) return <Navigate to={`/recipes/${id}`} replace />;

  const setField = (name) => (e) => setFields({ ...fields, [name]: e.target.value });
  const setIngredient = (i, name, value) =>
    setIngredients(ingredients.map((ing, j) => (j === i ? { ...ing, [name]: value } : ing)));
  const setStep = (i, value) => setSteps(steps.map((s, j) => (j === i ? { ...s, instruction: value } : s)));

  /** Same rules as the server, so most errors show before submitting. */
  const validate = () => {
    const problems = [];
    if (!fields.title.trim()) problems.push("Title is required.");
    if (fields.prep_minutes === "") problems.push("Prep time is required.");
    if (fields.cook_minutes === "") problems.push("Cook time is required.");
    if (!(Number(fields.servings) >= 1)) problems.push("Servings must be at least 1.");
    if (!ingredients.some((ing) => ing.name.trim())) problems.push("Add at least one ingredient.");
    if (!steps.some((s) => s.instruction.trim())) problems.push("Add at least one step.");
    return problems;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const problems = validate();
    setErrors(problems);
    if (problems.length) return;

    setSaving(true);
    const body = {
      ...fields,
      ingredients: ingredients.map(({ quantity, unit, name }) => ({ quantity, unit, name })),
      steps: steps.map(({ instruction }) => ({ instruction })),
    };
    try {
      const saved = await apiFetch(isEdit ? `/recipes/${id}` : "/recipes", {
        method: isEdit ? "PUT" : "POST",
        token,
        body,
      });
      navigate(`/recipes/${saved.id}`);
    } catch (err) {
      setErrors([err.message]);
      setSaving(false);
    }
  };

  return (
    <form className="recipe-form" onSubmit={onSubmit} noValidate>
      <h1>{isEdit ? "Edit recipe" : "Share a recipe"}</h1>
      {errors.length > 0 && (
        <ul className="error">
          {errors.map((msg) => (
            <li key={msg}>{msg}</li>
          ))}
        </ul>
      )}

      <label>
        Title *
        <input value={fields.title} onChange={setField("title")} maxLength={100} />
      </label>
      <label>
        Description
        <textarea value={fields.description} onChange={setField("description")} rows={3} />
      </label>
      <label>
        Image URL
        <input type="url" placeholder="https://…" value={fields.image_url} onChange={setField("image_url")} />
      </label>
      <div className="row-3">
        <label>
          Prep (min) *
          <input type="number" min="0" value={fields.prep_minutes} onChange={setField("prep_minutes")} />
        </label>
        <label>
          Cook (min) *
          <input type="number" min="0" value={fields.cook_minutes} onChange={setField("cook_minutes")} />
        </label>
        <label>
          Servings *
          <input type="number" min="1" value={fields.servings} onChange={setField("servings")} />
        </label>
      </div>

      <fieldset>
        <legend>Ingredients *</legend>
        <datalist id="units">
          {UNITS.map((u) => (
            <option key={u} value={u} />
          ))}
        </datalist>
        {ingredients.map((ing, i) => (
          <div className="ingredient-row" key={ing.key}>
            <input aria-label="Quantity" placeholder="Qty" type="number" min="0" step="any" value={ing.quantity} onChange={(e) => setIngredient(i, "quantity", e.target.value)} />
            <input aria-label="Unit" placeholder="Unit" list="units" value={ing.unit} onChange={(e) => setIngredient(i, "unit", e.target.value)} />
            <input aria-label="Ingredient name" placeholder="Ingredient name" value={ing.name} onChange={(e) => setIngredient(i, "name", e.target.value)} />
            <RowButtons
              onUp={() => setIngredients(move(ingredients, i, -1))}
              onDown={() => setIngredients(move(ingredients, i, 1))}
              onRemove={() => setIngredients(ingredients.filter((_, j) => j !== i))}
              canRemove={ingredients.length > 1}
            />
          </div>
        ))}
        <button type="button" className="link" onClick={() => setIngredients([...ingredients, newIngredient()])}>
          + Add ingredient
        </button>
      </fieldset>

      <fieldset>
        <legend>Steps *</legend>
        {steps.map((step, i) => (
          <div className="step-row" key={step.key}>
            <span className="step-number">{i + 1}.</span>
            <textarea aria-label={`Step ${i + 1}`} placeholder="Describe this step" rows={2} value={step.instruction} onChange={(e) => setStep(i, e.target.value)} />
            <RowButtons
              onUp={() => setSteps(move(steps, i, -1))}
              onDown={() => setSteps(move(steps, i, 1))}
              onRemove={() => setSteps(steps.filter((_, j) => j !== i))}
              canRemove={steps.length > 1}
            />
          </div>
        ))}
        <button type="button" className="link" onClick={() => setSteps([...steps, newStep()])}>
          + Add step
        </button>
      </fieldset>

      <div className="actions">
        <button type="button" onClick={() => navigate(-1)}>Cancel</button>
        <button className="primary" disabled={saving}>{saving ? "Saving…" : "Save recipe"}</button>
      </div>
    </form>
  );
}

function RowButtons({ onUp, onDown, onRemove, canRemove }) {
  return (
    <span className="row-buttons">
      <button type="button" title="Move up" aria-label="Move up" onClick={onUp}>↑</button>
      <button type="button" title="Move down" aria-label="Move down" onClick={onDown}>↓</button>
      <button type="button" title="Remove" aria-label="Remove" onClick={onRemove} disabled={!canRemove}>✕</button>
    </span>
  );
}
