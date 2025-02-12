import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RequestCard from '../../core/components/AdminPanel/RequestCard.jsx';
import "./listview.css";

const RequestList = () => {
  const [polygonSubmissions, setPolygonSubmissions] = useState([]);
  const [studyRequests, setStudyRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Para paginación puedes agregar estados y lógica por cada lista; aquí se muestra sin paginar ambas.
  // Si deseas paginación individual, puedes replicar la lógica de currentPage y requestsPerPage.

  useEffect(() => {
    // Cargar polygon submissions
    fetch('http://localhost:8000/polygon_submissions/')
      .then(response => response.json())
      .then(data => setPolygonSubmissions(data))
      .catch(error => console.error('Error fetching polygon submissions:', error));
  }, []);

  useEffect(() => {
    // Cargar study requests usando token en headers
    const token = localStorage.getItem('token');
    fetch('http://localhost:8000/layer_study_requests/', {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
      .then(response => response.json())
      .then(data => setStudyRequests(data))
      .catch(error => console.error('Error fetching study requests:', error));
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Filtro sencillo basado en user_id (puedes adaptarlo según tus necesidades)
  const filteredPolygonSubmissions = polygonSubmissions.filter(request =>
    request.user_id.toString().includes(searchTerm)
  );
  const filteredStudyRequests = studyRequests.filter(request =>
    request.user_id.toString().includes(searchTerm)
  );

  const handlePolygonClick = (id) => {
    // Navega a la vista de detalle para polygon submissions
    navigate(`/terrain/${id}`);
  };

  const handleStudyClick = (id) => {
    // Navega a la vista de detalle para study requests
    navigate(`/study/${id}`);
  };

  return (
    <div className="request-list">
      <h1>Listado de Solicitudes</h1>
      <input 
        type="text" 
        placeholder="Buscar por usuario..." 
        value={searchTerm}
        onChange={handleSearch}
      />

      <section>
        <h2>Polygon Submissions</h2>
        <div className="cards-container">
          {filteredPolygonSubmissions.map(request => (
            <div 
              key={request.id} 
              onClick={() => handlePolygonClick(request.id)}
              style={{ cursor: 'pointer' }}
            >
              <RequestCard
                id={request.id}
                user={request.user_id}
                type="Consulta terreno"
              />
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Study Requests</h2>
        <div className="cards-container">
          {filteredStudyRequests.map(request => (
            <div 
              key={request.id} 
              onClick={() => handleStudyClick(request.id)}
              style={{ cursor: 'pointer' }}
            >
              <RequestCard
                id={request.id}
                user={request.user_id}
                type="Consulta estudio"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default RequestList;