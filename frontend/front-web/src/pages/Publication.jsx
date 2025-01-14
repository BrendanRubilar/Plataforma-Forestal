import "../assets/css/test.css";
import "leaflet/dist/leaflet.css";
import 'bootstrap-icons/font/bootstrap-icons.css';

import PublicationDetail from "./PublicationDetail";
import { useParams } from 'react-router-dom';


const Publication = () => {
  const { id } = useParams();

  return (
    <div>
      <PublicationDetail id={parseInt(id, 10)}/>
    </div>
  );
}

export default Publication;