import React from 'react';
import './publicationsmanager.css';

const PublicationsManager = () => {
    return (
        <div className="publications-manager">
            <h2>Gestor de Publicaciones</h2>
            <div className="publications-list">
                <div className="publication-item">
                    <h3>Título de la Publicación</h3>
                    <p>Fecha de Creación: 01/01/2023</p>
                    <p>Estado: Activa</p>
                    <p>Promocionada: Sí</p>
                </div>
                <div className="publication-item">
                    <h3>Título de la Publicación</h3>
                    <p>Fecha de Creación: 01/01/2023</p>
                    <p>Estado: Inactiva</p>
                    <p>Promocionada: No</p>
                </div>
            </div>
        </div>
    );
};

export default PublicationsManager;