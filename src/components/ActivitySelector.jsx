import React from 'react';

export function ActivitySelector({ activities, selectedActivity, onActivityChange }) {
  return (
    <div className="glass-effect rounded-2xl p-4 lg:p-6">
      <h3 className="text-white font-semibold mb-4">Select Activity</h3>
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
        {activities.map((activity) => (
          <button
            key={activity.id}
            onClick={() => onActivityChange(activity.id)}
            className={`activity-icon flex flex-col items-center p-3 rounded-lg transition-all ${
              selectedActivity === activity.id
                ? 'bg-accent text-white'
                : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
            }`}
          >
            <span className="text-2xl mb-1">{activity.icon}</span>
            <span className="text-xs font-medium text-center">{activity.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}