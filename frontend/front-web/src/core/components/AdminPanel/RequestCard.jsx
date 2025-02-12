import React from 'react';
import "../../../Views/AdminPanel/listview.css";

const RequestCard = ({ id, user, type }) => {

    const cardClass = type === "Consulta estudio" ? "request-card study" : "request-card terrain";


    return (
        <div className={cardClass}>
          <p><strong>ID:</strong> {id}</p>
          <p><strong>Usuario:</strong> {user}</p>
          <p className="card-type">{type}</p>
        </div>
      );
};

export default RequestCard;