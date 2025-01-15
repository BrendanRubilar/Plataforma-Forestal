import React from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import PropTypes from 'prop-types';

export default function SearchBar({search, handleSearchChange, handleSearchSubmit }) {
  return (
    <div className="search-section">
      <Row className="justify-content-center mt-4">
        <Col xs={12} md={8}>
          <Form onSubmit={handleSearchSubmit} className="d-flex">
            <Form.Control
              type="text"
              placeholder="Buscar por comuna, provincia o región..."
              value={search}
              onChange={handleSearchChange}
              className="me-2"
            />
            <Button type="submit" variant="primary">Buscar</Button>
          </Form>
        </Col>
      </Row>
    </div>
  );
}

SearchBar.propTypes = {
    search: PropTypes.string.isRequired,
    handleSearchChange: PropTypes.func.isRequired,
    handleSearchSubmit: PropTypes.func.isRequired,
  };    
