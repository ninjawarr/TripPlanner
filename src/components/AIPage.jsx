// src/components/AIPage.jsx
import React, { useState } from 'react';

const AIPage = ({ closeAI, simulatePlanGeneration }) => {
    const [inputValue, setInputValue] = useState("Create me a trip plan to Kerala for 3 days which covers romance, nightlife and my budget is 15000 from Chennai on 2025-10-29");
    const [chatHistory, setChatHistory] = useState([
        { type: 'ai', text: "Hi Rohith — tell me where you'd like to go, dates, budget and theme." }
    ]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSendChat = () => {
        if (!inputValue.trim()) return;

        const userMessage = { type: 'user', text: inputValue.trim() };
        setChatHistory([...chatHistory, userMessage]);
        setInputValue('');
        setIsLoading(true);

        // Simulate AI response and plan generation
        setTimeout(() => {
            setIsLoading(false);
            const aiResponse = { type: 'ai', text: "Your plans are ready! Tap on a card to see the full itinerary." };
            setChatHistory(prev => [...prev, aiResponse]);
            
            // Trigger the parent function to switch to PlansPage after a short delay
            setTimeout(simulatePlanGeneration, 800); 
        }, 3000); // 3-second delay for AI processing
    };
    
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSendChat();
        }
    }

    return (
        <section className="ai-page">
            <div style={{maxWidth:'1100px', margin:'0 auto', padding:'18px'}}>
                <button onClick={closeAI} className="btn" style={{marginBottom:'10px'}}>← Back</button>
                <div className="ai-layout">
                    <div className="ai-left">
                        <h3>Trip AI — Ask me anything</h3>
                        <div className="chat-box">
                            {chatHistory.map((msg, index) => (
                                <div key={index} style={{padding:'8px', marginTop:'8px', textAlign: msg.type === 'user' ? 'right' : 'left'}}>
                                    <div style={{display:'inline-block', background: msg.type === 'user' ? '#0ea5a4' : '#f8fafc', color: msg.type === 'user' ? '#fff' : 'inherit', padding:'8px', borderRadius:'10px', maxWidth:'80%'}}>
                                        {msg.type === 'ai' && <strong>Trip AI</strong>}
                                        <div style={{fontSize:'13px', color: msg.type === 'user' ? 'inherit' : 'var(--muted)', marginTop: msg.type === 'ai' ? '6px' : '0'}}>{msg.text}</div>
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div id="aiLoading" style={{padding:'8px', borderRadius:'8px', background:'#f8fafc', marginBottom:'8px'}}>
                                    <strong>Trip AI</strong>
                                    <div style={{fontSize:'13px', color:'var(--muted)', marginTop:'6px'}}>
                                        Generating 3 plans based on your request...
                                        <div style={{textAlign:'center', padding:'10px'}}><div className="loader"></div></div>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="input-row">
                            <input 
                                value={inputValue} 
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder='e.g. "Kerala, 3 days, romance, nightlife, budget 15000 from Chennai on 2025-10-29"' 
                            />
                            <button onClick={handleSendChat} disabled={isLoading}>Send</button>
                        </div>
                    </div>
                    <div className="ai-right">
                        <h4>AI Tips</h4>
                        <ul style={{fontSize:'13px', color:'var(--muted)', lineHeight:'1.6'}}>
                            <li>Be specific about dates and budget</li>
                            <li>Mention travel origin (Chennai)</li>
                            <li>Pick themes: heritage, romance, nightlife</li>
                            <li>Tap "Start sample plan" for a ready demo</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AIPage;