import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../assets/css/infoCards.css";

const InfoCards = () => {
  return (
    <div className="info-cards-container">
      <div className="info-card">
        <i className="bi bi-currency-dollar icon"></i>
        <p>Precio</p>
        <p>UF 389</p>

      </div>
      <div className="info-card">
        <i className="bi bi-rulers icon"></i>
        <p>Superficie</p>
        <p>8.000 m²</p>
      </div>
      <div className="info-card">
        <i className="bi bi-geo-alt icon"></i>
        <p>Ubicación</p>
        <p>Concepción, udec</p>
      </div>
    </div>
  );
};

export default InfoCards;
