import { useState, useEffect } from "react";
import "../components/PerfilUsuario.css";

function PerfilUsuario() {
  const [usuario, setUsuario] = useState({
    nombre: "María García",
    edad: 28,
    profesion: "Desarrolladora Frontend",
    seguidores: 150,
  });

  //const [nuevoSeguidor, setNuevoSeguidor] = useState(0);

  // Efecto que se ejecuta cuando cambian los seguidores
  useEffect(() => {
    console.log(`Nuevo total de seguidores: ${usuario.seguidores}`);
  }, [usuario.seguidores]);

  const agregarSeguidor = () => {
    setUsuario({ ...usuario, seguidores: usuario.seguidores + 1 });
  };
  return (
    <div className="paint">
      <h2>{usuario.nombre}</h2>
      <p>Edad:{usuario.edad}</p>
      <p>Pofesion:{usuario.profesion}</p>
      <p>Seguidores:{usuario.seguidores}</p>

      <button onClick={agregarSeguidor}>➕ Agregar Seguidor</button>
    </div>
  );
}

export default PerfilUsuario;
