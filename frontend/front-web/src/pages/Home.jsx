import '../assets/css/home.css';
import React, { useState } from 'react';
import Promotions from '../core/components/Promotions.jsx';
import SearchBar from '../core/components/SearchBar.jsx';

const Home = () => {

  const [search, setSearch] = useState('');

  // Lógica para manejar el estado de la búsqueda
  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Manejar la lógica para realizar la búsqueda
    console.log('Buscando:', search);
  };

  return (
    <div className='general-section'>

      <div className='carousel-container'>
        <Promotions />
      </div>


      <div className='search-container'>

        <SearchBar
          search={search}
          handleSearchChange={handleSearchChange}
          handleSearchSubmit={handleSearchSubmit}

        />

      </div>



    </div>
  );
}

export default Home;