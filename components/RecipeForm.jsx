import React, { useState, useContext, useEffect } from "react";
import { RecipeContext } from "../context/RecipeContext";

function RecipeForm({ recipeToEdit, onClose }) {
  const { addRecipe, updateRecipe } = useContext(RecipeContext);

  const [nombre, setNombre] = useState("");
  const [ingredientes, setIngredientes] = useState([""]);
  const [cantidades, setCantidades] = useState([""]);
  const [pasos, setPasos] = useState([""]);
  const [comentarios, setComentarios] = useState("");

  // Si estamos editando, carga los datos
  useEffect(() => {
    if (recipeToEdit) {
      setNombre(recipeToEdit.nombre);
      setIngredientes(recipeToEdit.ingredientes);
      setCantidades(recipeToEdit.cantidades);
      setPasos(recipeToEdit.pasos);
      setComentarios(recipeToEdit.comentarios);
    }
  }, [recipeToEdit]);

  // Función para guardar receta
  const handleSubmit = (e) => {
    e.preventDefault();

    const recipeData = { nombre, ingredientes, cantidades, pasos, comentarios };

    if (recipeToEdit) {
      updateRecipe(recipeToEdit.id, recipeData); // Editar receta
    } else {
      addRecipe(recipeData); // Crear receta nueva
    }

    // Limpiar formulario
    setNombre("");
    setIngredientes([""]);
    setCantidades([""]);
    setPasos([""]);
    setComentarios("");
    onClose && onClose(); // Cierra modal o formulario si se pasa onClose
  };

  const handleArrayChange = (setter, index, value) => {
    setter(prev => prev.map((v, i) => i === index ? value : v));
  };

  const addField = (setter) => setter(prev => [...prev, ""]);

  return (
    <form onSubmit={handleSubmit} style={{ border: "1px solid gray", padding: "10px", marginBottom: "20px" }}>
      <h3>{recipeToEdit ? "Editar Receta" : "Nueva Receta"}</h3>

      <input
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        placeholder="Nombre de la receta"
        required
        style={{ width: "100%", marginBottom: "5px" }}
      />

      <h4>Ingredientes</h4>
      {ingredientes.map((ing, i) => (
        <div key={i} style={{ display: "flex", gap: "5px", marginBottom: "5px" }}>
          <input
            value={ing}
            onChange={e => handleArrayChange(setIngredientes, i, e.target.value)}
            placeholder="Ingrediente"
            required
            style={{ flex: 2 }}
          />
          <input
            value={cantidades[i]}
            onChange={e => handleArrayChange(setCantidades, i, e.target.value)}
            placeholder="Cantidad"
            required
            style={{ flex: 1 }}
          />
        </div>
      ))}
      <button type="button" onClick={() => { addField(setIngredientes); addField(setCantidades); }}>
        + Agregar Ingrediente
      </button>

      <h4>Pasos</h4>
      {pasos.map((p, i) => (
        <input
          key={i}
          value={p}
          onChange={e => handleArrayChange(setPasos, i, e.target.value)}
          placeholder={`Paso ${i + 1}`}
          required
          style={{ width: "100%", marginBottom: "5px" }}
        />
      ))}
      <button type="button" onClick={() => addField(setPasos)}>+ Agregar Paso</button>

      <h4>Comentarios</h4>
      <textarea
        value={comentarios}
        onChange={e => setComentarios(e.target.value)}
        placeholder="Comentarios extra"
        style={{ width: "100%", marginBottom: "5px" }}
      />

      <button type="submit">{recipeToEdit ? "Guardar cambios" : "Crear receta"}</button>
      {onClose && <button type="button" onClick={onClose}>Cancelar</button>}
    </form>
  );
}

export default RecipeForm;