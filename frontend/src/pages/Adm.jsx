import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/adm.css";

const API = import.meta.env.VITE_API_URL;

export default function Adm() {
    const [login, setLogin] = useState("");
    const [senha, setSenha] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            alert("Acesso negado!");
            window.location.href = "/";
        }
    }, []);

    const cadastrar = async () => {
        try {
            const token = localStorage.getItem("token");
            await axios.post(`${API}/register`, { login, senha }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert("Usuário cadastrado!");
        } catch {
            alert("Erro ao cadastrar");
        }
    };

    return (
        <div className="adm-container">
            <div className="adm-box">
                <h2>Área Administrativa</h2>
                <h3 style={{ fontSize: '18px', marginBottom: '15px', color: '#444' }}>Cadastrar Novo Usuário</h3>

                <input
                    placeholder="Login"
                    onChange={e => setLogin(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Senha"
                    onChange={e => setSenha(e.target.value)}
                />
                <button onClick={cadastrar} style={{ width: '100%', marginTop: '10px' }}>Cadastrar</button>
            </div>
        </div>
    );
}