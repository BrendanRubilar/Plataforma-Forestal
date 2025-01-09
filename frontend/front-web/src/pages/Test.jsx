import "../assets/css/test.css";
import "leaflet/dist/leaflet.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import MapComponent from "../core/components/MapComponent.jsx"
import TestImages from "../core/components/TestImages.jsx"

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
        </div>

        <div className="information-Section">

          <div className="images-section">

            <TestImages />

          </div>

          <h1>Características</h1>



          <div className="contact-info">
            <h1>contacto</h1>
            <h1>contacto</h1>
            <h1>contacto</h1>
            <h1>contacto</h1>
            <h1>contacto</h1>



          </div>

        </div>

        <div className="mapInfo">

          <h1>Mapa</h1>


          <div className="mapSize">

            <MapComponent />

          </div>


        </div>



      </div>








    </div>
  );
}

export default Test;