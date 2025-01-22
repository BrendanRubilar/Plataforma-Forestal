import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import './home.css';
import Footer from '../../core/components/NavBar_Footer/Footer.jsx';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [index, setIndex] = useState(0);
    const [publications, setPublications] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const fetchPublications = async () => {
            try {
                const response = await fetch('http://localhost:8000/publications?limit=6');
                if (!response.ok) throw new Error("Error al obtener");
                const data = await response.json();
                setPublications(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchPublications();
    }, []);

    const handleSelect = (selectedIndex) => {
        setIndex(selectedIndex);
    };

    const handlePrev = () => {
        setIndex((prevIndex) => (prevIndex - 1 + 3) % 3);
    };

    const handleNext = () => {
        setIndex((prevIndex) => (prevIndex + 1) % 3);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % 3);
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const navigate = useNavigate();

    const handleImageClick = (id) => {
        navigate(`/publication/${id}`);
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        navigate(`/publications?search=${searchQuery}`);
    };

    return (
        <div className='main'>
            <Container fluid className="home-container">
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

                <Row className="my-4">
                    <Col className="text-center">
                        <h2>Terrenos Forestales Estratégicos: Un Activo Natural para un Rendimiento Sostenible 🤑</h2>
                    </Col>
                </Row>

                <Row className="my-4">
                    <Col md={8} className="mx-auto">
                        <Form inline onSubmit={handleSearchSubmit}>
                            <div className="d-flex">
                                <Form.Control
                                    type="text"
                                    placeholder="Buscar por región..."
                                    className="me-2"
                                    value={searchQuery}
                                    onChange={handleSearchChange}
                                />
                                <button type="submit" className="search-button">Buscar</button>
                                <button type="button" className="search-button" onClick={() => navigate('/search-map')}>Mapa</button>
        

                            </div>
                        </Form>
                    </Col>
                </Row>

                <Row className="my-4">
                    {publications.length > 0 ? (
                        publications.map((pub) => (
                            <Col key={pub.id} md={4}>
                                <div className="post-card">
                                    <div className="post-card-image" onClick={() => handleImageClick(pub.id)}>
                                        <img
                                            src={pub.image || '/images/publicationDemo.jpg'}
                                            alt={`Publicación ${pub.id}`}
                                            style={{ width: '100%', height: 'auto' }}
                                        />
                                    </div>
                                    <h5>{pub.title}</h5>
                                    <div className='card-text'>
                                    
                                    <p><i className="bi bi-geo-alt"></i> {pub.region}</p>
                                    <p><i className="bi bi-currency-dollar icon"></i> {pub.price}</p>
                                    </div>

                                </div>
                            </Col>
                        ))
                    ) : (
                        <p>No hay publicaciones disponibles</p>
                    )}
                </Row>
            </Container>
            <Footer />
        </div>
    );
};

export default Home;