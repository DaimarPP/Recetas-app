import React, { useState } from "react";
import RecipeModal from "../RecipeModal";

function RecipeCardV1() {
  const recipe = {
    nombre: "Receta V1",
    ingredientes: ["Ingrediente1", "Ingrediente2"],
    cantidades: ["1", "2"],
    pasos: ["Paso 1", "Paso 2"],
    comentarios: "Comentario V1",
  };

  const [open, setOpen] = useState(false);

  return (
    <div style={{ border: "1px solid black", padding: "10px", width: "200px", cursor: "pointer", backgroundColor: "#fdd" }}
         onClick={() => setOpen(true)}>
      <h3>{recipe.nombre}</h3>
      <p>Click para ver</p>
      {open && <RecipeModal recipe={recipe} onClose={() => setOpen(false)} />}
    </div>
  );
}

export default RecipeCardV1;