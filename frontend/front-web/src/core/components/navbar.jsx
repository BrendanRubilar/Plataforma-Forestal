import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import '../../assets/css/navbar.css';  
import {Dropdown } from 'react-bootstrap';


export default function AppNavbar() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="/">Forest Trading</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/">Inicio</Nav.Link>
            <Nav.Link href="/publications">Publicaciones</Nav.Link>



          </Nav>

          <Nav className="ms-auto">

          <Dropdown>
              <Dropdown.Toggle variant="secondary" id="dropdown-basic">
                Iniciar sesión
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item href="/login">Iniciar sesión</Dropdown.Item>
                <Dropdown.Item href="/register">Registrarse</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          

          <Nav.Link href="/MakePublication">Haz una publicación</Nav.Link>
      

          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
