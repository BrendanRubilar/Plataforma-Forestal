import React, { useState } from 'react';
import './accesibility.css';

const Accesibility = () => {
    const [theme, setTheme] = useState('light');

    const handleThemeChange = (e) => {
        setTheme(e.target.value);
    };

    return (
        <div className='accesibility-container'>
            <h2>Accesibilidad</h2>
            <form>
                <div>
                    <label>Elige el tema de la interfaz:</label>
                    <select value={theme} onChange={handleThemeChange}>
                        <option value="light">Claro</option>
                        <option value="dark">Oscuro</option>
                    </select>
                </div>
                <button type="submit">Guardar Cambios</button>
            </form>
        </div>
    );
};

export default Accesibility;