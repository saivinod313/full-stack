import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, Zap, Brain, Activity } from 'lucide-react';
import './Home.css';

const Home = () => {
    return (
        <div className="page-enter">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-container">
                    <div className="hero-content">
                        <div className="badge glass-panel">
                            <span className="dot"></span>
                            Live: EduVoice v2.0
                        </div>
                        <h1 className="hero-title">
                            The Future of Learning is <br />
                            <span className="text-gradient">Conversational</span>
                        </h1>
                        <p className="hero-subtitle">
                            Break free from static courses. Experience adaptive, voice-enabled tutoring powered by advanced Natural Language Processing and Bayesian Knowledge Tracing.
                        </p>
                        <div className="hero-actions">
                            <Link to="/chat" className="btn btn-primary hero-btn">
                                <Mic size={20} />
                                Start Voice Session
                            </Link>
                            <Link to="/about" className="btn btn-outline hero-btn">
                                Read the Research
                            </Link>
                        </div>
                        <div className="hero-stats">
                            <div className="stat">
                                <span className="stat-value text-gradient">+34%</span>
                                <span className="stat-label">Learning Outcomes</span>
                            </div>
                            <div className="stat">
                                <span className="stat-value text-gradient">+53%</span>
                                <span className="stat-label">Engagement Duration</span>
                            </div>
                            <div className="stat">
                                <span className="stat-value text-gradient">&lt;450ms</span>
                                <span className="stat-label">Response Latency</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual">
                        {/* abstract glowing orb representing AI */}
                        <div className="ai-orb-container">
                            <div className="orb-core"></div>
                            <div className="orb-ring ring-1"></div>
                            <div className="orb-ring ring-2"></div>
                            <div className="orb-ring ring-3"></div>

                            {/* Floating elements */}
                            <div className="floating-card glass-panel fc-1">
                                <Brain size={20} className="fc-icon purple" />
                                <div>
                                    <div className="fc-title">Intent Detected</div>
                                    <div className="fc-desc">"Elaborate on Recursion"</div>
                                </div>
                            </div>

                            <div className="floating-card glass-panel fc-2">
                                <Activity size={20} className="fc-icon cyan" />
                                <div>
                                    <div className="fc-title">BKT Mastery</div>
                                    <div className="fc-desc">P(L) = 0.82 (Scaffold Mode)</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Features Section */}
            <section className="highlights-section border-top">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Why EduVoice AI?</h2>
                        <p className="text-muted">A closed-loop system that adapts to you in real-time.</p>
                    </div>
                    <div className="highlights-grid">
                        <div className="highlight-card glass-panel">
                            <div className="icon-wrapper blue">
                                <Mic size={24} />
                            </div>
                            <h3>Natural Voice Interaction</h3>
                            <p>Eliminate typing friction. Engage with complex topics using your voice, allowing for deeper, more natural conversational inquiries.</p>
                        </div>
                        <div className="highlight-card glass-panel">
                            <div className="icon-wrapper purple">
                                <Brain size={24} />
                            </div>
                            <h3>Adaptive Instruction</h3>
                            <p>The system uses Bayesian Knowledge Tracing to constantly estimate your mastery, dynamically choosing between scaffolding or challenging you.</p>
                        </div>
                        <div className="highlight-card glass-panel">
                            <div className="icon-wrapper cyan">
                                <Zap size={24} />
                            </div>
                            <h3>Sub-Second Latency</h3>
                            <p>Built on a microservices architecture, the system processes streaming audio, classifies intent, and synthesizes speech in under 450ms.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
