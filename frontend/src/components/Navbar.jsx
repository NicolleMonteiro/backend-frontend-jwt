import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar">
            <div style={{ fontWeight: 'bold', color: 'white', fontSize: '20px' }}>SENAI</div>
            <div style={{ display: 'flex', gap: '25px' }}>
                <Link to="/">HOME</Link>
                <Link to="/adm">ADM</Link>
                <Link to="/contatos">CONTATOS</Link>
            </div>
        </nav>
    );
}