import React, { useState } from 'react';
import Footer from '../../core/components/NavBar_Footer/Footer.jsx';
import "./mapsearch.css"
import SearchMap from '../../core/components/Publications/SearchByMap.jsx';

const MapSearch = () => {
    const [region, setRegion] = useState("");

    return (
        <div className='main'>

            <div className='page-container'>

                <div className='bar-container'>

                    <input
                        type="text"
                        placeholder="Buscar por región..."
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                    />

                    <button className='button'>Filtros</button>
                </div>

                <div className='map_list-container'>

                    <div className='publications-list-container'>
                        <p>Eventualmente habrán publicaciones aquí...</p>
                    </div>

                    <div className='map-container'>

                        <SearchMap region={region} />
                    </div>



                </div>

            </div>

            <Footer />
        </div>

    );
};

export default MapSearch;