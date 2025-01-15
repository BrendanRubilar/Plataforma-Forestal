import "../Publications/publication.css";
import "leaflet/dist/leaflet.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import MapComponent from "../../core/components/Publications/MapComponent.jsx"
import TestImages from "../../core/components/Publications/TestImages.jsx"
import ContactForm from "../../core/components/Publications/ContactForm.jsx";
import InfoCards from "../../core/components/Publications/infocards.jsx";
import BuyDocument from "../../core/components/Publications/BuyDocument.jsx";

const Test = () => {
  return (
    
    <div className="main-section">

      <div className="publication-container">

        <div className="title-section">

          <div className="title-and-share">
            <h1>Terreno Forestal, Venta</h1>
            
            <div className="share-section">
              <p> <i className="bi bi-share"></i> Compartir</p>
            </div>
          </div>
          <p>
            <i className="bi bi-geo-alt"> </i> Bío-Bío, Concepción
          </p>

          <div className="custom-divider"></div>

        </div>

        <div className="images-section">
          <TestImages />
        </div>

        <div className="information-Section">

          <div className="text-section">

          <hr />

            <h1>Características</h1>

            <InfoCards />
            <p>
              <strong>¡Gran oportunidad para empresas!</strong>
            </p>
            <p>
              Ponemos a disposición terrenos forestales estratégicamente ubicados en Concepción,
              a pocos minutos del centro de la ciudad. Diseñados para satisfacer las necesidades
              de negocios que buscan un entorno productivo y conectado, estas propiedades ofrecen
              una ubicación inmejorable y amplias posibilidades de desarrollo.
            </p>
            <ul>
              <li>Acceso rápido a rutas principales y al centro de la ciudad.</li>
              <li>Entorno ideal para actividades industriales y logísticas.</li>
              <li>Infraestructura disponible para personalización según tus necesidades.</li>
              <li>Gran potencial de crecimiento en una región estratégica.</li>
            </ul>
            <p>
              No pierdas esta oportunidad de adquirir terrenos forestales con un alto valor
              estratégico y competitivo para tu empresa. Contáctanos para más información.
            </p>
          </div>

          <div className="contact-info">
            <ContactForm />
            <BuyDocument/>
          </div>
        </div>

        <div className="mapInfo">

          <h1>Ubicación en mapa</h1>

          <div className="mapSize">

            <MapComponent />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Test;