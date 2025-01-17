import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './publicationsmanager.css';

const PublicationsManager = () => {
    const [publications, setPublications] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPublications = async () => {
            const token = localStorage.getItem("token");
            if (token) {
                try {
                    const response = await fetch("http://localhost:8000/users/me/publications", {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    });
                    if (response.ok) {
                        const data = await response.json();
                        setPublications(data);
                    } else {
                        console.error("Error al obtener las publicaciones");
                    }
                } catch (error) {
                    console.error("Error al obtener las publicaciones", error);
                }
            }
        };

        fetchPublications();
    }, []);

    const handleTitleClick = (id) => {
        navigate(`/publication/${id}`);
    };

    const handleDelete = async (id) => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const response = await fetch(`http://localhost:8000/publications/${id}`, {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (response.ok) {
                    setPublications(publications.filter((publication) => publication.id !== id));
                } else {
                    console.error("Error al eliminar la publicación");
                }
            } catch (error) {
                console.error("Error al eliminar la publicación", error);
            }
        }
    };

    return (
        <div className="publications-manager">
            <h2>Gestor de Publicaciones</h2>
            <div className="publications-list">
                {publications.map((publication) => (
                    <div key={publication.id} className="publication-item">
                        <h3 onClick={() => handleTitleClick(publication.id)} className="clickable-title">
                            {publication.title}
                        </h3>
                        <p>Fecha de Creación: {new Date(publication.created_at).toLocaleDateString()}</p>
                        <p>Estado: Activo</p>
                        <p>Promocionada: No</p>
                        <button onClick={() => handleDelete(publication.id)} className="delete-button">
                            Eliminar
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PublicationsManager;