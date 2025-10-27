// src/components/PlansPage.jsx (Minimal changes for layout focus)
import React from 'react';
import PlanCard from './PlanCard';
import ItineraryPreview from './ItineraryPreview';

const PlansPage = ({ backToHome, plans, updatePlan, itineraryPreview, setItineraryPreview, getIcon, showToast, meta }) => {
    
    // ... (showDetailedItinerary function remains the same) ...

    return (
        <section className="plans">
            <button onClick={backToHome} className="btn" style={{marginBottom:'12px'}}>← Back to Home</button>
            {/* Using a static destination/budget for demo clarity */}
            <h3 id="plansTitle">Suggested Plans — Kashmir · 3 days · Budget ₹15,000</h3> 
            <p style={{color:'var(--muted)'}} id="plansMeta">Generated on: {new Date().toLocaleDateString()} · Theme: Adventure & Nature</p>

            {/* 🔥 KEY FIX: This container enforces the horizontal row */}
            <div className="plans-scroll">
                {plans.length === 0 ? (
                    <div style={{display:'flex', justifyContent:'center', alignItems:'center', height:'300px', minWidth:'100%'}}>
                        <div className="loader"></div>
                        <p style={{marginLeft: '15px', color:'var(--muted)'}}>Generating personalized plans...</p>
                    </div>
                ) : (
                    plans.map((plan, index) => (
                        // Wrap the PlanCard to control its width accurately
                        <div key={plan.id || index} className="plan-card-wrapper">
                            <PlanCard
                                plan={plan}
                                idx={index}
                                showDetailedItinerary={setItineraryPreview}
                                updatePlan={updatePlan}
                                showToast={showToast}
                            />
                        </div>
                    ))
                )}
            </div>
            
            {/* The rest of the page structure */}
            <div style={{height:'18px'}}></div>
            <div className="itinerary" id="itineraryPreview">
                {!itineraryPreview ? (
                    <>
                        <h4>Final Itinerary (Preview)</h4>
                        <div style={{fontSize:'14px', color:'var(--muted)'}}>Select a plan to see the full itinerary and booking options.</div>
                    </>
                ) : (
                    <ItineraryPreview plan={itineraryPreview} getIcon={getIcon} showToast={showToast} />
                )}
            </div>
        </section>
    );
};

export default PlansPage;