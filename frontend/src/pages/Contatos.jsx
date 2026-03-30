import { useState } from "react";
import "../styles/contatos.css";

export default function Contatos() {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [assunto, setAssunto] = useState("");

    const enviar = () => {
        alert("Mensagem enviada com sucesso!");
    };

    return (
        <div className="contato-container">
            <div className="contato-box">
                <h2>Contato</h2>

                <input placeholder="Nome" onChange={e => setNome(e.target.value)} />
                <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
                <textarea 
                    placeholder="Assunto" 
                    rows="4"
                    onChange={e => setAssunto(e.target.value)} 
                />
                
                <button onClick={enviar} style={{ width: '100%', marginTop: '10px' }}>Enviar</button>
            </div>
        </div>
    );
}