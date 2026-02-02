import "./App.css";

import PerfilUsuario from "./components/PerfilUsuario";
import ListaTareas from "./components/ListaTareas";

function App() {
  return (
    <>
      <div className="App">
        <header className="App-header">
          <h1>🚀 Mi Primera App en React</h1>
          <PerfilUsuario />
          <ListaTareas></ListaTareas>
        </header>
      </div>
    </>
  );
}

export default App;
