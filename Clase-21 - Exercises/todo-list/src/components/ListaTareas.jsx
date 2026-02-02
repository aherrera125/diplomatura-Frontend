import { useEffect, useState } from "react";

function ListaTareas() {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState("");

  useEffect(() => {
    console.log("La lista de tareas cambió");
  }, [tareas]);

  const addTask = () => {
    setTareas([
      ...tareas,
      { id: tareas.length + 1, texto: nuevaTarea, completada: false },
    ]);
    setNuevaTarea("");
  };

  const taskCompleted = (id, checked) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: checked } : tarea
      )
    );
  };

  return (
    <>
      <h1>To Do list</h1>
      <label>Tarea </label>
      <input
        type="text"
        onChange={(e) => setNuevaTarea(e.target.value)}
      ></input>
      <button onClick={addTask}>Agregar</button>
      <ul>
        {tareas.map((tarea) => (
          <li key={tarea.id}>
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={(e) => taskCompleted(tarea.id, e.target.checked)}
            ></input>
            {tarea.texto} {tarea.completada ? "✅" : "❌"}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListaTareas;
