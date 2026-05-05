import React from 'react';

const Momentum = ({ history = [] }) => {
  const streakDays = 12;

  return (
    <>
      <div className="learning-card tracking-card">
        <div className="card-badge">Streak Heatmap</div>
        <div className="calendar-grid-visual">
          {[...Array(28)].map((_, i) => (
            <div 
              key={i} 
              className={`cal-day ${i < streakDays ? 'active' : ''}`}
              title={`Day ${i + 1}`}
            />
          ))}
        </div>
        <h3 className="card-title">Consistency: {streakDays} Days</h3>
        <p className="card-description">
          Your daily check-in streak is active. Keep it up!
        </p>
      </div>

      <div className="learning-card tracking-card pulse-glow">
        <div className="card-badge">Active Focus</div>
        <div className="focus-indicator">
          <div className="pulse-circle"></div>
        </div>
        <h3 className="card-title">Main Objective</h3>
        <p className="card-description">
          Priority: Maximize Savings Rate for Q2.
        </p>
      </div>
    </>
  );
};

export default Momentum;