import React, { useState } from "react";
import RecipeModal from "../RecipeModal";
import "../../styles.css";

function RecipeCardV3({ recipe }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="recipe-card"
      style={{ backgroundColor: "#fff", border: "2px dashed gray" }}
      onClick={() => setOpen(true)}
    >
      <h4>{recipe.nombre}</h4>
      <small>Click para ver receta</small>

      {open && <RecipeModal recipe={recipe} onClose={() => setOpen(false)} />}
    </div>
  );
}

export default RecipeCardV3;