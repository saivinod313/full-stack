import React from 'react';
import { Brain, Activity, Clock, Target, TrendingUp } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
    // Mock data representing BKT internal state
    const bktSkills = [
        { name: 'Variables & Types', p_learn: 0.95, color: '#10B981' },
        { name: 'Control Flow (if/else)', p_learn: 0.88, color: '#10B981' },
        { name: 'Loops (for/while)', p_learn: 0.82, color: '#06B6D4' },
        { name: 'Functions', p_learn: 0.75, color: '#3B82F6' },
        { name: 'Recursion', p_learn: 0.45, color: '#8B5CF6' },
    ];

    return (
        <div className="page-enter">
            <section className="dashboard-header text-center">
                <div className="container">
                    <h1 className="hero-title">Student <span className="text-gradient">Analytics</span></h1>
                    <p className="text-muted">Real-time Bayesian Knowledge Tracing (BKT) metrics.</p>
                </div>
            </section>

            <section className="dashboard-content">
                <div className="container dashboard-grid">

                    {/* Top KPIs */}
                    <div className="kpi-cards">
                        <div className="kpi-card glass-panel">
                            <div className="kpi-icon"><Activity size={24} className="text-cyan" /></div>
                            <div className="kpi-data">
                                <span className="kpi-value">12.4 hrs</span>
                                <span className="kpi-label">Active Engagement (+53%)</span>
                            </div>
                        </div>
                        <div className="kpi-card glass-panel">
                            <div className="kpi-icon"><Target size={24} className="text-blue" /></div>
                            <div className="kpi-data">
                                <span className="kpi-value">77%</span>
                                <span className="kpi-label">Average Mastery</span>
                            </div>
                        </div>
                        <div className="kpi-card glass-panel">
                            <div className="kpi-icon"><Clock size={24} className="text-purple" /></div>
                            <div className="kpi-data">
                                <span className="kpi-value">420ms</span>
                                <span className="kpi-label">Avg Latency</span>
                            </div>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="dashboard-main-area">

                        {/* Left Column - BKT States */}
                        <div className="main-panel glass-panel bkt-panel">
                            <div className="panel-header">
                                <h2>Concept Mastery State <span className="text-gradient">P(Learn)</span></h2>
                                <p className="text-muted">Probability of student mastering the underlying skill.</p>
                            </div>

                            <div className="skills-list">
                                {bktSkills.map((skill, index) => (
                                    <div key={index} className="skill-item">
                                        <div className="skill-info">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-value">{(skill.p_learn * 100).toFixed(1)}%</span>
                                        </div>
                                        <div className="skill-bar-bg">
                                            <div
                                                className="skill-bar-fill"
                                                style={{
                                                    width: `${skill.p_learn * 100}%`,
                                                    background: skill.color
                                                }}
                                            ></div>
                                        </div>
                                        <div className="skill-status text-muted">
                                            {skill.p_learn >= 0.8 ? 'Challenge Available' : 'Scaffolding Recommended'}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Column - Interaction Graph Simulation */}
                        <div className="side-panel">
                            <div className="glass-panel insight-card">
                                <div className="insight-header">
                                    <Brain className="text-purple" />
                                    <h3>Learning Curve</h3>
                                </div>
                                <p className="text-muted mb-4">Mastery progression over last 10 interactions focusing on 'Recursion'.</p>

                                {/* Simulated Graph */}
                                <div className="simulated-graph">
                                    <svg viewBox="0 0 100 50" className="chart-svg">
                                        {/* Grid lines */}
                                        <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
                                        <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                                        <line x1="0" y1="40" x2="100" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />

                                        {/* Data Line */}
                                        <polyline
                                            fill="none"
                                            stroke="var(--accent-cyan)"
                                            strokeWidth="1.5"
                                            points="0,45 10,42 20,40 30,35 40,25 50,22 60,18 70,19 80,12 90,8 100,5"
                                        />

                                        {/* Threshold Line */}
                                        <line x1="0" y1="10" x2="100" y2="10" stroke="#10B981" strokeWidth="0.5" strokeDasharray="2,2" />
                                        <text x="2" y="8" fill="#10B981" fontSize="3">80% Threshold</text>
                                    </svg>
                                </div>
                            </div>

                            <div className="glass-panel insight-card mt-4">
                                <div className="insight-header">
                                    <TrendingUp className="text-blue" />
                                    <h3>Voice Engagement</h3>
                                </div>
                                <p className="text-muted">Students utilizing voice input average 4.2 more follow-up questions per session than text-only users.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
