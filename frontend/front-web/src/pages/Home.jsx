import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import '../assets/css/home.css'; // Asegúrate de tener el archivo CSS
import Footer from '../core/components/Footer';

const Home = () => {
    const [index, setIndex] = useState(0);  // Controla el índice del carrusel

    const handleSelect = (selectedIndex) => {
        setIndex(selectedIndex);
    };

    const handlePrev = () => {
        setIndex((prevIndex) => (prevIndex - 1 + 3) % 3); // Decrementa el índice, y usa el número total de imágenes (3 en este caso)
    };

    const handleNext = () => {
        setIndex((prevIndex) => (prevIndex + 1) % 3); // Incrementa el índice, y usa el número total de imágenes (3 en este caso)
    };

    // Si quieres que el carrusel cambie automáticamente cada cierto tiempo
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % 3); // Cambia automáticamente cada 5 segundos
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <Container fluid className="home-container">
                {/* Carrusel */}
                <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-indicators">
                        <button type="button" onClick={() => handleSelect(0)} className={index === 0 ? 'active' : ''} aria-current="true" aria-label="Slide 1"></button>
                        <button type="button" onClick={() => handleSelect(1)} className={index === 1 ? 'active' : ''} aria-label="Slide 2"></button>
                        <button type="button" onClick={() => handleSelect(2)} className={index === 2 ? 'active' : ''} aria-label="Slide 3"></button>
                    </div>
                    <div className="carousel-inner">
                        <div className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                            <img src="/images/banner.jpg" className="d-block w-100" alt="Imagen 1" />
                        </div>
                        <div className={`carousel-item ${index === 1 ? 'active' : ''}`}>
                            <img src="/images/banner.jpg" className="d-block w-100" alt="Imagen 2" />
                        </div>
                        <div className={`carousel-item ${index === 2 ? 'active' : ''}`}>
                            <img src="/images/banner.jpg" className="d-block w-100" alt="Imagen 3" />
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" onClick={handlePrev}>
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" onClick={handleNext}>
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>

                </div>

                {/* Titulo */}
                <Row className="my-4">
                    <Col className="text-center">
                        <h2>Terrenos Forestales Estratégicos: Un Activo Natural para un Rendimiento Sostenible 🤑</h2>
                    </Col>
                </Row>

                {/* Barra de búsqueda y botón */}
                <Row className="my-4">
                    <Col md={8} className="mx-auto">
                        <Form inline>
                            <div className="d-flex">
                                <Form.Control type="text" placeholder="Buscar..." className="me-2" />
                            </div>
                        </Form>
                    </Col>
                </Row>

                {/* Sección de publicaciones */}
                <Row className="my-4">
                    <Col md={4}>
                        <div className="post-card">
                            <h5>Publicación 1</h5>
                            <p>Descripción de la publicación.</p>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className="post-card">
                            <h5>Publicación 2</h5>
                            <p>Descripción de la publicación.</p>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className="post-card">
                            <h5>Publicación 3</h5>
                            <p>Descripción de la publicación.</p>
                        </div>
                    </Col>
                </Row>


            </Container>
            <Footer />
        </>



    );
};

export default Home;
