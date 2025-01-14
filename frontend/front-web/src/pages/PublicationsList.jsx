import React from 'react';
import '../assets/css/publicationsList.css';

function PublicationsList() {
  const publications = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    title: `Título de la publicación ${i + 1}`,
    description: `Descripción de la publicación ${i + 1}`,
    image: 'https://via.placeholder.com/150'
  }));

  return (
    <div className='main-section'>
      <div className='publications-container'>
        {publications.map((pub) => (
          <div key={pub.id} className='publication-card'>
            <div className='publication-image'>
              <img src={pub.image} alt={`Publicación ${pub.id}`} />
            </div>
            <div className='publication-content'>
              <h3>{pub.title}</h3>
              <p>{pub.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className='pagination-slider'>
        <button>Prev</button>
        <span>Página 1 de X</span>
        <button>Next</button>
      </div>
    </div>
  );
}

export default PublicationsList;
