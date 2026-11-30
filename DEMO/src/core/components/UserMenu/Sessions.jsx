import React from 'react';
import './sessions.css';

const Sessions = () => {
    const sessions = [
        { id: 1, name: 'Sesión 1' },
        { id: 2, name: 'Sesión 2' },
        { id: 3, name: 'Sesión 3' },
    ];

    return (
        <div className="sessions-container">
            <h2 className="sessions-title">Sesiones activas</h2>
            <ul className="sessions-list">  
                {sessions.map(session => (
                    <li key={session.id} className="session-item">
                        {session.name}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Sessions;