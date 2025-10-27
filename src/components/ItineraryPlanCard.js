import React from 'react';

const ItineraryPlanCard = ({ plan, onSelect, onCustomize }) => {
  return (
    // The individual card style for separation and emphasis
    <div className="plan-card">
      <h3>{plan.title}</h3>
      
      {/* Simplified Itinerary Content */}
      <div className="itinerary-details">
        {/* Placeholder for Day 1, Day 2, etc. */}
        <p>Day 1: Sightseeing and Local Cuisine</p>
        <p>Day 2: River Rafting or Hiking</p>
        <p>Day 3: Farewell Dinner and Souvenirs</p>
        {/* ... More details here ... */}
      </div>

      <div className="plan-actions">
        <button className="customize-btn" onClick={() => onCustomize(plan.id)}>
          Customize Plan
        </button>
        <button className="select-btn" onClick={() => onSelect(plan.id)}>
          Select Plan
        </button>
      </div>
    </div>
  );
};

export default ItineraryPlanCard;