import React, { useEffect, useState } from 'react';
import '../assets/css/publicationslist.css';

import { useNavigate } from 'react-router-dom';
import Footer from '../core/components/Footer';


function PublicationsList() {
  const [publications, setPublications] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const limit = 6;
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPublications = async () => {
      try {
        const response = await fetch(`http://localhost:8000/publications?skip=${(page - 1) * limit}&limit=${limit}`);
        if (!response.ok) throw new Error("Error al obtener");
        const data = await response.json();
        console.log(data); // Añade esta línea para depurar
        setPublications(data);
        setHasMore(data.length === limit); // Si el número de publicaciones es menor que el límite, no hay más publicaciones
      } catch (error) {
        console.error(error);
      }
    };
    fetchPublications();
  }, [page]);

  const handleNext = () => {
    if (hasMore) {
      setPage(prev => prev + 1);
    }
  };  

  const handlePrev = () => setPage(prev => Math.max(prev - 1, 1));

  const handleImageClick = (id) => {
    navigate(`/publication/${id}`);
  };


  return (
    <div className='main-section'>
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
                <p>{pub.description}</p>
              </div>
            </div>
          ))
        ) : (
          <p>No hay publicaciones disponibles</p>
        )}
      </div>
      <div className='pagination-slider'>
        <button onClick={handlePrev}>Anterior</button>
        <span>Página {page}</span>
        <button onClick={handleNext}>Siguiente</button>
        
      </div>

      <Footer />
    </div>
  );
}

export default PublicationsList;
