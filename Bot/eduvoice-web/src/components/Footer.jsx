import React from 'react';
import { BrainCircuit } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer border-top">
            <div className="container footer-container">
                <div className="footer-brand">
                    <div className="footer-logo">
                        <BrainCircuit className="logo-icon" size={24} />
                        <span className="text-gradient">EduVoice AI</span>
                    </div>
                    <p className="footer-desc">
                        Empowering students with adaptive, voice-enabled intelligent tutoring built on Bayesian Knowledge Tracing.
                    </p>
                </div>
                <div className="footer-links">
                    <div className="link-group">
                        <h4>Platform</h4>
                        <ul>
                            <li><a href="/features">Features</a></li>
                            <li><a href="/chat">Voice Chat Arena</a></li>
                            <li><a href="/dashboard">Student Dashboard</a></li>
                        </ul>
                    </div>
                    <div className="link-group">
                        <h4>Research</h4>
                        <ul>
                            <li><a href="/about">Methodology</a></li>
                            <li><a href="#">Publications</a></li>
                            <li><a href="#">Architecture</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="footer-bottom border-top">
                <p>&copy; {new Date().getFullYear()} EduVoice AI Research Project. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
