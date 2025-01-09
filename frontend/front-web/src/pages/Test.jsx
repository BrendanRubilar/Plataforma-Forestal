import "../assets/css/test.css";
import "leaflet/dist/leaflet.css";
import MapComponent from "../core/components/MapComponent.jsx"
import 'bootstrap-icons/font/bootstrap-icons.css';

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
          <h1>Características</h1>


        </div>

        <div className="mapInfo">

          <MapComponent />


        </div>



      </div>








    </div>
  );
}

export default Test;