import React from 'react';
import './publicationslistbymap.css';

const PublicationsListByMap = ({ publications, handleImageClick }) => {
  return (
    <div className='publications-list'>
      {publications.length === 0 ? (
        <p>No hay publicaciones en esta área.</p>
      ) : (
        publications.map((pub) => (
          <div className="post-card" key={pub.id}>
            <div className="post-card-image" onClick={() => handleImageClick(pub.id)}>
              <img
                src={pub.image || '/images/publicationDemo.jpg'}
                alt={`Publicación ${pub.id}`}
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
            <h5>{pub.title}</h5>
            <div className='card-text'>
              <p><i className="bi bi-geo-alt"></i> {pub.region}</p>
              <p><i className="bi bi-currency-dollar icon"></i> {pub.price}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default PublicationsListByMap;