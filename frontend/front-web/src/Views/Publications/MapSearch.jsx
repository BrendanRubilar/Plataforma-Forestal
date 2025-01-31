import { useState, useEffect } from 'react';
import Footer from '../../core/components/NavBar_Footer/Footer.jsx';
import "./mapsearch.css";
import SearchMap from '../../core/components/Publications/SearchByMap.jsx';

const MapSearch = () => {
    const [region, setRegion] = useState("");

    return (
        <div className='main-page'>

            <div className='map-container'>
                <SearchMap
                    region={region}
                    setRegion={setRegion}
                />
            </div>

        </div>
    );
};

export default MapSearch;