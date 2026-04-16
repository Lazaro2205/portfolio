import { Button } from "antd";

function Contacto() {
  return (
    <section id="contacto">
      <h2>Trabajemos juntos</h2>

      <p>¿Tenés un proyecto en mente? Contactame!</p>

      <Button
        type="primary"
        onClick={() =>
          window.location.href =
            "mailto:ruidavetslazaro@email.com?subject=Trabajo&body=Hola Lázaro, quiero contactarte"
        }
      >
        Enviar mensaje
      </Button>
    </section>
  );
}

export default Contacto;