import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ListaProyectos from "./components/ListaProyectos";
import Contacto from "./components/Contacto";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ListaProyectos />
      <Contacto />
    </>
  );
}

export default App;