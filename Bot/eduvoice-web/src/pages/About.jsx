import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="page-enter">
            <section className="about-hero">
                <div className="container">
                    <h1 className="hero-title text-center">Beyond <span className="text-gradient">Static MOOCs</span></h1>
                </div>
            </section>

            <section className="about-content">
                <div className="container content-container">
                    <div className="glass-panel text-block">
                        <h2>The Problem</h2>
                        <p>The democratization of education through digital platforms has created unprecedented opportunities. However, standard platforms grapple with the "one-size-fits-all" problem. They deliver identical content to all users, regardless of prior knowledge.</p>
                        <p>In traditional classrooms, teachers perceive confusion and adjust explanations instantly. Static platforms lack this critical feedback loop, leading to undetected knowledge gaps.</p>
                    </div>

                    <div className="glass-panel text-block highlight-block">
                        <h2 className="text-gradient">Our Solution</h2>
                        <p>EduVoice AI translates VanLehn's effective tutoring principles into a scalable digital format. By combining <strong>Automatic Speech Recognition (ASR)</strong> with <strong>Bayesian Knowledge Tracing (BKT)</strong>, we create a closed-loop system.</p>
                        <ul>
                            <li><strong>The "Voice-Effect":</strong> Spoken interaction lowers cognitive load, encouraging students to explain partial understandings rather than just searching for definitions.</li>
                            <li><strong>Dynamic Scaffolding:</strong> If mastery drops below 80%, the system automatically switches from quiz mode to explanatory scaffolding.</li>
                        </ul>
                    </div>

                    <div className="glass-panel text-block">
                        <h2>Project Impact</h2>
                        <p>In deployments with undergraduate cohorts, the multimodal approach resulted in a <strong>53% increase in sustained engagement</strong> over text-only equivalents. Students reported higher satisfaction (4.5/5) precisely because the friction of typing complex queries was eliminated.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
