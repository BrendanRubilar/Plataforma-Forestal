import React from 'react';
import { useParams } from 'react-router-dom';
import StudyRequest from '../../core/components/AdminPanel/StudyRequest.jsx';
import './studyview.css';

const StudyView = () => {
  const { id } = useParams();

  const [status, setStatus] = React.useState('En espera');
  const [professional, setProfessional] = React.useState('');
  const [studyDate, setStudyDate] = React.useState('');

  const handleStatusChange = (event) => {
    setStatus(event.target.value);
    const token = localStorage.getItem("token");
  
    fetch(`http://localhost:8000/update_layer_study_request/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ estado: event.target.value })
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al actualizar el estado");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Estado actualizado:", data);
      })
      .catch((error) => {
        console.error("Error al actualizar el estado:", error);
      });
  };

  const handleAccept = () => {
    const token = localStorage.getItem("token");
    const payload = {
      professional_encargado: professional,
      fecha_realizacion_estudio: studyDate,
    };

    fetch(`http://localhost:8000/accept_layer_study_request/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al aceptar la solicitud");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Solicitud aceptada:", data);
      })
      .catch((error) => {
        console.error("Error al aceptar la solicitud:", error);
      });
  };

  return (
    <div className="main-containerStudy">
      <div className="left-menu">
        <div className="menu-container">
          <div className="menu-title">Menú</div>
          <div className="menu-message">Selecciona una opción</div>
          <div className="menu-characteristics">Características</div>

          <label htmlFor="status-select" className='menu-buttons-text'>Estado de la solicitud:</label>
          <select id="status-select" value={status} onChange={handleStatusChange}>
            <option value="En espera">En espera</option>
            <option value="Preparando estudio">Preparando estudio</option>
            <option value="Realizando estudio">Realizando estudio</option>
          </select>

          <div className="mb-3">
            <label htmlFor="professional" className="form-label">Profesional encargado:</label>
            <input
              type="text"
              id="professional"
              className="form-control"
              value={professional}
              onChange={(e) => setProfessional(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="studyDate" className="form-label">Fecha realización de estudio:</label>
            <input
              type="date"
              id="studyDate"
              className="form-control"
              value={studyDate}
              onChange={(e) => setStudyDate(e.target.value)}
            />
          </div>

          <div className="menu-buttons">
            <button className="btn btn-primary" onClick={handleAccept}>Aceptar solicitud</button>
            <button className="btn btn-secondary">Rechazar solicitud</button>
          </div>
          <div className="menu-status"></div>
        </div>
      </div>
  
      <div className="map-section">
        <StudyRequest id={id} />
      </div>
    </div>
  );
};

export default StudyView;