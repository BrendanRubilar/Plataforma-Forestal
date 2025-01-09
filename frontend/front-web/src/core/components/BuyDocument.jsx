import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";
import '../../assets/css/buydocument.css';


const BuyDocument = () => {

    return (
        <Form className="buy-form">

        <h2>Información técnica</h2>

        <Button type="submit" className="submit-btn">Comprar información técnica</Button>
        </Form>


    )

};



export default BuyDocument;
