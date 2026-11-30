import React, { useState } from 'react';
import './security.css';

const Security = () => {
    const [twoFactorAuth, setTwoFactorAuth] = useState(false);

    const handleToggle = () => {
        setTwoFactorAuth(!twoFactorAuth);
    };

    return (
        <div className='security-container'>
            <h2>Seguridad</h2>
            <form>
                <div className='form-group'>
                    <label>Contraseña:</label>
                    <button type="button" className='change-password-button'>Cambiar Contraseña</button>
                </div>
                <div className='form-group'>
                    <label>Autenticación en dos pasos:</label>
                    <label className="switch">
                        <input type="checkbox" checked={twoFactorAuth} onChange={handleToggle} />
                        <span className="slider"></span>
                    </label>
                </div>
                <button type="submit">Guardar Cambios</button>
            </form>
        </div>
    );
};

export default Security;