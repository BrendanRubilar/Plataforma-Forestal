import "./register.css";
import React, { useState } from "react";
import { Container, Row } from "react-bootstrap";
import { BiLogIn } from "react-icons/bi";
import { FaLock, FaUserCircle, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = async () => {
        if (password !== confirmPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }

        const response = await fetch("http://localhost:8000/users/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ username, email, password }),
        });

        const responseLogin = await fetch("http://localhost:8000/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ username, password }),
          });

        if (response.ok) {
            alert("Usuario registrado exitosamente");
            const data = await responseLogin.json();
            localStorage.setItem("token", data.access_token);
            navigate("/user-menu");

        } else {
            const data = await response.json();
            alert(`Error: ${data.detail}`);
        }
    };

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
                                type="email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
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
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                            <span></span>
                            <label>
                                <FaLock /> Confirmar Contraseña
                            </label>
                        </div>
                        <button type="button" className="login-submit" onClick={handleRegister}>
                            <BiLogIn style={{ marginRight: "8px" }} />
                            Registrarse
                        </button>
                    </form>
                </div>
            </Row>
        </Container>
    );
}