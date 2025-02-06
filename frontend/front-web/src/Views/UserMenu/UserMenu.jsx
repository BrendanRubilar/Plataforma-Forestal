import React, { useState,useEffect } from 'react';
import './usermenu.css';
import Footer from '../../core/components/NavBar_Footer/Footer.jsx';
import Account from '../../core/components/UserMenu/Account.jsx';
import Accesibility from '../../core/components/UserMenu/Accesibility.jsx';
import Notifications from '../../core/components/UserMenu/Notifications.jsx';
import Security from '../../core/components/UserMenu/Security.jsx';
import Sessions from '../../core/components/UserMenu/Sessions.jsx'; 
import BillPayment from '../../core/components/UserMenu/BillPayment.jsx';
import PublicationsManager from '../../core/components/UserMenu/PublicationsManager.jsx';
import { useNavigate } from 'react-router-dom';
import "bootstrap-icons/font/bootstrap-icons.css";

const UserMenu = () => {
    const [selectedMenu, setSelectedMenu] = useState('Bienvenido');
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            fetch("http://localhost:8000/users/me", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
                .then((response) => {
                    if (response.ok) {
                        return response.json();
                    } else {
                        throw new Error("No autorizado");
                    }
                })
                .then((data) => {
                    console.log("Usuario autenticado:", data);
                })
                .catch((error) => {
                    console.error(error);
                    localStorage.removeItem("token");
                    navigate("/");
                });
        } else {
            navigate("/");
        }
    }, [navigate]);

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
        <div className='main-section-menu'>

            <div className="user-menu-container">
                <aside>
                    <h2>Menú de Usuario</h2>
                    <div>
                        <h3>Perfil</h3>
                        <ul>
                            <li onClick={() => setSelectedMenu('Perfil')}> <i className="bi bi-person-circle"></i> Cuenta</li>
                            <li onClick={() => setSelectedMenu('Accesibilidad')}> <i className="bi bi-universal-access-circle"></i> Accesibilidad</li>
                            <li onClick={() => setSelectedMenu('Contacto y notificación')}> <i className="bi bi-envelope"></i> Contacto y notificación</li>
                        </ul>
                    </div>
                    <div>
                        <h3>Pagos y Seguridad</h3>
                        <ul>
                            <li onClick={() => setSelectedMenu('Seguridad y autentificación')}> <i className="bi bi-shield-lock"></i> Seguridad y autentificación</li>
                            <li onClick={() => setSelectedMenu('Sesiones')}> <i className="bi bi-laptop"></i> Sesiones</li>
                            <li onClick={() => setSelectedMenu('Pagos y datos bancarios')}>  <i className="bi bi-credit-card"></i> Pagos y datos bancarios</li>
                        </ul>
                    </div>
                    <div>
                        <h3>Publicaciones</h3>
                        <ul>
                            <li onClick={() => setSelectedMenu('Publicaciones creadas')}> <i className="bi bi-file-earmark"></i> Publicaciones creadas</li>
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