import React from "react";
import { Modal } from "react-bootstrap";
import '../../assets/css/testImages.css';

const TestImages = () => {
  const [show, setShow] = React.useState(false);
  const [selectedImage, setSelectedImage] = React.useState("");

  const handleClose = () => setShow(false);
  const handleShow = (imgSrc) => {
    setSelectedImage(imgSrc);
    setShow(true);
  };

  return (
    <div className="image-container">
      {/* Imagen grande a la izquierda */}
      <div className="large-image">
        <img
          src="/images/demo1.jpg"
          className="img-fluid custom-image rounded"
          alt="Imagen grande"
          onClick={() => handleShow("/images/demo1.jpg")}
        />
      </div>

      {/* Contenedor de imágenes pequeñas en formato 2x2 */}
      <div className="small-images">
        <img
          src="/images/demo2.jpg"
          className="img-fluid small-image rounded"
          alt="Imagen pequeña 1"
          onClick={() => handleShow("/images/demo2.jpg")}
        />
        <img
          src="/images/demo3.jpg"
          className="img-fluid small-image rounded"
          alt="Imagen pequeña 2"
          onClick={() => handleShow("/images/demo3.jpg")}
        />
        <img
          src="/images/demo4.jpg"
          className="img-fluid small-image rounded"
          alt="Imagen pequeña 3"
          onClick={() => handleShow("/images/demo4.jpg")}
        />
        <img
          src="/images/demo5.jpg"
          className="img-fluid small-image rounded"
          alt="Imagen pequeña 4"
          onClick={() => handleShow("/images/demo5.jpg")}
        />
      </div>

      {/* Modal para imagen en pantalla completa */}
      <Modal show={show} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Imagen en Pantalla Completa</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img src={selectedImage} className="img-fluid" alt="Imagen en Pantalla Completa" />
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default TestImages;
