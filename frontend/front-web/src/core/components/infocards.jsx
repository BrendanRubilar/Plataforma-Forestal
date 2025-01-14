import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../assets/css/infoCards.css";
import PropTypes from "prop-types";

const InfoCards = ({ price, square_meters, location }) => {
  return (
    <div className="info-cards-container">
      <div className="info-card">
        <i className="bi bi-currency-dollar icon"></i>
        <p>Precio</p>
        <p>UF {price}</p>

      </div>
      <div className="info-card">
        <i className="bi bi-rulers icon"></i>
        <p>Superficie</p>
        <p>{square_meters} m²</p>
      </div>
      <div className="info-card">
        <i className="bi bi-geo-alt icon"></i>
        <p>Ubicación</p>
        <p>{location}</p>
      </div>
    </div>
  );
};

InfoCards.propTypes = {
  price: PropTypes.number.isRequired,
  square_meters: PropTypes.number.isRequired,
  location: PropTypes.string.isRequired,
};


export default InfoCards;
