import React, { useState } from 'react';
import './App.css';

function App() {
  const [conversation, setConversation] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [itineraryData, setItineraryData] = useState(null);
  const [editingPlanId, setEditingPlanId] = useState(null);
  const [enhancementText, setEnhancementText] = useState('');
  const [enhancingPlanId, setEnhancingPlanId] = useState(null);

  const API_BASE_URL = 'http://localhost:5002/api';

  // Test backend connection
  const testConnection = async () => {
    console.log('🧪 Testing connection to backend...');
    
    try {
      // Test GET request
      console.log('🔵 Testing GET /api/health...');
      const healthResponse = await fetch(`${API_BASE_URL}/health`);
      if (!healthResponse.ok) throw new Error(`Health check failed: ${healthResponse.status}`);
      const healthData = await healthResponse.json();
      console.log('✅ GET /api/health:', healthData);

      // Test POST request
      console.log('🔵 Testing POST /api/generate-itinerary...');
      const testResponse = await fetch(`${API_BASE_URL}/generate-itinerary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination: 'Kashmir', duration: '3 days' }),
      });
      
      console.log('📨 POST Response status:', testResponse.status);
      
      if (!testResponse.ok) {
        const errorText = await testResponse.text();
        throw new Error(`POST failed: ${testResponse.status} - ${errorText}`);
      }
      
      const testData = await testResponse.json();
      console.log('✅ POST /api/generate-itinerary:', testData);
      
      alert('✅ Connection test PASSED! Backend is working correctly.');
      
    } catch (error) {
      console.error('❌ Connection test FAILED:', error);
      alert(`❌ Connection test FAILED: ${error.message}\n\nMake sure:\n• Backend is running on port 5002\n• No CORS issues\n• Check browser console for details`);
    }
  };

  // Send message to generate itinerary
  const sendMessage = async (message) => {
    if (!message.trim()) return;
    
    setLoading(true);
    try {
      console.log('🚀 Starting itinerary generation for:', message);
      
      const payload = { destination: message, duration: '3 days' };
      console.log('📦 Sending payload:', payload);
      
      const response = await fetch(`${API_BASE_URL}/generate-itinerary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      console.log('📨 Received response, status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Server error response:', errorText);
        throw new Error(`Server returned ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log('✅ Success! Received data:', data);
      
      if (data.success) {
        setItineraryData(data);
        setConversation(prev => [...prev, { 
          type: 'user', 
          content: `I want to visit ${message}` 
        }]);
        console.log('✅ Itinerary data set successfully');
      } else {
        throw new Error(data.error || 'Server returned unsuccessful response');
      }
      
    } catch (error) {
      console.error('💥 sendMessage error:', {
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      
      // Specific error handling
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        alert('🌐 Network Error: Cannot connect to backend server.\n\nPlease ensure:\n• Flask server is running on port 5002\n• No firewall blocking the connection\n• Check terminal for backend logs');
      } else if (error.message.includes('Failed to fetch')) {
        alert('🔌 Connection Failed: Backend server is not responding.\n\nCheck if:\n• Backend is running: python app.py\n• Port 5002 is available\n• No CORS issues');
      } else {
        alert(`❌ Failed to generate itinerary:\n${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  // Enhance a specific plan
  const enhancePlan = async (planId) => {
    if (!enhancementText.trim()) {
      alert('Please enter what you would like to change or add to this plan.');
      return;
    }

    setEnhancingPlanId(planId);
    try {
      const planToEnhance = itineraryData.plans.find(p => p.id === planId);
      console.log('🔄 Enhancing plan:', planId);
      
      const response = await fetch(`${API_BASE_URL}/enhance-plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          plan: planToEnhance,
          enhancement_request: enhancementText,
          destination: itineraryData.destination
        }),
      });
      
      if (!response.ok) throw new Error(`Enhancement failed: ${response.status}`);
      
      const data = await response.json();
      
      if (data.success) {
        // Update the specific plan with enhanced version
        const updatedPlans = itineraryData.plans.map(plan => 
          plan.id === planId ? data.enhanced_plan : plan
        );
        
        setItineraryData(prev => ({ ...prev, plans: updatedPlans }));
        setEditingPlanId(null);
        setEnhancementText('');
        console.log('✅ Plan enhanced successfully');
      } else {
        throw new Error(data.error || 'Enhancement failed');
      }
      
    } catch (error) {
      console.error('Error enhancing plan:', error);
      alert(`Failed to enhance plan: ${error.message}`);
    } finally {
      setEnhancingPlanId(null);
    }
  };

  // Event handlers
  const handleSubmit = (e) => {
    e.preventDefault();
    if (userInput.trim() && !loading) {
      sendMessage(userInput);
      setUserInput('');
    }
  };

  const handleFollowUp = (question) => {
    setUserInput(question);
  };

  const handleChoosePlan = (planId) => {
    const chosenPlan = itineraryData.plans.find(p => p.id === planId);
    alert(`🎉 You have chosen: ${chosenPlan.title}\n\nThis plan is now selected. Ready to proceed with booking!`);
  };

  const handleEditPlan = (planId) => {
    setEditingPlanId(planId);
    setEnhancementText('');
  };

  const cancelEdit = () => {
    setEditingPlanId(null);
    setEnhancementText('');
  };

  // Render individual plan card
  const renderPlanCard = (plan) => {
    const isEditing = editingPlanId === plan.id;
    const isEnhancing = enhancingPlanId === plan.id;

    return (
      <div key={plan.id} className={`plan-card ${isEditing ? 'editing' : ''}`}>
        <div className="plan-header">
          <h3>{plan.title}</h3>
          <span className="theme-badge">{plan.theme}</span>
        </div>
        
        <div className="plan-duration">Duration: {plan.duration}</div>
        
        <div className="itinerary-details">
          {plan.itinerary.map((day, index) => (
            <div key={index} className="day-plan">
              <h4>Day {day.day}</h4>
              <ul>
                {day.activities.map((activity, idx) => (
                  <li key={idx}>{activity}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {isEditing ? (
          <div className="enhancement-section">
            <textarea
              value={enhancementText}
              onChange={(e) => setEnhancementText(e.target.value)}
              placeholder="What specific changes would you like? (e.g., add more adventure activities, include specific locations, change duration...)"
              rows="3"
              disabled={isEnhancing}
            />
            <div className="enhancement-actions">
              <button 
                onClick={() => enhancePlan(plan.id)}
                disabled={isEnhancing || !enhancementText.trim()}
                className="enhance-btn"
              >
                {isEnhancing ? '🔄 Enhancing...' : '✨ Enhance Plan'}
              </button>
              <button onClick={cancelEdit} className="cancel-btn" disabled={isEnhancing}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="plan-actions">
            <button 
              onClick={() => handleEditPlan(plan.id)}
              className="edit-btn"
              disabled={loading}
            >
              ✏️ Customize Plan
            </button>
            <button 
              onClick={() => handleChoosePlan(plan.id)}
              className="choose-btn"
              disabled={loading}
            >
              ✅ Select Plan
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🌍 AI Trip Itinerary Planner</h1>
        <p>Your personal travel assistant - Get 3 customized plans instantly!</p>
      </header>

      <div className="main-container">
        {/* Left Side - Chat Interface */}
        <div className="chat-section">
          <div className="conversation">
            {conversation.length === 0 && (
              <div className="welcome-message">
                <div className="assistant-intro">
                  <p>👋 Hi! I'm your AI travel planner assistant.</p>
                  <p>I can help you create perfect itinerary plans for your trips.</p>
                  
                  {/* Connection Test Button */}
                  <button 
                    onClick={testConnection}
                    className="test-connection-btn"
                  >
                    🧪 Test Backend Connection
                  </button>
                </div>
                
                <div className="example-queries">
                  <p>Try asking about destinations like:</p>
                  <button 
                    onClick={() => sendMessage('Kashmir')}
                    className="example-btn"
                    disabled={loading}
                  >
                    "Plan a trip to Kashmir"
                  </button>
                  <button 
                    onClick={() => sendMessage('Kerala')}
                    className="example-btn"
                    disabled={loading}
                  >
                    "Visit Kerala for 5 days"
                  </button>
                  <button 
                    onClick={() => sendMessage('Goa')}
                    className="example-btn"
                    disabled={loading}
                  >
                    "Beach vacation in Goa"
                  </button>
                </div>
              </div>
            )}
            
            {/* Conversation History */}
            {conversation.map((msg, index) => (
              <div key={index} className={`message ${msg.type}`}>
                <div className="message-content">
                  {msg.content}
                </div>
              </div>
            ))}
            
            {/* Loading Indicator */}
            {loading && (
              <div className="message bot">
                <div className="loading">
                  <div className="loading-spinner"></div>
                  Generating your personalized itinerary plans...
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="input-form">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Where would you like to go? (e.g., Kashmir, Kerala, Goa...)"
              disabled={loading}
            />
            <button type="submit" disabled={loading || !userInput.trim()}>
              {loading ? '🔄 Planning...' : '🚀 Generate Plans'}
            </button>
          </form>
        </div>

        {/* Right Side - Itinerary Plans */}
        <div className="plans-section">
        {itineraryData ? (
  <div className="plans-container">
    <div className="plans-header">
      <h2>✨ Your {itineraryData.destination} Itinerary Plans</h2>
      <p>Scroll horizontally to view all plans →</p>
    </div>
    
    {/* Horizontal Scroll Container */}
    <div className="plans-horizontal-scroll">
      {itineraryData.plans.map(renderPlanCard)}
    </div>

    {/* Optional Navigation Arrows */}
    <div className="scroll-nav">
      <button 
        className="scroll-nav-btn"
        onClick={() => document.querySelector('.plans-horizontal-scroll').scrollBy({ left: -400, behavior: 'smooth' })}
      >
        ←
      </button>
      <button 
        className="scroll-nav-btn"
        onClick={() => document.querySelector('.plans-horizontal-scroll').scrollBy({ left: 400, behavior: 'smooth' })}
      >
        →
      </button>
    </div>

    {/* Follow-up Questions */}
    {itineraryData.follow_up_questions && (
      <div className="follow-up-section">
        <h4>Need more information?</h4>
        <div className="follow-up-questions">
          {itineraryData.follow_up_questions.map((question, index) => (
            <button
              key={index}
              className="follow-up-btn"
              onClick={() => handleFollowUp(question)}
              disabled={loading}
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    )}
  </div>
) : (
  /* Empty State */
  <div className="empty-plans">
    <div className="empty-state">
      <h3>Your Travel Plans Will Appear Here</h3>
      <p>Enter your dream destination to get 3 customized itinerary plans</p>
      <div className="features-list">
        <div className="feature">✅ Three unique travel plans</div>
        <div className="feature">✅ Fully customizable options</div>
        <div className="feature">✅ AI-powered instant generation</div>
        <div className="feature">✅ Personalized follow-up support</div>
      </div>
    </div>
  </div>

          )}
        </div>
      </div>
    </div>
  );
}

export default App;