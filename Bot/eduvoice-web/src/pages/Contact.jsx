import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const [formStatus, setFormStatus] = useState('idle');

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('sending');
        // Simulate network request
        setTimeout(() => {
            setFormStatus('success');
            e.target.reset();
            setTimeout(() => setFormStatus('idle'), 3000);
        }, 1500);
    };

    return (
        <div className="page-enter">
            <section className="contact-hero text-center">
                <div className="container">
                    <h1 className="hero-title">Get in <span className="text-gradient">Touch</span></h1>
                    <p className="text-muted">Questions about the research or the platform? Reach out to our team.</p>
                </div>
            </section>

            <section className="contact-section">
                <div className="container contact-container">

                    <div className="contact-info glass-panel">
                        <h3>Contact Information</h3>
                        <p className="text-muted mb-4">Fill out the form and our team will get back to you within 24 hours.</p>

                        <div className="info-item">
                            <div className="info-icon">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4>Location</h4>
                                <p className="text-muted">Mohan Babu University,<br />Sree Sainath Nagar, Tirupati, AP, India</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="info-icon">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4>Email</h4>
                                <p className="text-muted">research@eduvoice.ai.edu</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-wrapper glass-panel">
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input type="text" id="name" required placeholder="Dr. Alan Turing" />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input type="email" id="email" required placeholder="alan@example.com" />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea id="message" rows="5" required placeholder="I'm interested in deploying the voice-enabled tutoring system..."></textarea>
                            </div>

                            <button
                                type="submit"
                                className={`btn btn-primary submit-btn ${formStatus}`}
                                disabled={formStatus !== 'idle'}
                            >
                                {formStatus === 'idle' && <><Send size={18} /> Send Message</>}
                                {formStatus === 'sending' && 'Sending...'}
                                {formStatus === 'success' && 'Message Sent!'}
                            </button>
                        </form>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default Contact;
