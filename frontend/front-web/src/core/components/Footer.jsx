import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import '../../assets/css/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col md={4}>
            <h5>Contacto</h5>
            <p>foresttrading@cdia.cl</p>
          </Col>
          <Col md={4}>
            <h5>Dirección</h5>
            <p>13-14 Calle Los petruchos, Irithyll del Valle Boreal</p>
          </Col>
          <Col md={4}>
            <h5>Políticas</h5>
            <ul className="footer-list">
              <li><a href="/politica-privacidad">Terminos y condiciones</a></li>
            </ul>
          </Col>
        </Row>
        <Row className="mt-3">
          <Col md={12} className="text-center">
            <p>&copy; 2025 Forest Trading. Todos los derechos reservados.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;