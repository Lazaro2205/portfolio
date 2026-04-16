import { Button } from "antd";
import { GithubOutlined, MailOutlined, WhatsAppOutlined } from "@ant-design/icons";
import foto from "../assets/foto.jpg";
function Hero() {
  return (
    <section className="hero" id0="hero">
      <div className="hero-content">
        
        <img src={foto} alt="Lázaro" className="avatar" />

        <div>
          <h1>Hola, soy Lázaro</h1>
          <p>Analista en Sistemas - Estudiante</p>

          <p>
            Soy un apasionado desarrollador con conocimientos en usp de JavaScript, React y diferentes tecnologias para el desarrollo de software.
          </p>

        <div className="hero-buttons">
  <Button
    shape="circle"
    icon={<GithubOutlined />}
    onClick={() => window.open("https://github.com/Lazaro2205", "_blank")}
  />

  <Button
    shape="circle"
    icon={<MailOutlined />}
    onClick={() =>
      window.open("mailto:ruidavetslazaro@email.com", "_blank")
    }
  />

  <Button
    shape="circle"
    icon={<WhatsAppOutlined />}
    onClick={() =>
      window.open("https://wa.me/5493535638233", "_blank")
    }
  />
</div>

        </div>
      </div>
    </section>
  );
}

export default Hero;