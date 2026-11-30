import React, { useState } from 'react';
import './notifications.css';

const Notifications = () => {
    const [promoEmail, setPromoEmail] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');

    return (
        <div className='notifications-container'>
            <h2>Contacto y notificaciones</h2>
            <form>
                <div>
                    <label>Correo para promociones:</label>
                    <input
                        type="email"
                        value={promoEmail}
                        onChange={(e) => setPromoEmail(e.target.value)}
                        placeholder="Introduce tu correo para promociones"
                    />
                </div>
                <div>
                    <label>Correo de contacto:</label>
                    <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="Introduce tu correo de contacto"
                    />
                </div>
                <div>
                    <label>Número de teléfono para notificaciones:</label>
                    <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="Introduce tu número de teléfono"
                    />
                </div>
            </form>
        </div>
    );
};

export default Notifications;