import React from 'react';
import { useParams } from 'react-router-dom';
import StudyRequest from '../../core/components/AdminPanel/StudyRequest.jsx';

const StudyView = () => {
  const { id } = useParams();

  return (
    <div>
      <h2>Detalle Consulta Estudio</h2>
      <StudyRequest id={id} />
    </div>
  );
};

export default StudyView;