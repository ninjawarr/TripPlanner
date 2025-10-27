// src/components/PlanCard.jsx
import React, { useState } from 'react';

const PlanCard = ({ plan, idx, showDetailedItinerary, updatePlan, showToast }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState('');

    const handleEdit = (e) => {
        e.stopPropagation(); // Prevent the card click (showDetailedItinerary)
        setIsEditing(true);
    };

    const handleConfirmUpdate = (e) => {
        e.stopPropagation();
        if (editText.trim()) {
            // The `plan` object contains the `id` and the current plan structure
            updatePlan(plan, editText); 
            setIsEditing(false);
            setEditText('');
        } else {
            showToast("Please enter your changes.");
        }
    };

    // Use a general list of activities for the card body preview
    const dayPointsHtml = plan.days.map((day, index) => (
        <div key={index} className="plan-day-preview">
            <h5 className="day-header-preview">Day {index + 1}</h5>
            <ul className="day-points">
                {/* Display up to 4 activities from the 'all_activities' array */}
                {day.all_activities.slice(0, 4).map((activity, i) => (
                    <li key={i}>{activity}</li>
                ))}
            </ul>
        </div>
    ));

    return (
        <div className="plan-card" onClick={() => showDetailedItinerary(plan)}>
            <div className="plan-card-body">
                <div className="plan-header-section">
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'6px', paddingTop:'8px'}}>
                        <h4 className="plan-title">{plan.title}</h4>
                    </div>
                    <p className="plan-theme">{plan.short_desc}</p>
                    <div className="plan-meta">Duration: {plan.days.length} days</div>
                </div>

                <div className="plan-itinerary-preview">
                    {dayPointsHtml}
                </div>

                {/* Edit/Action Section */}
                <div className="plan-card-edit">
                    {isEditing ? (
                        <>
                            <textarea
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                placeholder="e.g. Include Munnar in Day 2, add a spa session..."
                                onClick={(e) => e.stopPropagation()}
                            />
                            <button className="btn primary small" onClick={handleConfirmUpdate}>Apply Changes</button>
                            <button className="btn secondary small" onClick={(e) => {e.stopPropagation(); setIsEditing(false); setEditText('');}}>Cancel</button>
                        </>
                    ) : (
                        <div className="plan-actions-buttons">
                            <button className="btn orange" onClick={handleEdit}>Customize Plan</button>
                            <button className="btn green" onClick={() => showDetailedItinerary(plan)}>Select Plan</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PlanCard;