import React, { useState } from 'react';
import './account.css';

const Account = () => {
    const [socialLinks, setSocialLinks] = useState(['', '']);

    const addSocialLink = () => {
        setSocialLinks([...socialLinks, '']);
    };

    const handleSocialLinkChange = (index, value) => {
        const newSocialLinks = [...socialLinks];
        newSocialLinks[index] = value;
        setSocialLinks(newSocialLinks);
    };

    return (

        <div className='main2'>
            <h2>Ajustes de cuenta</h2>


            <div className='account-container'>

                <form className='form-container'>
                    <div>
                        <label>Nombre:</label>
                        <input type="text" name="name" />
                    </div>
                    <div>
                        <label>Correo Público:</label>
                        <input type="email" name="publicEmail" />
                    </div>
                    <div>
                        <label>Correo Personal:</label>
                        <input type="email" name="privateEmail" />
                    </div>
                    <div>
                        <label>Nombre de Empresa (Opcional):</label>
                        <input type="text" name="companyName" />
                    </div>
                    <div>
                        <label>Descripción de Empresa (Opcional):</label>
                        <textarea name="companyDescription"></textarea>
                    </div>
                    <div>
                        <label>URL a Organización/Empresa:</label>
                        <input type="url" name="companyUrl" />
                    </div>
                    <div>
                        <label>Redes Sociales:</label>
                        {socialLinks.map((link, index) => (
                            <input
                                key={index}
                                type="url"
                                value={link}
                                onChange={(e) => handleSocialLinkChange(index, e.target.value)}
                            />
                        ))}
                        <button type="button" onClick={addSocialLink} className='normal-button'>
                            Agregar otra red social
                        </button>
                    </div>
                    <button type="submit" className='submit-button'>Guardar Cambios</button>
                </form>

                <div className='photo-container'>
                    <p>Subir foto aqui</p>
                    <button>Subir Foto</button>

                </div>

            </div>

        </div>

    );
};

export default Account;