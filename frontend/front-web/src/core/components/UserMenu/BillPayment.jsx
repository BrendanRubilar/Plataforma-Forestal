import React, { useState } from 'react';
import './billpayment.css';


const BillPayment = () => {
    const [cardNumber, setCardNumber] = useState('');
    const [cardName, setCardName] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [cvv, setCvv] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ cardNumber, cardName, expiryDate, cvv });
    };

    return (
        <div className='bill-payment-container'>
            <h2>Datos de Pago</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Número de Tarjeta:</label>
                    <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        maxLength="16"
                        required
                    />
                </div>
                <div>
                    <label>Nombre en la Tarjeta:</label>
                    <input
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Fecha de Expiración:</label>
                    <input
                        type="text"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                        placeholder="MM/AA"
                        maxLength="5"
                        required
                    />
                </div>
                <div>
                    <label>CVV:</label>
                    <input
                        type="text"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value)}
                        maxLength="3"
                        required
                    />
                </div>
                <button type="submit">Agregar Tarjeta</button>
            </form>
        </div>
    );
};

export default BillPayment;