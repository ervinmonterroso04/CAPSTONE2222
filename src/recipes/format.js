/** "45 min" or "1 hr 15 min" from prep + cook minutes. */
export function totalTime({ prep_minutes, cook_minutes }) {
  return minutes(prep_minutes + cook_minutes);
}

export function minutes(total) {
  if (total < 60) return `${total} min`;
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`;
}

/** "1.5 cup flour" -> drops empty parts and trailing zeros. */
export function formatIngredient({ quantity, unit, name }) {
  return [quantity ?? "", unit ?? "", name].filter((part) => part !== "").join(" ");
}
