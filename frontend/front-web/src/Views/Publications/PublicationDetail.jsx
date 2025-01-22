import { useEffect, useState } from "react";
import "./publication.css";
import "leaflet/dist/leaflet.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import MapComponent from "../../core/components/Publications/MapComponent.jsx";
import TestImages from "../../core/components/Publications/TestImages.jsx";
import ContactForm from "../../core/components/Publications//ContactForm.jsx";
import InfoCards from "../../core/components/Publications/infocards.jsx";
import BuyDocument from "../../core/components/Publications/BuyDocument.jsx";
import PropTypes from "prop-types";

function PublicationDetail({ id }) {
  const [publication, setPublication] = useState(null);

  useEffect(() => {
    const fetchPublication = async () => {
      try {
        const response = await fetch(`http://localhost:8000/publications/${id}`);
        if (!response.ok) throw new Error("Error al obtener la publicación");
        const data = await response.json();
        setPublication(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchPublication();
  }, [id]);

  if (!publication) return <div>Cargando...</div>;

  return (
    <div className="main-section">
      <div className="publication-container">
        <div className="title-section">
          <div className="title-and-share">
            <h1>{publication.title}</h1>
            <div className="share-section">
              <p><i className="bi bi-share"></i> Compartir</p>
            </div>
          </div>
          <p><i className="bi bi-geo-alt"></i> {publication.region}</p>
          <div className="custom-divider"></div>
        </div>
        <div className="images-section">
          <TestImages />
        </div>
        <div className="information-Section">
          <div className="text-section">
            <hr />
            <h1>Características</h1>
            <InfoCards
              price={`${publication.price}`}
              square_meters={`${publication.square_meters}`}
              location={publication.location}
            />
            <p>Descripción: {publication.description}</p>
          </div>

          <div className="compontents-section">
            <ContactForm />
            <BuyDocument />
          </div>

        </div>

        <div className="map">
          <h1>Mapa interactivo:</h1>
          <MapComponent map_coords={publication.map_coords}/>

        </div>


      </div>
    </div>
  );
}

PublicationDetail.propTypes = {
  id: PropTypes.number.isRequired,
};

export default PublicationDetail;