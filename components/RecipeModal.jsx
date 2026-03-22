import React from "react";

function RecipeModal({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      backgroundColor: "rgba(0,0,0,0.5)", display: "flex",
      justifyContent: "center", alignItems: "center",
      zIndex: 1000
    }}>
      <div style={{ backgroundColor: "white", padding: "20px", maxWidth: "500px" }}>
        <h2>{recipe.nombre}</h2>
        <h3>Ingredientes:</h3>
        <ul>
          {recipe.ingredientes.map((ing, i) => (
            <li key={i}>{ing} - {recipe.cantidades[i]}</li>
          ))}
        </ul>
        <h3>Pasos:</h3>
        <ol>
          {recipe.pasos.map((paso, i) => <li key={i}>{paso}</li>)}
        </ol>
        <p><strong>Comentarios:</strong> {recipe.comentarios}</p>
        <button onClick={onClose}>Cerrar</button>
      </div>
    </div>
  );
}

export default RecipeModal;