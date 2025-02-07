import React from 'react';
import "./requestcard.css";

const RequestCard = ({ id, user, type }) => {
    const typeColor = type === "Estudio" ? "black" : "orange";
    return (
        <div className="request-card" style={{ borderColor: typeColor }}>
            <p>ID: {id}</p>
            <p>Usuario: {user}</p>
            <p>Tipo: <span style={{ color: typeColor }}>{type}</span></p>
        </div>
    );
};

export default RequestCard;