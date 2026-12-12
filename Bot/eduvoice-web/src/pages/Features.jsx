import React from 'react';
import { Mic, Brain, Activity, RefreshCw, Layers, ShieldCheck } from 'lucide-react';
import './Features.css';

const Features = () => {
    const featureList = [
        {
            id: 1,
            icon: <Mic size={32} />,
            title: "Real-Time Voice Streaming",
            desc: "Utilize WebSockets to stream audio with native VAD (Voice Activity Detection), minimizing bandwidth while capturing natural conversational inputs.",
            color: "blue"
        },
        {
            id: 2,
            icon: <Brain size={32} />,
            title: "Bayesian Knowledge Tracing",
            desc: "Our core student model mathematically estimates mastery probabilities (P_Learn) after every interaction, ensuring personalized learning paths.",
            color: "purple"
        },
        {
            id: 3,
            icon: <Layers size={32} />,
            title: "Transformer-Based NLU",
            desc: "A fine-tuned DistilBERT engine classifies student intents (e.g., 'Elaborate', 'Define', 'Solve') with 89% accuracy against educational datasets.",
            color: "cyan"
        },
        {
            id: 4,
            icon: <RefreshCw size={32} />,
            title: "Closed-Loop Adaptation",
            desc: "Unlike standard MOOCs that push static content, our Dialogue Manager uses reinforcement principles to switch between scaffolding and challenge modes.",
            color: "blue"
        },
        {
            id: 5,
            icon: <Activity size={32} />,
            title: "Low Latency Architecture",
            desc: "Optimized microservices ensure total round-trip time (Speech-to-Text-to-Speech) stays below 450ms, maintaining conversational immersion.",
            color: "purple"
        },
        {
            id: 6,
            icon: <ShieldCheck size={32} />,
            title: "Transient Audio Processing",
            desc: "Audio streams are processed entirely in memory and discarded immediately, ensuring strict data privacy and security for student interactions.",
            color: "cyan"
        }
    ];

    return (
        <div className="page-enter">
            <section className="features-hero">
                <div className="container text-center">
                    <h1 className="hero-title">Core <span className="text-gradient">Capabilities</span></h1>
                    <p className="hero-subtitle mx-auto" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        Explore the technical architecture that enables our multimodal intelligent tutoring system.
                    </p>
                </div>
            </section>

            <section className="features-grid-section">
                <div className="container">
                    <div className="heavy-grid">
                        {featureList.map(feature => (
                            <div key={feature.id} className="feature-card glass-panel">
                                <div className={`feature-icon-wrapper ${feature.color}`}>
                                    {feature.icon}
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-desc">{feature.desc}</p>
                                <div className="glow-effect"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="architecture-section">
                <div className="container">
                    <div className="glass-panel text-center" style={{ padding: '4rem 2rem' }}>
                        <h2>Ready to see it in action?</h2>
                        <p className="text-muted" style={{ margin: '1.5rem 0 2rem' }}>Join the 150+ students who improved their learning outcomes by 34%.</p>
                        <a href="/chat" className="btn btn-primary">Enter the Chat Arena</a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Features;
