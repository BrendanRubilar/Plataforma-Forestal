import React from 'react';
import { useParams } from 'react-router-dom';
import DetailID from '../../core/components/IdDetail/idDetailBD.jsx';

const IdInDetail = () => {
  const { id } = useParams();

  return (
    <div>
      <h1>Id In Detail</h1>
      <DetailID id={id} />
    </div>
  );
};

export default IdInDetail;