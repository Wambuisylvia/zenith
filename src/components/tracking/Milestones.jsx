import React from 'react';

const Milestones = () => {
  const progress = 75;

  return (
    <div className="learning-card tracking-card">
      <div className="card-badge">Rank Progression</div>
      <h3 className="card-title">Silver Rank</h3>

      <div className="progress-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <p className="progress-text">{progress}% complete • $7,500 / $10,000</p>
      </div>

      <p className="card-description">
        You are 75% of the way to Silver Rank. Reach $10,000 in total assets to unlock.
      </p>
      
      <button className="card-btn">View Full Roadmap</button>
    </div>
  );
};

export default Milestones;