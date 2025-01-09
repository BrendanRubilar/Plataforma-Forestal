import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import Flag from "react-world-flags"; // Importamos la librería
import '../../assets/css/contactform.css';

const ContactForm = () => {
  const [selectedCountry, setSelectedCountry] = useState('CL');

  const handleCountryChange = (event) => {
    setSelectedCountry(event.target.value);
  };

  return (
    <Form className="contact-form">
      <h2>Solicitar contacto</h2>

      <Form.Group className="form-group" controlId="name">
        <Form.Label>Nombre</Form.Label>
        <Form.Control type="text" placeholder="Ingresa tu nombre" required />
      </Form.Group>

      <Form.Group className="form-group" controlId="email">
        <Form.Label>Correo Electrónico</Form.Label>
        <Form.Control type="email" placeholder="Ingresa tu correo" required />
      </Form.Group>

      <Form.Group className="form-group phone-group" controlId="phone">
        <Form.Label>Teléfono</Form.Label>
        <div className="phone-input-container">
          <Form.Select
            className="country-selector"
            value={selectedCountry}
            onChange={handleCountryChange}
            required
          >
            <option value="CL">
              <Flag code="CL" style={{ width: '20px', height: '15px', marginRight: '10px' }} /> Chile (+56)
            </option>
            <option value="AR">
              <Flag code="AR" style={{ width: '20px', height: '15px', marginRight: '10px' }} /> Argentina (+54)
            </option>
            <option value="PE">
              <Flag code="PE" style={{ width: '20px', height: '15px', marginRight: '10px' }} /> Perú (+51)
            </option>
            <option value="CO">
              <Flag code="CO" style={{ width: '20px', height: '15px', marginRight: '10px' }} /> Colombia (+57)
            </option>
          </Form.Select>
          <Form.Control type="tel" placeholder="Ingresa tu teléfono" required />
        </div>
      </Form.Group>

      <Button type="submit" className="submit-btn">Enviar Información</Button>
    </Form>
  );
};

export default ContactForm;
