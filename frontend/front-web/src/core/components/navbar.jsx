import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import '../../assets/css/navbar.css';  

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

          <Nav.Link href="/login">Iniciar sesión</Nav.Link>
          <Nav.Link href="/MakePublication">Haz una publicación</Nav.Link>
      

          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
