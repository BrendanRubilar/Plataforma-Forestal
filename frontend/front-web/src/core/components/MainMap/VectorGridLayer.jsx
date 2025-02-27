import { useEffect } from "react";
import { useMap } from "react-leaflet";
import "leaflet.vectorgrid";
import L from "leaflet";
import { useNavigate } from "react-router-dom";

const VectorGridLayer = ({ url, onPolygonClick, selectedTreeSpecies }) => {
  const map = useMap();
  const navigate = useNavigate();

  useEffect(() => {
    if (!map.getPane("vectorGridPane")) {
      map.createPane("vectorGridPane");
      map.getPane("vectorGridPane").style.zIndex = 650;
    }

    const blueStyle = {
      weight: 2,
      color: "blue",
      opacity: 1,
      fillColor: "blue",
      fillOpacity: 1,
      fill: true,
      stroke: true,
    };
    const blackStyle = {
      weight: 2,
      color: "black",
      opacity: 1,
      fillColor: "blue",
      fillOpacity: 1,
      fill: true,
      stroke: true,
    };

    const filterStyle = (baseStyle) => (properties, zoom) => {
      if (selectedTreeSpecies && selectedTreeSpecies.length > 0) {
        if (!selectedTreeSpecies.includes(properties.Especie1)) {
          return { weight: 0, fillOpacity: 0, opacity: 0, interactive: false };
        }
      }
      return baseStyle;
    };

    const vectorGrid = L.vectorGrid.protobuf(url, {
      pane: "vectorGridPane",
      getFeatureId: (feature) => feature.properties.Id,
      vectorTileLayerStyles: {
        maule2022: filterStyle(blueStyle),
        metropolitana2022: filterStyle(blueStyle),
        losrios2022: filterStyle(blueStyle),
        araucania2022: filterStyle(blueStyle),
        aysen2022: filterStyle(blueStyle),
        biobio2022: filterStyle(blackStyle),
        coquimbo2022: filterStyle(blueStyle),
        loslagos2022: filterStyle(blueStyle),
        ñuble2022: filterStyle(blueStyle),
        ohiggins2022: filterStyle(blueStyle),
        valparaiso2022: filterStyle(blueStyle),
      },
      interactive: true,
      clipTiles: false,
      buffer: 256,
    });
    vectorGrid.on("click", (e) => {
      onPolygonClick(e.layer.properties);
      const { properties } = e.layer;
      const token = localStorage.getItem("token");

      fetch(`http://localhost:8000/study_request_exists/${properties.Id}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((response) => response.json())
        .then((result) => {
          if (result.exists) {
            fetch(
              `http://localhost:8000/layer_study_request/by_layer/${properties.Id}`,
              {
                method: "GET",
                headers: { Authorization: `Bearer ${token}` },
              }
            )
              .then((response) => response.json())
              .then((studyRequest) => {
                let estadoColor = "black";
                if (studyRequest.estado === "En espera") {
                  estadoColor = "red";
                } else if (studyRequest.estado === "Preparando estudio") {
                  estadoColor = "orange";
                } else if (studyRequest.estado === "Realizando estudio") {
                  estadoColor = "blue";
                }
                const popupContent = `
                  <div>
                    <h3>Información de plantación</h3>
                    <p><strong>Especie:</strong> ${properties.Especie1}</p>
                    <p><strong>Año de plantación:</strong> ${properties.Anio_plant}</p>
                    <p><strong>Superficie:</strong> ${properties.Superficie}</p>
                    <p><strong>Comuna:</strong> ${properties.Comuna}</p>
                    <p><strong>Estado de estudio:</strong> <span style="color:${estadoColor};">${studyRequest.estado}</span></p>
                  </div>
                `;
                L.popup()
                  .setLatLng(e.latlng)
                  .setContent(popupContent)
                  .openOn(map);
              })
              .catch((error) =>
                console.error(
                  "Error al obtener la solicitud de estudio:",
                  error
                )
              );
          } else {
            fetch(`http://localhost:8000/study_done/${properties.Id}`, {
              method: "GET",
              headers: { Authorization: `Bearer ${token}` },
            })
              .then((response) => response.json())
              .then((studyStatus) => {
                let popupContent;
                if (studyStatus.done) {
                  popupContent = `
                    <div>
                      <h3>Información de plantación</h3>
                      <p><strong>Especie:</strong> ${properties.Especie1}</p>
                      <p><strong>Año de plantación:</strong> ${properties.Anio_plant}</p>
                      <p><strong>Superficie:</strong> ${properties.Superficie}</p>
                      <p><strong>Comuna:</strong> ${properties.Comuna}</p>
                      <p><strong>Estado de estudio:</strong> <span style="color:green;"> Certificado</span></p>
                      <button class="btn btn-primary" id="detailsButton">Detalles Técnicos</button>
                    </div>
                  `;
                  L.popup()
                    .setLatLng(e.latlng)
                    .setContent(popupContent)
                    .openOn(map);
                  document
                    .getElementById("detailsButton")
                    .addEventListener("click", () => {
                      navigate(`/plantaciones/${properties.Id}`, {
                        state: {
                          url: url,
                          polygonId: properties.Id,
                          xCoord: properties.xCoords,
                          yCoord: properties.yCoords,
                        },
                      });
                    });
                } else {
                  popupContent = `
                    <div>
                      <h3>Información de plantación</h3>
                      <p><strong>Especie:</strong> ${properties.Especie1}</p>
                      <p><strong>Año de plantación:</strong> ${properties.Anio_plant}</p>
                      <p><strong>Superficie:</strong> ${properties.Superficie}</p>
                      <p><strong>Comuna:</strong> ${properties.Comuna}</p>
                      <button class="btn btn-primary" id="studyButton">Solicitar estudio</button>
                    </div>
                  `;
                  L.popup()
                    .setLatLng(e.latlng)
                    .setContent(popupContent)
                    .openOn(map);
                  document
                    .getElementById("studyButton")
                    .addEventListener("click", () => {
                      const payload = {
                        layer_id: properties.Id.toString(),
                        url: url,
                        x_coord: properties.xCoords,
                        y_coord: properties.yCoords,
                      };

                      fetch(
                        "http://localhost:8000/submit_layer_study_request",
                        {
                          method: "POST",
                          headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify(payload),
                        }
                      )
                        .then((response) => response.json())
                        .then((data) => console.log("Envío exitoso:", data))
                        .catch((error) =>
                          console.error(
                            "Error al enviar la solicitud de estudio:",
                            error
                          )
                        );
                    });
                }
              })
              .catch((error) =>
                console.error(
                  "Error al verificar si el estudio se realizó:",
                  error
                )
              );
          }
        })
        .catch((error) =>
          console.error(
            "Error al verificar la existencia de la solicitud:",
            error
          )
        );
    });

    vectorGrid.on("mouseover", (e) => {
      const featureId = e.layer.properties.Id;
      vectorGrid.setFeatureStyle(featureId, {
        color: "red",
        fillColor: "red",
        fillOpacity: 1,
        fill: true,
      });
    });

    vectorGrid.on("mouseout", (e) => {
      const featureId = e.layer.properties.Id;
      vectorGrid.resetFeatureStyle(featureId);
    });

    vectorGrid.addTo(map);

    return () => {
      map.removeLayer(vectorGrid);
    };
  }, [map, url, onPolygonClick, selectedTreeSpecies]);

  return null;
};

export default VectorGridLayer;
