import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RequestCard from '../../core/components/AdminPanel/RequestCard.jsx';
import "./listview.css";

const RequestList = () => {
  const [requests, setRequests] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const requestsPerPage = 5;

  useEffect(() => {
    fetch('http://localhost:8000/polygon_submissions/')
      .then(response => response.json())
      .then(data => setRequests(data))
      .catch(error => console.error('Error fetching polygon submissions:', error));
  }, []);

  const filteredRequests = requests.filter(request =>
    request.user_id.toString().includes(searchTerm)
  );

  const indexOfLastRequest = currentPage * requestsPerPage;
  const indexOfFirstRequest = indexOfLastRequest - requestsPerPage;
  const currentRequests = filteredRequests.slice(indexOfFirstRequest, indexOfLastRequest);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleNextPage = () => setCurrentPage(prev => prev + 1);
  const handlePrevPage = () => setCurrentPage(prev => prev - 1);

  const handleCardClick = (id) => {
    navigate(`/terrain/${id}`);
  };

  return (
    <div className="request-list">
      <input 
        type="text" 
        placeholder="Buscar por usuario..." 
        value={searchTerm}
        onChange={handleSearch}
      />
      <div className="cards-container">
        {currentRequests.map(request => (
          <div key={request.id} onClick={() => handleCardClick(request.id)} style={{cursor: 'pointer'}}>
            <RequestCard
              id={request.id}
              user={request.user_id}
              type="Consulta terreno"
            />
          </div>
        ))}
      </div>
      <div className="pagination">
        <button onClick={handlePrevPage} disabled={currentPage === 1}>
          Anterior
        </button>
        <button onClick={handleNextPage} disabled={indexOfLastRequest >= filteredRequests.length}>
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default RequestList;