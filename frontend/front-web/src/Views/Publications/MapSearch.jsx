import React, { useState, useEffect } from 'react';
import Footer from '../../core/components/NavBar_Footer/Footer.jsx';
import "./mapsearch.css";
import SearchMap from '../../core/components/Publications/SearchByMap.jsx';
import PublicationsList from '../../core/components/Publications/PublicationsListByMap.jsx';
import { useNavigate } from 'react-router-dom';

const MapSearch = () => {
    const [region, setRegion] = useState("");
    const [publications, setPublications] = useState([]);
    const [filteredPublications, setFilteredPublications] = useState([]);

    const handleDraggableMarkerChange = (center, radius) => {
        // Ejemplo de cálculo de distancia Haversine
        const toRad = (v) => (v * Math.PI) / 180;
        const R = 6371e3; // Radio de la Tierra en metros

        const filtered = publications.filter((pub) => {
            const [lat, lng] = pub.map_coords.split(',').map(Number);
            const dLat = toRad(lat - center[0]);
            const dLng = toRad(lng - center[1]);
            const a =
                Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(toRad(center[0])) *
                Math.cos(toRad(lat)) *
                Math.sin(dLng / 2) *
                Math.sin(dLng / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            const distance = R * c;
            return distance <= radius;
        });
        setFilteredPublications(filtered);
    };

    useEffect(() => {
        console.log("Fetching all publications...");
        fetch("http://localhost:8000/publications")
            .then((response) => {
                console.log("Response received:", response);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then((data) => {
                console.log("Fetched publications:", data);
                setPublications(data);
            })
            .catch((error) => console.error("Error fetching publications:", error));
    }, []);

    const handleBoundsChange = (bounds) => {
        const publicationsInBounds = publications.filter((pub) => {
            const [lat, lng] = pub.map_coords.split(',').map(Number);
            return bounds.contains([lat, lng]);
        });
        console.log(`Publications in current bounds: ${publicationsInBounds.length}`);
        setFilteredPublications(publicationsInBounds);
    };

    const navigate = useNavigate();

    const handleImageClick = (id) => {
        navigate(`/publication/${id}`);
    };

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
                        <PublicationsList publications={filteredPublications} handleImageClick={handleImageClick} />
                    </div>

                    <div className='map-container'>
                        <SearchMap
                            region={region}
                            onBoundsChange={handleBoundsChange}
                            onDraggableMarkerChange={handleDraggableMarkerChange}
                        />                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default MapSearch;