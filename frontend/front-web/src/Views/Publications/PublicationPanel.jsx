import React, { useState, useEffect } from "react";
import { Container, Row, Form } from "react-bootstrap";
import "./publicationPanel.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useNavigate } from 'react-router-dom';

const chileRegions = [
    "Región de Arica y Parinacota",
    "Región de Tarapacá",
    "Región de Antofagasta",
    "Región de Atacama",
    "Región de Coquimbo",
    "Región de Valparaíso",
    "Región Metropolitana",
    "Región de O’Higgins",
    "Región del Maule",
    "Región del Ñuble",
    "Región del Biobío",
    "Región de La Araucanía",
    "Región de Los Ríos",
    "Región de Los Lagos",
    "Región de Aysén",
    "Región de Magallanes"
];

const PublicationPanel = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            fetch("http://localhost:8000/users/me", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
                .then((response) => {
                    if (response.ok) {
                        return response.json();
                    } else {
                        throw new Error("No autorizado");
                    }
                })
                .then((data) => {
                    console.log("Usuario autenticado:", data);
                })
                .catch((error) => {
                    console.error(error);
                    localStorage.removeItem("token");
                    navigate("/");
                });
        } else {
            navigate("/");
        }
    }, [navigate]);

    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        title: "",
        region: "",
        street: "",
        number: "",
        description: "",
        price: "",
        square_meters: "",
        location: "",
        map_coords: ""


    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const goToNextStep = () => {
        setCurrentStep((prev) => prev + 1);
    };

    const goToPreviousStep = () => {
        setCurrentStep((prev) => prev - 1);
    };

    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        try {
            const response = await fetch('http://localhost:8000/publications/', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const error = await response.json();
                console.error("Detalles del error:", error);
                throw new Error(error.detail || 'Error al enviar los datos');
            }

            const data = await response.json();
            setMessage(data.message || 'Datos enviados exitosamente');
            alert("Publicación registrada");

        } catch (error) {
            const errorMessage = typeof error.message === 'string' ? error.message : 'Ha ocurrido un error desconocido';
            setMessage(`Error: ${errorMessage}`);
        }
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <>
                        <div className="txt_field2">
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleInputChange}
                                required
                            />
                            <span></span>
                            <label>Título de publicación</label>
                        </div>

                        <Form.Group className="form-group region-group" controlId="region">
                            <Form.Label>Región</Form.Label>
                            <Form.Select
                                type="text"
                                name="region"
                                value={formData.region}
                                onChange={handleInputChange}
                                required
                            >
                                <option value="" disabled>
                                    Selecciona una región
                                </option>
                                {chileRegions.map((region) => (
                                    <option key={region} value={region}>
                                        {region}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>

                        <div className="street_number">

                            <div className="txt_field2">
                                <input
                                    type="text"
                                    name="street"
                                    value={formData.street}
                                    onChange={handleInputChange}
                                    required
                                />
                                <span></span>
                                <label>Calle</label>
                            </div>

                            <div className="txt_field2">
                                <input
                                    type="text"
                                    name="number"
                                    value={formData.number}
                                    onChange={handleInputChange}
                                    required
                                />
                                <span></span>
                                <label>Número</label>
                            </div>


                        </div>


                    </>
                );

            case 2:
                return (
                    <>
                        <div className="txt_field2">
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleInputChange}
                                required
                            />
                            <span></span>
                            <label>Precio</label>
                        </div>

                        <div className="txt_field2">
                            <input
                                type="number"
                                name="square_meters"
                                value={formData.square_meters}
                                onChange={handleInputChange}
                                required
                            />
                            <span></span>
                            <label>Metros Cuadrados</label>
                        </div>

                        <div className="txt_field2">
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleInputChange}
                                required
                            />
                            <span></span>
                            <label>Ubicación</label>
                        </div>


                        <div className="txt_field2">
                            <input
                                type="text"
                                name="map_coords"
                                value={formData.map_coords}
                                onChange={handleInputChange}
                                required
                            />
                            <span></span>
                            <label>Coordenadas de mapa</label>
                        </div>

                        

                        <Form.Group className="mb-3" controlId="description">
                            <Form.Label>Descripción</Form.Label>
                            <Form.Control
                                as="textarea"
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows={5}
                                placeholder="Escribe aquí una descripción detallada"
                                className="custom-textarea"
                            />
                            {message && <p>{message}</p>}
                        </Form.Group>
                    </>
                );

            case 3:
                return (
                    <div>
                        <h2>Resumen</h2>
                        <p><strong>Título:</strong> {formData.title}</p>
                        <p><strong>Región:</strong> {formData.region}</p>
                        <p><strong>Dirección:</strong> {formData.street}, <strong></strong> {formData.number}</p>
                        <p><strong>Características principales: </strong> {formData.price} , {formData.squareMeters} m², {formData.location}</p>
                        <p><strong>Descripción:</strong> {formData.description}</p>
                        <p><strong>Coordenadas de mapa:</strong> {formData.map_coords}</p>


                        <p>Puedes confirmar o regresar para editar tus datos.</p>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <Container className="panel-background" fluid>
            <Row className="h-100 customRow d-flex justify-content-center align-items-center">
                <form>
                    <div className="panel-div">
                        <h1>Crear Publicación</h1>
                        <p>Paso {currentStep} de 3</p>
                        {renderStep()}
                        <div className="button-container">
                            {currentStep > 1 && (
                                <button
                                    type="button"
                                    className="btn btn-secondary prev-button"
                                    onClick={goToPreviousStep}
                                >
                                    <p>
                                        Anterior <i className="bi bi-arrow-left-circle"></i>
                                    </p>
                                </button>
                            )}
                            {currentStep < 3 ? (
                                <button
                                    type="button"
                                    className="btn btn-primary next-button"
                                    onClick={goToNextStep}
                                >
                                    <p>
                                        Siguiente <i className="bi bi-arrow-right-circle"></i>
                                    </p>
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    className="btn btn-success"
                                    onClick={handleSubmit}
                                >
                                    <p>
                                        Enviar <i className="bi bi-check-circle"></i>
                                    </p>
                                </button>

                            )}
                        </div>
                    </div>
                </form>
            </Row>
        </Container>
    );
};

export default PublicationPanel;
