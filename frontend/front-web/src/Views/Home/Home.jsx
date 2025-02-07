import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import './home.css';
import Footer from '../../core/components/NavBar_Footer/Footer.jsx';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [index, setIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState("");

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


    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    return (
        <div className='main'>
            <Container fluid className="home-container">

                <Row className="my-4">
                    <Col className="text-center">
                        <h2>Terrenos Forestales Estratégicos, Un Activo Natural</h2>
                    </Col>
                </Row>

                <Row className="my-4">
                    <Col md={8} className="mx-auto">
                        
                            <div className="d-flex">

                                <button type="button" className="search-button map-button" onClick={() => navigate('/search-map')}>Mapa</button>
        

                            </div>
                        
                    </Col>
                </Row>

            </Container>
            <Footer />
        </div>
    );
};

export default Home;