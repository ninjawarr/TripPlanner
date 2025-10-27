// src/components/Header.jsx
import React from 'react';

const Header = () => (
    <header>
        <div className="nav">
            <h2>TripAI</h2>
            <button>Home</button>
            <button>Trips</button>
            <button>Bookings</button>
            <button>Account</button>
        </div>
        <div className="profile">
            <div style={{textAlign:'right'}}>
                <div style={{fontWeight:700}}>Rohith</div>
                <div style={{fontSize:'12px', color:'var(--muted)'}}>Chennai, IN</div>
            </div>
        </div>
    </header>
);

export default Header;