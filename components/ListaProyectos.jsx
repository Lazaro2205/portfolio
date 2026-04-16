import { Card, Button } from "antd";
import proyectos from "../data/proyectos";

function ListaProyectos() {
  return (
    <section id="proyectos">
      <h2>Proyectos</h2>

      <div className="grid">
        {proyectos.map((p) => (
          <Card key={p.id} title={p.titulo}>
            <p>{p.descripcion}</p>
            <p>{p.tecnologias.join(", ")}</p>

            <Button type="primary" href={p.link} target="_blank">
              Ver proyecto
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default ListaProyectos;