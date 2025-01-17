import React, { useEffect, useState } from 'react';
import './publicationslist.css';
import { useNavigate, useLocation } from 'react-router-dom';
import Footer from '../../core/components/NavBar_Footer/Footer.jsx';
import 'bootstrap-icons/font/bootstrap-icons.css';

function PublicationsList() {
  const [publications, setPublications] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const limit = 6;
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get("search") || "";
    setSearchQuery(search);
  }, [location.search]);

  useEffect(() => {
    const fetchPublications = async () => {
      try {
        const response = await fetch(`http://localhost:8000/publications?skip=${(page - 1) * limit}&limit=${limit}&search=${searchQuery}`);
        if (!response.ok) throw new Error("Error al obtener");
        const data = await response.json();
        console.log(data); 
        setPublications(data);
        setHasMore(data.length === limit); 
      } catch (error) {
        console.error(error);
      }
    };
    fetchPublications();
  }, [page, searchQuery]);

  const handleNext = () => {
    if (hasMore) {
      setPage(prev => prev + 1);
    }
  };  

  const handlePrev = () => setPage(prev => Math.max(prev - 1, 1));

  const handleImageClick = (id) => {
    navigate(`/publication/${id}`);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setPage(1);
  };

  return (
    <div className='main-section'>
      <div className='search-bar'>
        <input
          type="text"
          placeholder="Buscar por región..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
      <div className='publications-container'>
        {publications.length > 0 ? (
          publications.map((pub) => (
            <div key={pub.id} className='publication-card'>
              <div className='publication-image' onClick={() => handleImageClick(pub.id)}>
                <img
                  src={pub.image || '/images/publicationDemo.jpg'}
                  alt={`Publicación ${pub.id}`}
                  style={{ width: '200px', height: 'auto' }}
                />
              </div>
              <div className='publication-content'>
                <h3>{pub.title}</h3>
                <p><i className="bi bi-geo-alt"></i> {pub.region}, {pub.street}, {pub.number}</p>
                <p>{pub.description}</p>
              </div>
            </div>
          ))
        ) : (
          <p>No hay publicaciones disponibles</p>
        )}
      </div>
      <div className='pagination-slider'>
        <button onClick={handlePrev} className='button'>Anterior</button>
        <span>Página {page}</span>
        <button onClick={handleNext} className='button'>Siguiente</button>
      </div>

      <Footer />
    </div>
  );
}

export default PublicationsList;