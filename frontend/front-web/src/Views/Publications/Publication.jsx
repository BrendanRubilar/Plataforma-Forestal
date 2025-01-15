import "./publication.css";
import "leaflet/dist/leaflet.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useParams } from 'react-router-dom';
import PublicationDetail from "./PublicationDetail";
import Footer from '../../core/components/NavBar_Footer/Footer.jsx';

const Publication = () => {
  const { id } = useParams();

  return (
    <div>
      <PublicationDetail id={parseInt(id, 10)}/>

      <Footer />
    </div>
  );
}

export default Publication;