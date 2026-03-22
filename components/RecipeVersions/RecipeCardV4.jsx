import React, { useState } from "react";
import RecipeModal from "../RecipeModal";
import "../../styles.css";

function RecipeCardV4({ recipe }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="recipe-card"
      style={{ backgroundColor: "#333", color: "white" }}
      onClick={() => setOpen(true)}
    >
      <h3>{recipe.nombre}</h3>
      <p>{recipe.pasos.length} pasos</p>

      {open && <RecipeModal recipe={recipe} onClose={() => setOpen(false)} />}
    </div>
  );
}

export default RecipeCardV4;