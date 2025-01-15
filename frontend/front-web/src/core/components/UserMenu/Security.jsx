import React from 'react';
import './security.css';

const Security = () => {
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
                    <input type="checkbox" name="twoFactorAuth" />
                </div>
                <button type="submit">Guardar Cambios</button>
            </form>
        </div>
    );
};

export default Security;