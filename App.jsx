import React, { useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import { RecipeProvider } from "./context/RecipeContext";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const { user } = useContext(AuthContext);

  return (
    <RecipeProvider>
      <div style={{ padding: "20px" }}>
        <h1>Recetas App</h1>
        {user ? <Dashboard /> : <Login />}
      </div>
    </RecipeProvider>
  );
}

export default App;