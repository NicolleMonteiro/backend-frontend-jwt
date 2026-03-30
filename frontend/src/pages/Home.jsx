import { useState } from "react";
import axios from "axios";  
import { useNavigate } from "react-router-dom";
import "../styles/home.css"; 

const API = import.meta.env.VITE_API_URL;

export default function Home() {
    const [login, setLogin] = useState("");
    const [senha, setSenha] = useState("");
    const navigate = useNavigate();

    const entrar = async () => {
        try {
            const res = await axios.post(`${API}/login`, { login, senha });
            localStorage.setItem("token", res.data.token);
            alert("Login realizado com sucesso!");
            navigate("/adm");
        } catch (err) {
            alert("Login ou senha incorretos!");
        }
    };

    return (
        <div className="home-container">
            <div className="home-box">
                <h1 className="home-title">Colégio SENAI</h1>
                <p className="home-subtitle">Faça login para acessar a área administrativa</p>

                <div className="form-group">
                    <input 
                        placeholder="Login"
                        onChange={(e) => setLogin(e.target.value)}  
                    />
                    <input
                        type="password"
                        placeholder="Senha"
                        onChange={(e) => setSenha(e.target.value)}  
                    />
                    <button className="btn-entrar" onClick={entrar}>Entrar</button>
                </div>
            </div>
        </div>
    );
}