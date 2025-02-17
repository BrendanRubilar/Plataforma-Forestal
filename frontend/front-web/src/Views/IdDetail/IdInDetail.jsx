import React , { useState }from 'react';
import { useParams } from 'react-router-dom';
import DetailID from '../../core/components/IdDetail/idDetailBD.jsx';
import './idindetail.css';

const IdInDetail = () => {
  const { id } = useParams();

  return (
    <div className='page-main'>

      <div className='left-container'>
        <DetailID id={id} />
        <h1>ID: </h1>
        <p>Descripción: Este es el texto de descripción del elemento.</p>
        <p>Caracteristicas: A continuación se describen las características del elemento.</p>
        <div id="leaflet-map" style={{ height: '300px' }}></div>

     
      </div>



      <div className='right-container'>
        <h1>Archivos</h1>
        <div className="archivos-list">
          <div className="archivo-item">
            <span className="archivo-icon">🗎</span>
            <span className="archivo-text">Archivo 1</span>
            <button className="archivo-download">Descargar</button>
          </div>
          <div className="archivo-item">
            <span className="archivo-icon">🗎</span>
            <span className="archivo-text">Archivo 2</span>
            <button className="archivo-download">Descargar</button>
          </div>
          <div className="archivo-item">
            <span className="archivo-icon">🗎</span>
            <span className="archivo-text">Archivo 3</span>
            <button className="archivo-download">Descargar</button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default IdInDetail;