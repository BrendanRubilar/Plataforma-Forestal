import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './publicationsmanager.css';

const PublicationsManager = () => {
    const navigate = useNavigate();

    return (
        <div className="publications-manager">
            <h2>Gestor de Publicaciones</h2>
            <div className="publications-list">

            </div>
        </div>
    );
};

export default PublicationsManager;