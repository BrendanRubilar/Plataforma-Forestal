import React from 'react';
import './aboutus.css';
import Footer from '../../core/components/NavBar_Footer/Footer';

const AboutUs = () => {
    return (
        <div className='main-section-aboutus'>

            <div className='aboutus-container'>
                <h1>Acerca de Nosotros</h1>
                <p>
                    Ofrecemos una plataforma donde los propietarios de terrenos forestales pueden publicar anuncios de venta. Nuestro objetivo es conectar a los compradores de madera con los dueños de terrenos, facilitando el comercio de productos forestales de manera transparente y eficiente.
                </p>
                <p>
                    Los usuarios pueden crear perfiles, listar sus productos y contactar directamente con los compradores interesados. Creemos que esta herramienta ayudará a fomentar un mercado más justo y accesible para todos los involucrados en la industria forestal.
                </p>

            </div>

            <Footer />

        </div>
    );
};

export default AboutUs;