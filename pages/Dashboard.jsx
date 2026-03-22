import React, { useState, useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";
import RecipeForm from "../components/RecipeForm";
import RecipeModal from "../components/RecipeModal";

function Dashboard() {
  const { recipes, deleteRecipe } = useContext(RecipeContext);
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <button onClick={() => setShowForm(true)}>+ Nueva Receta</button>

      {showForm && <RecipeForm onClose={() => setShowForm(false)} />}

      <h2>Mis Recetas</h2>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {recipes.map(r => (
          <div key={r.id} style={{ border: "1px solid gray", padding: "10px", width: "200px", cursor: "pointer" }}>
            <h3>{r.nombre}</h3>
            <button onClick={() => setSelected(r)}>Ver</button>
            <button onClick={() => setEditing(r)}>Editar</button>
            <button onClick={() => deleteRecipe(r.id)}>Borrar</button>
          </div>
        ))}
      </div>

      {selected && <RecipeModal recipe={selected} onClose={() => setSelected(null)} />}
      {editing && <RecipeForm recipeToEdit={editing} onClose={() => setEditing(null)} />}
    </div>
  );
}

export default Dashboard;