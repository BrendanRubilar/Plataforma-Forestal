import "../assets/css/register.css";
import React from "react";
import { Container, Row } from "react-bootstrap";
import { BiLogIn } from "react-icons/bi";
import { FaLock, FaUserCircle, FaEnvelope } from "react-icons/fa";

export default function RegisterPage() {
    return (
        <Container className="login-background" fluid>
            <Row className="h-100 d-flex justify-content-center align-items-center">
                <div className="login-div">
                    <h1>Registrarse</h1>
                    <form>
                        <div className="txt_field">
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
                                type="email"
                                name="email"
                                required
                            />
                            <span></span>
                            <label>
                                <FaEnvelope /> Correo Electrónico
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
                        <div className="txt_field">
                            <input
                                type="password"
                                name="confirmPassword"
                                required
                            />
                            <span></span>
                            <label>
                                <FaLock /> Confirmar Contraseña
                            </label>
                        </div>
                        <button type="button" className="login-submit">
                            <BiLogIn style={{ marginRight: "8px" }} />
                            Registrarse
                        </button>
                    </form>
                </div>
            </Row>
        </Container>
    );
}