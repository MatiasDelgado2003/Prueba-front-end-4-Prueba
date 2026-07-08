const API_URL = "https://www.themealdb.com/api/json/v1/1/filter.php?a=Chile";

export async function obtenerPlatos() {
  const respuesta = await fetch(API_URL);

  if (!respuesta.ok) {
    throw new Error("Error al obtener los platos");
  }

  const datos = await respuesta.json();

  return datos.meals.map((plato) => ({
    ...plato,
    precio: 0,
    disponible: true,
  }));
}