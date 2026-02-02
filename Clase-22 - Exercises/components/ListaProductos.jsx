import TarjetaProducto from "./TarjetaProducto";

function ListaProductos({ productos, onComprar, onFavorito }) {
  return (
    <div className="lista-favoritos">
      {productos.map((producto) => (
        <TarjetaProducto
          key={producto.id}
          producto={producto}
          onComprar={onComprar}
          onFavorito={onFavorito}
        ></TarjetaProducto>
      ))}
    </div>
  );
}

export default ListaProductos;
