import Tarjeta from "../components/Tarjeta";

function TarjetaProducto({ producto, onCompra, onFavorito }) {
  return (
    <Tarjeta className="producto">
      <div className="imagen-container">
        <img src={producto.imagen} alt={producto.nombre} />
        <button className="favorito" onClick={() => onFavorito(producto.id)}>
          {producto.esFavorito ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="contenido">
        <h3>{producto.nombre}</h3>
        <p className="descripcion">{producto.descripcion}</p>
        <div className="precio">
          <span className="precio-actual">{producto.precio}</span>
          {producto.precioOriginal && (
            <span className="precio-original">${producto.precioOriginal}</span>
          )}
        </div>

        <div className="acciones">
          <button className="btn-compra" onClick={() => onCompra(producto.id)}>
            Comprar
          </button>
          <button className="btndetalles">Ver Detalle</button>
        </div>
      </div>
    </Tarjeta>
  );
}
export default TarjetaProducto;
