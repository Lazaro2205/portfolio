import { Menu } from "antd";

const items = [
  { key: "1", label: <a href="#hero">Inicio</a> },
  { key: "2", label: <a href="#proyectos">Proyectos</a> },
  { key: "3", label: <a href="#contacto">Contacto</a> },
];

function Navbar() {
  return <Menu mode="horizontal" items={items} className="navbar" />;
}

export default Navbar;