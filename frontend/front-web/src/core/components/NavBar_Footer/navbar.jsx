import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import "./navbar.css";
import { Dropdown } from "react-bootstrap";
import { useEffect, useState } from "react";
import logo from "./logo.png";
export default function AppNavbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    alert("Sesión cerrada");
    window.location.href = "/";
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="/">
          <img
            src={logo}
            width="30"
            height="30"
            className="d-inline-block align-top"
            alt="Logo"
          />{" "}
          Forest Trading
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {isLoggedIn && (
              <>
                <Nav.Link href="/search-map">Mapa</Nav.Link>
                <Nav.Link href="/admin">Admin Panel</Nav.Link>
              </>
            )}
          </Nav>

          <Nav className="ms-auto">
            {isLoggedIn ? (
              <>
                <Dropdown>
                  <Dropdown.Toggle variant="secondary" id="dropdown-basic">
                    Mi Cuenta
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item href="/user-menu">Perfil</Dropdown.Item>
                    <Dropdown.Item onClick={handleLogout}>
                      Cerrar sesión
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </>
            ) : (
              <>
                <Dropdown>
                  <Dropdown.Toggle variant="secondary" id="dropdown-basic">
                    Iniciar sesión
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item href="/login">Iniciar sesión</Dropdown.Item>
                    <Dropdown.Item href="/register">Registrarse</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
