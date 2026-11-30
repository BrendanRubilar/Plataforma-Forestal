import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./publicationsmanager.css";

const PublicationsManager = () => {
  const navigate = useNavigate();
  const [publications, setPublications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetch("http://localhost:8000/user_requests/", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          const publicationsArray = Array.isArray(data)
            ? data
            : data.publications
            ? data.publications
            : [];
          setPublications(publicationsArray);
        })
        .catch((error) =>
          console.error("Error fetching user publications:", error)
        );
    }
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredPublications = publications.filter(
    (publication) =>
      publication.user_id.toString().includes(searchTerm) ||
      (publication.title &&
        publication.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handlePublicationClick = (id) => {
    navigate(`/publication/${id}`);
  };

  return (
    <div className="publications-manager">
      <h2>Gestor de publicaciones</h2>
      <input
        type="text"
        placeholder="Buscar por usuario o título..."
        value={searchTerm}
        onChange={handleSearch}
      />
      <div className="publications-list">
        {filteredPublications.map((publication) => (
          <div
            key={`${publication.request_type}-${publication.id}`}
            onClick={() => handlePublicationClick(publication.id)}
            style={{ cursor: "pointer" }}
          >
            <div className="request-card">
              <p className="card-type">{publication.title || "Sin título"}</p>
              <p>Usuario: {publication.user_id}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PublicationsManager;
