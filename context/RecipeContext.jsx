import React, { createContext, useState } from "react";

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([
    {
      id: 1,
      nombre: "Tortilla de Patatas",
      ingredientes: ["Patatas", "Huevos", "Cebolla"],
      cantidades: ["3", "4", "1"],
      pasos: ["Pelar patatas", "Freír patatas y cebolla", "Mezclar con huevos y cuajar"],
      comentarios: "Servir caliente",
    },
  ]);

  const addRecipe = (recipe) => setRecipes([...recipes, { id: Date.now(), ...recipe }]);
  const updateRecipe = (id, updated) =>
    setRecipes(recipes.map(r => r.id === id ? { ...r, ...updated } : r));
  const deleteRecipe = (id) => setRecipes(recipes.filter(r => r.id !== id));

  return (
    <RecipeContext.Provider value={{ recipes, addRecipe, updateRecipe, deleteRecipe }}>
      {children}
    </RecipeContext.Provider>
  );
};