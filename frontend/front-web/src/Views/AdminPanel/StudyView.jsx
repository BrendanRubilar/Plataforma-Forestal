import React from 'react';
import { useParams } from 'react-router-dom';
import StudyRequest from '../../core/components/AdminPanel/StudyRequest.jsx';
import './studyview.css';

const StudyView = () => {
  const { id } = useParams();

  return (
    <div className="main-containerStudy">

      <div className="left-menu">

        <div className="menu-container">
          <div className="menu-title">Menú</div>
          <div className="menu-message">Selecciona una opción</div>
          <div className="menu-characteristics">Características</div>
          <div className="menu-buttons">
            <button className="btn btn-primary">Aceptar solicitud</button>
            <button className="btn btn-secondary">Rechazar solicitud</button>
          </div>
        </div>
      </div>
      
      <div className="map-section">
        <StudyRequest id={id} />
      </div>

    </div>
  );
};

export default StudyView;