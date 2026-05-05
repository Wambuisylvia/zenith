import React, { useState, useEffect } from 'react';
import './App.css';
import LearningCard from './components/learning/LearningCard';
import TrackingPulse from './components/tracking/TrackingPulse';
import SavingCard from './components/savings/SavingCard'; 
import ZeniBot from './components/chat/ZeniBot';

function App() {
  const [splash, setSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(true); 
  const [activeTab, setActiveTab] = useState('dashboard');
  const [devTab, setDevTab] = useState('podcasts');
  const [history, setHistory] = useState([]);
  const [goals, setGoals] = useState([
    { id: 1, title: "Emergency Fund", current: 1200, target: 5000, category: 'safety', color: '#f59e0b', mode: 'locked' },
    { id: 2, title: "Crypto Portfolio", current: 450, target: 2000, category: 'invest', color: '#8b5cf6', mode: 'normal' }
  ]);

  useEffect(() => {
    const timer = setTimeout(() => setSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const totalSavedValue = goals.reduce((a, b) => a + b.current, 0);

  const activeStyle = {
    background: 'rgba(28, 176, 246, 0.15)', color: '#1cb0f6', borderLeft: '4px solid #1cb0f6', paddingLeft: '20px', fontWeight: 'bold'
  };
  const navBtnStyle = { background: 'none', border: 'none', color: '#94a3b8', textAlign: 'left', padding: '12px 15px', cursor: 'pointer', fontSize: '0.9rem' };

  if (splash) return <div className="splash">Loading Zenith...</div>;

  return (
    <div className="app-container" style={{ display: 'flex', height: '100vh', background: '#0a1014' }}>
      
      {/* --- SIDEBAR --- */}
      <aside style={{ width: '260px', padding: '30px 20px', background: '#131f24', display: 'flex', flexDirection: 'column', borderRight: '1px solid #1c2b33' }}>
        <div style={{ fontSize: '1.8rem', fontWeight: '900', letterSpacing: '4px', color: 'white', marginBottom: '40px' }}>ZENITH</div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          <button style={activeTab === 'dashboard' ? activeStyle : navBtnStyle} onClick={() => setActiveTab('dashboard')}>🏠 Dashboard</button>
          <button style={activeTab === 'savings' ? activeStyle : navBtnStyle} onClick={() => setActiveTab('savings')}>💰 Savings</button>
          <button style={activeTab === 'goals' ? activeStyle : navBtnStyle} onClick={() => setActiveTab('goals')}>🎯 Goals</button>
          
          {/* THE SIDEBAR LINK AS REQUESTED */}
          <button 
            style={activeTab === 'personal' ? activeStyle : navBtnStyle} 
            onClick={() => setActiveTab('personal')}
          >
            💬 Zeni AI Coach
          </button>
        </nav>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        {activeTab === 'personal' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '30px', height: '85vh' }}>
            
            {/* Left: Content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h1 style={{ color: 'white', margin: 0 }}>Personal Development</h1>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className={devTab === 'podcasts' ? 'mini-link active' : 'mini-link'} onClick={() => setDevTab('podcasts')}>Podcasts</button>
              </div>
              <div style={{ flex: 1, background: '#131f24', borderRadius: '24px', padding: '30px' }}>
                <LearningCard title="Mindset Masterclass" type="PODCAST" />
              </div>
            </div>

            {/* Right: Zeni Chat UI */}
            <div style={{ background: '#131f24', borderRadius: '24px', border: '1px solid #1c2b33', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ padding: '20px', borderBottom: '1px solid #1c2b33', background: '#1c2b33' }}>
                <h3 style={{ margin: 0, fontSize: '0.9rem', color: '#1cb0f6', letterSpacing: '1px' }}>ZENI COACH</h3>
              </div>
              <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                <ZeniBot totalSaved={totalSavedValue} goals={goals} />
              </div>
            </div>

          </div>
        )}

        {/* Render other tabs here... */}
        {activeTab === 'dashboard' && <h1 style={{color: 'white'}}>Dashboard View</h1>}
      </main>
    </div>
  );
}

export default App;