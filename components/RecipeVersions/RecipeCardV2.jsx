import React, { useState } from "react";
import RecipeModal from "../RecipeModal";
import "../../styles.css";

function RecipeCardV2({ recipe }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="recipe-card"
      style={{ backgroundColor: "#d0f0ff", borderRadius: "10px" }}
      onClick={() => setOpen(true)}
    >
      <h3>{recipe.nombre}</h3>
      <p>{recipe.ingredientes.length} ingredientes</p>

      {open && <RecipeModal recipe={recipe} onClose={() => setOpen(false)} />}
    </div>
  );
}

export default RecipeCardV2;