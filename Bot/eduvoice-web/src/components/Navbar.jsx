import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, Mic } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="navbar glass-panel">
            <div className="navbar-container container">
                <Link to="/" className="navbar-logo">
                    <BrainCircuit className="logo-icon" size={28} />
                    <span className="text-gradient">EduVoice AI</span>
                </Link>
                <ul className="nav-menu">
                    <li className="nav-item">
                        <Link to="/" className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}>Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/about" className={location.pathname === '/about' ? 'nav-link active' : 'nav-link'}>About</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/features" className={location.pathname === '/features' ? 'nav-link active' : 'nav-link'}>Features</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'nav-link active' : 'nav-link'}>Dashboard</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/contact" className={location.pathname === '/contact' ? 'nav-link active' : 'nav-link'}>Contact</Link>
                    </li>
                </ul>
                <div className="nav-actions">
                    <Link to="/chat" className="btn btn-primary start-btn">
                        <Mic size={18} />
                        <span>Launch Chat</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
