import React, { useState } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import './home.css';
import Footer from '../../core/components/NavBar_Footer/Footer.jsx';

const Home = () => {

    return (
<div className="main">
            <div className="home-container">
                <div className="header my-4 text-center">
                    <h2>Terrenos Forestales Estratégicos, Un Activo Natural</h2>
                </div>
      
                <div className="featured-card-large my-4 mx-auto">
                    <img
                        className="feature-image-large"
                        src="/images/mapa.png"
                        alt="Funcionalidad Principal"
                    />
                    <h2>Búsqueda de plantaciones forestales</h2>
                    <p>Mapa interactivo con múltiples herramientas.</p>
                </div>
             
                <div className="feature-grid my-4 mx-auto">
                    <div className="feature-card">
                        <img
                            className="feature-image"
                            src="/images/marcadores.png"
                            alt="Funcionalidad 1"
                        />
                        <h3>Cantidad por zona</h3>
                        <p>Marcadores en tiempo real de plantaciones por zona.</p>
                    </div>
                    <div className="feature-card">
                        <img
                            className="feature-image"
                            src="/images/info.png"
                            alt="Funcionalidad 2"
                        />
                        <h3>Solicitudes</h3>
                        <p>Solicita documentos técnicos o estudios.</p>
                    </div>
                    <div className="feature-card">
                        <img
                            className="feature-image"
                            src="/images/detail.png"
                            alt="Funcionalidad 3"
                        />
                        <h3>Vista a detalle</h3>
                        <p>Información detallada de plantaciones forestales.</p>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Home;