import React, { useState } from 'react';

import Momentum from './Momentum';
import Alerts from './Alerts';
import Milestones from './Milestones';

const TrackingPulse = ({ history = [] }) => {
  const [activeSubTab, setActiveSubTab] = useState('momentum');

  // Alerts state
  const [reminders, setReminders] = useState([
    { id: 1, text: "Review investment portfolio", date: "May 10", completed: false },
    { id: 2, text: "Contribute to emergency fund", date: "May 15", completed: true },
    { id: 3, text: "Rebalance index funds", date: "May 20", completed: false },
  ]);

  const toggleReminder = (id) => {
    setReminders(prev => 
      prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r)
    );
  };

  const navButtonStyle = (id) => ({
    padding: '8px 20px',
    background: activeSubTab === id ? '#3b82f6' : 'transparent',
    color: activeSubTab === id ? 'white' : '#94a3b8',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    minWidth: '100px'
  });

  return (
    <div className="tracking-pulse">
      {/* Mini Navigation */}
      <div className="mini-nav">
        <button 
          onClick={() => setActiveSubTab('momentum')} 
          style={navButtonStyle('momentum')}
        >
          Momentum
        </button>
        <button 
          onClick={() => setActiveSubTab('alerts')} 
          style={navButtonStyle('alerts')}
        >
          Alerts
        </button>
        <button 
          onClick={() => setActiveSubTab('milestones')} 
          style={navButtonStyle('milestones')}
        >
          Milestones
        </button>
      </div>

      {/* Content Area */}
      <div className="pulse-content-area">
        {activeSubTab === 'momentum' && <Momentum history={history} />}
        {activeSubTab === 'alerts' && (
          <Alerts reminders={reminders} toggleReminder={toggleReminder} />
        )}
        {activeSubTab === 'milestones' && <Milestones />}
      </div>
    </div>
  );
};

export default TrackingPulse;