function PlatoCard({ plato, editarPrecio, eliminarPlato }) {
  return (
    <div className="plato-card">
      <img src={plato.strMealThumb} alt={plato.strMeal} />

      <h3>{plato.strMeal}</h3>

      <p>
        <strong>Precio:</strong> ${plato.precio.toLocaleString("es-CL")}
      </p>

      <p>
        <strong>Estado:</strong>{" "}
        {plato.disponible ? "Disponible" : "No disponible"}
      </p>

      <div className="botones">
        <button
          className="editar"
          onClick={() => {
            const nuevoPrecio = prompt(
              "Ingrese el nuevo precio:",
              plato.precio
            );

            if (nuevoPrecio !== null) {
              editarPrecio(plato.idMeal, nuevoPrecio);
            }
          }}
        >
          Editar
        </button>

        <button
          className="eliminar"
          onClick={() => eliminarPlato(plato.idMeal)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default PlatoCard;