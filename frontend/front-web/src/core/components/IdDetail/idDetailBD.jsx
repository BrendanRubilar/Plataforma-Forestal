import React, { useState, useEffect } from 'react';

const DetailBD = ({ id }) => {
  const [especie1, setEspecie1] = useState('');
  const [idValue, setIdValue] = useState(id);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`http://localhost:8000/plantaciones/${id}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setEspecie1(data.especie);
        setIdValue(data.id);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [id]);

  return (
    <div>
      <p>Especie: {especie1}</p>
      <p>ID: {idValue}</p>
    </div>
  );
};

export default DetailBD;