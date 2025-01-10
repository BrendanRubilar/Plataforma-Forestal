import "../assets/css/login.css";
import React from "react";
import { Container, Row } from "react-bootstrap";
import { BiLogIn } from "react-icons/bi";
import { FaLock, FaUserCircle } from "react-icons/fa";

export default function LoginPage() {
  return (
    <Container className="login-background" fluid>
      <Row className="h-100 d-flex justify-content-center align-items-center">
        <div className="login-div">
          <h1>Iniciar Sesión</h1>
          <form>
            <div className="txt_field2">
              <input
                type="text"
                name="username"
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
                required
              />
              <span></span>
              <label>
                <FaLock /> Contraseña
              </label>
            </div>
            <div className="d-flex justify-content-end mb-3">
              <a href="/forgot-password" style={{ fontSize: "14px", color: "#ffffff" }}>
                ¿Olvidaste tu contraseña?
              </a>
            </div>
            <button type="button" className="login-submit">
              <BiLogIn style={{ marginRight: "8px" }} />
              Iniciar Sesión
            </button>
          </form>
        </div>
      </Row>
    </Container>
  );
}
