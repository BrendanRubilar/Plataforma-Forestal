import React, { useState } from "react";
import { Container, Row, Form } from "react-bootstrap";
import "../assets/css/publicationPanel.css";
import "bootstrap-icons/font/bootstrap-icons.css";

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
    const [currentStep, setCurrentStep] = useState(1); // Maneja el paso actual
    const [formData, setFormData] = useState({
        title: "",
        region: "",
        street: "",
        number: "",
        description: "",
        price:"",
        squareMeters: "",
        location:""

    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value }); // Actualiza los datos del formulario
    };

    const goToNextStep = () => {
        setCurrentStep((prev) => prev + 1); // Avanza al siguiente paso
    };

    const goToPreviousStep = () => {
        setCurrentStep((prev) => prev - 1); // Regresa al paso anterior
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
                                type="text"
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
                                type="text"
                                name="squareMeters"
                                value={formData.squareMeters}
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
                                    className="btn btn-primary next-button"
                                    onClick={goToNextStep}
                                >
                                    <p>
                                        Siguiente <i className="bi bi-arrow-right-circle"></i>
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
