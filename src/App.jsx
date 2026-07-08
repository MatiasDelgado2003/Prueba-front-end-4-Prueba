import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import MenuPizarra from "./components/MenuPizarra";
import { obtenerPlatos } from "./services/api";

function App() {
  const [menu, setMenu] = useState(() => {
    try {
      const guardado = localStorage.getItem("cocina_chilena_menu");
      return guardado ? JSON.parse(guardado) : [];
    } catch (error) {
      console.error("Error cargando datos:", error);
      return [];
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const cargarPlatos = async () => {
    setLoading(true);
    setError("");

    try {
      const platos = await obtenerPlatos();

      if (menu.length === 0) {
        setMenu(platos);
      }
    } catch (err) {
      setError("No se pudieron cargar los platos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarPlatos();
  }, []);

  useEffect(() => {
    localStorage.setItem("cocina_chilena_menu", JSON.stringify(menu));
  }, [menu]);

  const editarPrecio = (id, nuevoPrecio) => {
    const precio = Number(nuevoPrecio);

    if (Number.isNaN(precio) || precio < 0) {
      alert("Ingrese un precio válido.");
      return;
    }

    setMenu(
      menu.map((plato) =>
        plato.idMeal === id
          ? { ...plato, precio }
          : plato
      )
    );
  };

  const eliminarPlato = (id) => {
    setMenu(menu.filter((plato) => plato.idMeal !== id));
  };

  if (loading) {
    return <h2>Cargando menú...</h2>;
  }

  if (error) {
    return (
      <>
        <h2>{error}</h2>
        <button onClick={cargarPlatos}>Reintentar</button>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <MenuPizarra
        menu={menu}
        editarPrecio={editarPrecio}
        eliminarPlato={eliminarPlato}
      />
    </>
  );
}

export default App;


