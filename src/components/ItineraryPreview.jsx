// src/components/ItineraryPreview.jsx
import React, { useState, useEffect } from 'react';

const ItineraryPreview = ({ plan, getIcon, showToast }) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000); // Simulate AI generation delay

        return () => clearTimeout(timer);
    }, [plan]); // Re-run effect when a new plan is selected

    const finalizeAndBook = () => {
        showToast(`Finalizing and booking: ${plan.name}! (Simulated)`);
    };

    if (isLoading) {
        return (
            <div className="itinerary" style={{marginTop: '20px'}}>
                <div className="typing-container">
                    <div style={{fontSize:'14px', color:'var(--muted)', marginBottom:'10px'}}>Generating detailed plan...</div>
                    <div className="typing-dots"></div>
                    <div className="typing-dots"></div>
                    <div className="typing-dots"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="itinerary" style={{marginTop: '20px'}}>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <h4>Full Itinerary — {plan.name}</h4>
                <div className="plan-actions">
                    <button className="btn primary" onClick={finalizeAndBook}>Finalize & Book</button>
                </div>
            </div>

            {plan.days.map((day, dayIdx) => (
                <div key={dayIdx} className="itinerary-day-card">
                    <div className="day-header" style={{backgroundImage: `url('${day.image || plan.image}')`}}>
                        <div className="day-title">{day.title}</div>
                    </div>
                    <h4 style={{marginBottom:'12px'}}>What you will enjoy</h4>
                    <div className="details-box">
                        {day.morning && <div className="day-detail-item"><img src={getIcon('morning')} alt="Morning icon" /> <span><strong>Morning:</strong> {day.morning}</span></div>}
                        {day.full_day && <div className="day-detail-item"><img src={getIcon('full day')} alt="Full Day icon" /> <span><strong>Full Day:</strong> {day.full_day}</span></div>}
                        {day.evening && <div className="day-detail-item"><img src={getIcon('evening')} alt="Evening icon" /> <span><strong>Evening:</strong> {day.evening}</span></div>}
                        {day.meals && <div className="day-detail-item"><img src={getIcon('meals')} alt="Meals icon" /> <span><strong>Meals:</strong> {day.meals}</span></div>}
                    </div>
                    {/* Assuming Day 1, 2, 3 have some 'details' property which is missing in data, adding a placeholder */}
                    <h4 style={{marginTop:'20px', marginBottom:'10px'}}>More Details</h4>
                    <div className="details-box">
                         <p>{day.details || `Detailed travel logistics and booking links for ${day.title.split('—')[0].trim()}.`}</p>
                    </div>
                </div>
            ))}

            <div style={{marginTop:'20px', textAlign:'center'}}>
                <button className="btn primary" onClick={finalizeAndBook}>Finalize & Book</button>
            </div>
        </div>
    );
};

export default ItineraryPreview;