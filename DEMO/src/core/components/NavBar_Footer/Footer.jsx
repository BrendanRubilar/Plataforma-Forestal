import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col md={4}>
            <h5>Contacto</h5>
            <p>
              <a
                href="https://www.linkedin.com/in/brendanrubilarvivanco/"
                target="_blank"
                rel="noopener noreferrer"
              >
                in/brendanrubilarvivanco/
              </a>
            </p>
            <p>+569 -------</p>

          </Col>
          <Col md={4}>
            <h5>Dirección</h5>
            <p>Oficina Concepción: Edmundo Larenas 410, Concepción</p>
            <p>Oficina Santiago: High bridge</p>

          </Col>
          <Col md={4}>
            <h5>Sobre nosotros</h5>
            <ul className="footer-list">
              <li><Link to="/terms">Terminos y condiciones</Link></li>
            </ul>

            <ul className="footer-list">    
              <li><Link to="/about-us">¿Quiénes somos?</Link></li>
            </ul>
          </Col>
        </Row>
        <Row className="mt-3">
          <Col md={12} className="text-center">
            <p>&copy; 2025 Brendan Rubilar Vivanco. Todos los derechos reservados.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;