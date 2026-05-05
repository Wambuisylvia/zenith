import React from 'react';

const Alerts = ({ reminders = [], toggleReminder }) => {
  return (
    <div className="learning-card full-width-card">
      <div className="card-badge">System Alerts</div>
      
      <div className="reminder-container">
        {reminders.length === 0 ? (
          <p className="no-reminders">No reminders set yet.</p>
        ) : (
          reminders.map(r => (
            <div 
              key={r.id} 
              className={`reminder-item ${r.completed ? 'done' : ''}`} 
              onClick={() => toggleReminder(r.id)}
              role="button"
              tabIndex={0}
            >
              <div className="checkbox-zu"></div>
              <div className="reminder-text">
                <p>{r.text}</p>
                <span>Due: {r.date}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <button className="card-btn">+ New Reminder</button>
    </div>
  );
};

export default Alerts;