import "./login.css";
import React, { useState } from "react";
import { Container, Row } from "react-bootstrap";
import { BiLogIn } from "react-icons/bi";
import { FaLock, FaUserCircle } from "react-icons/fa";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const response = await fetch("http://localhost:8000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (response.ok) {
      const data = await response.json();
      alert("Inicio de sesión exitoso");
      // Guarda el token en el almacenamiento local o en el estado de la aplicación
      localStorage.setItem("token", data.access_token);
      window.location.href = "/user-menu";
    } else {
      alert("Nombre de usuario o contraseña incorrectos");
    }
  };

  return (
    <Container className="login-background" fluid>
      <Row className="h-100 d-flex justify-content-center align-items-center">
        <div className="login-div">
          <h1>Iniciar Sesión</h1>
          <form>
            <div className="txt_field">
              <input
                type="text"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <span></span>
              <label>
                <FaUserCircle /> Usuario
              </label>
            </div>
            <div className="txt_field">
              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span></span>
              <label>
                <FaLock /> Contraseña
              </label>
            </div>
            <div className="d-flex justify-content-end mb-3">
              <a href="/password-recovery" style={{ fontSize: "14px", color: "#ffffff" }}>
                ¿Olvidaste tu contraseña?
              </a>
            </div>
            <button type="button" className="login-submit" onClick={handleLogin}>
              <BiLogIn style={{ marginRight: "8px" }} />
              Iniciar Sesión
            </button>
          </form>
        </div>
      </Row>
    </Container>
  );
}