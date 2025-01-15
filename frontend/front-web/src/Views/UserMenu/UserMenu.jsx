import React, { useState } from 'react';
import './usermenu.css';
import Footer from '../../core/components/NavBar_Footer/Footer.jsx';
import Account from '../../core/components/UserMenu/Account.jsx';
import Accesibility from '../../core/components/UserMenu/Accesibility.jsx';
import Notifications from '../../core/components/UserMenu/Notifications.jsx';
import Security from '../../core/components/UserMenu/Security.jsx';
import Sessions from '../../core/components/UserMenu/Sessions.jsx';
import BillPayment from '../../core/components/UserMenu/billPayment.jsx';
import PublicationsManager from '../../core/components/UserMenu/PublicationsManager.jsx';

const UserMenu = () => {
    const [selectedMenu, setSelectedMenu] = useState('Bienvenido');

    const renderContent = () => {
        switch (selectedMenu) {
            case 'Perfil':
                return <Account />;
            case 'Accesibilidad':
                return <Accesibility />;
            case 'Contacto y notificación':
                return <Notifications />;
            case 'Seguridad y autentificación':
                return <Security />;
            case 'Sesiones':
                return <Sessions />;
            case 'Pagos y datos bancarios':
                return <BillPayment />;
            case 'Publicaciones creadas':
                return <PublicationsManager />;
            default:
                return <p>Selecciona una opción del menú para ver más detalles.</p>;
        }
    };

    return (
        <div className='main-section'>

            <div className="user-menu-container">
                <aside>
                    <h2>Menú de Usuario</h2>
                    <div>
                        <h3>Perfil</h3>
                        <ul>
                            <li onClick={() => setSelectedMenu('Perfil')}>Cuenta</li>
                            <li onClick={() => setSelectedMenu('Accesibilidad')}>Accesibilidad</li>
                            <li onClick={() => setSelectedMenu('Contacto y notificación')}>Contacto y notificación</li>
                        </ul>
                    </div>
                    <div>
                        <h3>Pagos y Seguridad</h3>
                        <ul>
                            <li onClick={() => setSelectedMenu('Seguridad y autentificación')}>Seguridad y autentificación</li>
                            <li onClick={() => setSelectedMenu('Sesiones')}>Sesiones</li>
                            <li onClick={() => setSelectedMenu('Pagos y datos bancarios')}>Pagos y datos bancarios</li>
                        </ul>
                    </div>
                    <div>
                        <h3>Publicaciones</h3>
                        <ul>
                            <li onClick={() => setSelectedMenu('Publicaciones creadas')}>Publicaciones creadas</li>
                        </ul>
                    </div>
                </aside>

                <main>
                    <h1>{selectedMenu}</h1>
                    {renderContent()}
                </main>
            </div>

            <Footer />

        </div>

    );
};

export default UserMenu;