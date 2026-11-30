import "./passwordrecovery.css";
import React, { useState } from "react";
import { Container, Row } from "react-bootstrap";
import { BiSend } from "react-icons/bi";
import { FaEnvelope, FaKey } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function PasswordRecoveryPage() {
    const [email, setEmail] = useState("");
    const [verificationCode, setVerificationCode] = useState("");
    const navigate = useNavigate();

    const handlePasswordRecovery = async () => {
        const response = await fetch("http://localhost:8000/recover-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, verificationCode }),
        });

        if (response.ok) {
            alert(
                "En la demo no se envían correos reales. Puedes volver a iniciar sesión con cualquier usuario y contraseña."
            );
            navigate("/login");
        } else {
            alert("Error al enviar el código de verificación");
        }
    };

    return (
        <Container className="password-recovery-background" fluid>
            <Row className="h-100 d-flex justify-content-center align-items-center">
                <div className="password-recovery-div">
                    <h1>Recuperar Contraseña</h1>
                    <form>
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
                                <FaEnvelope /> Ingresar Correo
                            </label>
                        </div>
                        <div className="code_container">
                            <div className="txt_field">
                                <input
                                    type="text"
                                    name="verificationCode"
                                    value={verificationCode}
                                    onChange={(e) => setVerificationCode(e.target.value)}
                                    required
                                />
                                <span></span>
                                <label>
                                    <FaKey /> Código de Verificación
                                </label>
                            </div>

                            <button type="button" className="button-code" >
                                Solicitar Código
                            </button>


                        </div>

                        <button type="button" className="password-recovery-submit" onClick={handlePasswordRecovery}>
                            <BiSend style={{ marginRight: "8px" }} />
                            Enviar Código
                        </button>
                    </form>
                </div>
            </Row>
        </Container>
    );
}