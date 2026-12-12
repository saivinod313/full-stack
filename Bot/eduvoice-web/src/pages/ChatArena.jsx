import React, { useState, useEffect, useRef } from 'react';
import { Mic, Send, User, Activity, BrainCircuit, Brain } from 'lucide-react';
import './ChatArena.css';

import { GoogleGenerativeAI } from '@google/generative-ai';

// Note: For a real production app, never expose the API key in frontend code. 
// It should be passed as an environment variable (e.g., import.meta.env.VITE_GEMINI_API_KEY) and ideally proxied through a backend.
// For this prototype, the API key needs to be provided below.
const API_KEY = ""; // USER MUST ADD THEIR GEMINI API KEY HERE
const genAI = new GoogleGenerativeAI(API_KEY);

const ChatArena = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'bot', text: 'Hello! I am EduVoice AI. Would you like to review Recursion or solve a new problem today?' }
    ]);
    const [inputText, setInputText] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [masteryProb, setMasteryProb] = useState(0.45);
    const messagesEndRef = useRef(null);
    const recognitionRef = useRef(null);

    useEffect(() => {
        // Initialize SpeechRecognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onstart = () => {
                setIsRecording(true);
            };

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                handleVoiceInput(transcript);
            };

            recognition.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsRecording(false);
            };

            recognition.onend = () => {
                setIsRecording(false);
            };

            recognitionRef.current = recognition;
        } else {
            console.warn("Speech Recognition API is not supported in this browser.");
        }
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isProcessing, isRecording]);

    const getGeminiResponse = async (userInput) => {
        setIsProcessing(true);
        try {
            if (!API_KEY) {
                setMessages(prev => [...prev, {
                    id: Date.now(),
                    sender: 'bot',
                    text: '⚠️ To enable dynamic AI responses, please add your Gemini API Key in src/pages/ChatArena.jsx.'
                }]);
                setIsProcessing(false);
                return;
            }

            const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

            // System prompt for educational context
            const prompt = `You are EduVoice AI, an advanced, highly knowledgeable, and friendly educational tutor for computer science. 
            The student says: "${userInput}". 
            Respond concisely (2-3 sentences max) like a helpful tutor. If they ask a question, explain it clearly using analogies.`;

            const result = await model.generateContent(prompt);
            const responseText = result.response.text();

            // Simulate BKT Mastery update based on the engagement
            const newMastery = Math.min(0.99, masteryProb + (Math.random() * 0.1));

            setMessages(prev => [...prev, { id: Date.now(), sender: 'bot', text: responseText }]);
            setMasteryProb(newMastery);

        } catch (error) {
            console.error("Gemini API Error:", error);
            setMessages(prev => [...prev, { id: Date.now(), sender: 'bot', text: 'Sorry, I encountered an error communicating with the brain center.' }]);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleSendText = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const newMsg = { id: Date.now(), sender: 'user', text: inputText };
        setMessages(prev => [...prev, newMsg]);
        setInputText('');
        getGeminiResponse(inputText);
    };

    const handleVoiceInput = (transcript) => {
        setIsRecording(false);
        setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: transcript, type: 'voice' }]);
        getGeminiResponse(transcript);
    };

    const toggleRecording = () => {
        if (isRecording) {
            // Stop recording
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            } else {
                setIsRecording(false);
            }
        } else {
            // Start recording
            if (recognitionRef.current) {
                recognitionRef.current.start();
            } else {
                alert("Your browser does not support the Web Speech API. Try using Google Chrome or Edge.");
            }
        }
    };

    return (
        <div className="page-enter">
            <div className="container chat-container">

                {/* Left Panel - Chat */}
                <div className="chat-main glass-panel">
                    <div className="chat-header border-bottom">
                        <div className="bot-info">
                            <div className="bot-avatar"><BrainCircuit size={20} /></div>
                            <div>
                                <h2>EduVoice Assistant</h2>
                                <span className="status text-gradient">Online &middot; Sub-450ms Latency</span>
                            </div>
                        </div>
                    </div>

                    <div className="chat-messages">
                        {messages.map(msg => (
                            <div key={msg.id} className={`message-wrapper ${msg.sender}`}>
                                <div className="message-avatar">
                                    {msg.sender === 'bot' ? <BrainCircuit size={16} /> : <User size={16} />}
                                </div>
                                <div className={`message-bubble ${msg.type === 'voice' ? 'voice-msg' : ''}`}>
                                    {msg.text}
                                    {msg.type === 'voice' && <Mic size={12} className="voice-indicator" />}
                                </div>
                            </div>
                        ))}

                        {isRecording && (
                            <div className="message-wrapper user">
                                <div className="message-avatar"><User size={16} /></div>
                                <div className="message-bubble recording-bubble">
                                    <span className="listening-text">Listening (Speak Now)...</span>
                                    <div className="waveform">
                                        <span className="bar"></span><span className="bar"></span><span className="bar"></span><span className="bar"></span><span className="bar"></span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {isProcessing && (
                            <div className="message-wrapper bot">
                                <div className="message-avatar"><BrainCircuit size={16} /></div>
                                <div className="message-bubble typing-indicator">
                                    <span></span><span></span><span></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="chat-input-area border-top">
                        <form onSubmit={handleSendText} className="input-form">
                            <input
                                type="text"
                                placeholder="Type a message or use voice..."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                disabled={isRecording || isProcessing}
                            />
                            <button
                                type="button"
                                className={`icon-btn mic-btn ${isRecording ? 'recording' : ''}`}
                                onClick={toggleRecording}
                                disabled={isProcessing}
                                title={recognitionRef.current ? "Start Voice Input" : "Voice Input Not Supported"}
                            >
                                <Mic size={20} />
                            </button>
                            <button
                                type="submit"
                                className="icon-btn send-btn"
                                disabled={!inputText.trim() || isRecording || isProcessing}
                            >
                                <Send size={20} />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Right Panel - BKT Context */}
                <div className="chat-sidebar glass-panel">
                    <div className="sidebar-header border-bottom">
                        <h3>System Telemetry</h3>
                    </div>

                    <div className="telemetry-block">
                        <div className="t-header">
                            <span>Current Intent</span>
                            <Activity size={16} className="text-cyan" />
                        </div>
                        <div className="t-value">Explanation</div>
                        <div className="t-sub">Confidence: 89.2%</div>
                    </div>

                    <div className="telemetry-block">
                        <div className="t-header">
                            <span>BKT Mastery P(L)</span>
                            <Brain size={16} className="text-purple" />
                        </div>
                        <div className="mastery-bar-container">
                            <div className="mastery-bar" style={{ width: `${masteryProb * 100}%` }}></div>
                        </div>
                        <div className="t-sub">Current: {(masteryProb * 100).toFixed(1)}%</div>
                    </div>

                    <div className="telemetry-block status-block">
                        <h4>Pedagogical State:</h4>
                        <p className={masteryProb < 0.8 ? 'state text-blue' : 'state text-green'}>
                            {masteryProb < 0.8 ? 'Scaffolding Mode' : 'Challenge Mode'}
                        </p>
                        <small className="text-muted">Dynamic adjustment based on P(L) threshold of 0.8.</small>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ChatArena;
