import React, { useState, useEffect } from 'react';
import '../../assets/css/promotions.css'; 

export default function SearchBar() {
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
        <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-indicators">
                <button type="button" onClick={() => handleSelect(0)} className={index === 0 ? 'active' : ''} aria-current="true" aria-label="Slide 1"></button>
                <button type="button" onClick={() => handleSelect(1)} className={index === 1 ? 'active' : ''} aria-label="Slide 2"></button>
                <button type="button" onClick={() => handleSelect(2)} className={index === 2 ? 'active' : ''} aria-label="Slide 3"></button>
            </div>
            <div className="carousel-inner">
                <div className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                    <img src="/images/imagen1.jpg" className="d-block w-100" alt="..."/>
                </div>
                <div className={`carousel-item ${index === 1 ? 'active' : ''}`}>
                    <img src="/images/imagen2.jpg" className="d-block w-100" alt="..."/>
                </div>
                <div className={`carousel-item ${index === 2 ? 'active' : ''}`}>
                    <img src="/images/imagen3.jpg" className="d-block w-100" alt="..."/>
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
    );
}

