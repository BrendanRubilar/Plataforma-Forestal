import React, { useState, useEffect } from 'react';
import './account.css';

const Account = () => {
    const [username, setUsername] = useState("");
    const [privateEmail, setPrivateEmail] = useState("");
    const [publicEmail, setPublicEmail] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [companyDescription, setCompanyDescription] = useState("");
    const [companyUrl, setCompanyUrl] = useState("");
    const [companyIg, setCompanyIg] = useState("");
    const [companyFc, setCompanyFc] = useState("");
    const [companyTk, setCompanyTk] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            fetch("http://localhost:8000/users/me", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
                .then((res) => res.json())
                .then((data) => {
                    setUsername(data.username);
                    setPrivateEmail(data.email);
                    setPublicEmail(data.public_mail || "");
                    setCompanyName(data.company_name || "");
                    setCompanyDescription(data.company_description || "");
                    setCompanyUrl(data.company_url || "");
                    setCompanyIg(data.company_ig || "");
                    setCompanyFc(data.company_fc || "");
                    setCompanyTk(data.company_tk || "");
                })
                .catch((error) => console.error(error));
        }
    }, []);

    const handleSaveChanges = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        const updatedUser = {};

        if (publicEmail.trim()) updatedUser.public_mail = publicEmail;
        if (companyName.trim()) updatedUser.company_name = companyName;
        if (companyDescription.trim()) updatedUser.company_description = companyDescription;
        if (companyUrl.trim()) updatedUser.company_url = companyUrl;
        if (companyIg.trim()) updatedUser.company_ig = companyIg;
        if (companyFc.trim()) updatedUser.company_fc = companyFc;
        if (companyTk.trim()) updatedUser.company_tk = companyTk;

        try {
            const response = await fetch("http://localhost:8000/users/me", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(updatedUser),
            });

            if (response.ok) {
                alert("Datos actualizados exitosamente");
            } else {
                const data = await response.json();
                alert(`Error: ${data.detail}`);
            }
        } catch (error) {
            console.error(error);
            alert("Error al actualizar los datos");
        }
    };

    return (
        <div className='main2'>
            <h2>Ajustes de cuenta</h2>
            <div className='account-container'>
                <form className='form-container' onSubmit={handleSaveChanges}>
                    <div>
                        <label>Nombre de Usuario:</label>
                        <input type="text" value={username} readOnly />
                    </div>
                    <div>
                        <label>Correo Público:</label>
                        <input
                            type="email"
                            name="publicEmail"
                            value={publicEmail}
                            onChange={(e) => setPublicEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>Correo Personal:</label>
                        <input type="email" value={privateEmail} readOnly />
                    </div>
                    <div>
                        <label>Nombre de Empresa (Opcional):</label>
                        <input
                            type="text"
                            name="companyName"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>Descripción de Empresa (Opcional):</label>
                        <textarea
                            name="companyDescription"
                            value={companyDescription}
                            onChange={(e) => setCompanyDescription(e.target.value)}
                        ></textarea>
                    </div>
                    <div>
                        <label>URL a Organización/Empresa:</label>
                        <input
                            type="url"
                            name="companyUrl"
                            value={companyUrl}
                            onChange={(e) => setCompanyUrl(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>Instagram:</label>
                        <input
                            type="url"
                            name="companyIg"
                            value={companyIg}
                            onChange={(e) => setCompanyIg(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>Facebook:</label>
                        <input
                            type="url"
                            name="companyFc"
                            value={companyFc}
                            onChange={(e) => setCompanyFc(e.target.value)}
                        />
                    </div>
                    <div>
                        <label>TikTok:</label>
                        <input
                            type="url"
                            name="companyTk"
                            value={companyTk}
                            onChange={(e) => setCompanyTk(e.target.value)}
                        />
                    </div>
                    <button type="submit" className='submit-button'>Guardar Cambios</button>
                </form>
            </div>
        </div>
    );
};

export default Account;