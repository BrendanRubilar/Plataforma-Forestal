import React, { useState } from 'react';
import RequestCard from '../../core/components/AdminPanel/RequestCard.jsx';
import "./listview.css";

const RequestList = () => {
    const [requests, setRequests] = useState([
        { id: 1, user: 'User1', type: 'Estudio' },
        { id: 2, user: 'User2', type: 'Consulta terreno' },
        // Add more requests here
    ]);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');

    const requestsPerPage = 5;
    const filteredRequests = requests.filter(request =>
        request.user.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const indexOfLastRequest = currentPage * requestsPerPage;
    const indexOfFirstRequest = indexOfLastRequest - requestsPerPage;
    const currentRequests = filteredRequests.slice(indexOfFirstRequest, indexOfLastRequest);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleNextPage = () => {
        setCurrentPage(prevPage => prevPage + 1);
    };

    const handlePrevPage = () => {
        setCurrentPage(prevPage => prevPage - 1);
    };

    return (
        <div className='Page-Container'>
            <h1>Lista de solicitudes</h1>
            <div className="search-bar">
                <input type="text" placeholder="Buscar..." value={searchTerm} onChange={handleSearch} />
                <button>Filtros</button>
            </div>
            <div className="request-list">
                {currentRequests.map(request => (
                    <RequestCard key={request.id} {...request} />
                ))}
            </div>
            <div className="pagination">
                <button onClick={handlePrevPage} disabled={currentPage === 1}>Anterior</button>
                <button onClick={handleNextPage} disabled={indexOfLastRequest >= filteredRequests.length}>Siguiente</button>
            </div>
        </div>
    );
};

export default RequestList;