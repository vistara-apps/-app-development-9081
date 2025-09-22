import { useState } from 'react';
import { Bike, Running, TreePine, Waves, Mountain, Camera, Check } from 'lucide-react';
import { useUserStore } from '../store/userStore';

const activities = [
  { id: 'cycling', name: 'Cycling', icon: Bike, weatherFactors: ['wind', 'precipitation', 'temperature'] },
  { id: 'running', name: 'Running', icon: Running, weatherFactors: ['temperature', 'humidity', 'air_quality'] },
  { id: 'hiking', name: 'Hiking', icon: Mountain, weatherFactors: ['precipitation', 'visibility', 'temperature'] },
  { id: 'gardening', name: 'Gardening', icon: TreePine, weatherFactors: ['precipitation', 'uv_index', 'temperature'] },
  { id: 'swimming', name: 'Swimming', icon: Waves, weatherFactors: ['temperature', 'uv_index', 'wind'] },
  { id: 'photography', name: 'Photography', icon: Camera, weatherFactors: ['visibility', 'light_conditions', 'precipitation'] },
];

export default function ActivitySelector({ variant = 'multi-select', onSelectionChange }) {
  const { followedActivities, updateFollowedActivities } = useUserStore();
  const [selectedActivities, setSelectedActivities] = useState(followedActivities);

  const handleActivityToggle = (activityId) => {
    let newSelection;
    
    if (variant === 'multi-select') {
      newSelection = selectedActivities.includes(activityId)
        ? selectedActivities.filter(id => id !== activityId)
        : [...selectedActivities, activityId];
    } else {
      newSelection = [activityId];
    }
    
    setSelectedActivities(newSelection);
    updateFollowedActivities(newSelection);
    
    if (onSelectionChange) {
      onSelectionChange(newSelection);
    }
  };

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <h3 className="text-lg font-semibold text-text mb-4">Select Your Activities</h3>
      <p className="text-sm text-text/60 mb-6">
        Choose activities to get personalized weather recommendations
      </p>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {activities.map((activity) => {
          const IconComponent = activity.icon;
          const isSelected = selectedActivities.includes(activity.id);
          
          return (
            <button
              key={activity.id}
              onClick={() => handleActivityToggle(activity.id)}
              className={`relative p-4 rounded-lg border-2 transition-all duration-200 ${
                isSelected
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-primary/30 bg-surface hover:border-primary/50 text-text/80 hover:text-text'
              }`}
            >
              <div className="flex flex-col items-center space-y-2">
                <IconComponent className="w-6 h-6" />
                <span className="text-sm font-medium">{activity.name}</span>
              </div>
              
              {isSelected && (
                <div className="absolute top-2 right-2 w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-black" />
                </div>
              )}
            </button>
          );
        })}
      </div>
      
      {selectedActivities.length > 0 && (
        <div className="mt-6 p-4 bg-primary/10 rounded-lg">
          <h4 className="text-sm font-medium text-text mb-2">Selected Activities</h4>
          <div className="flex flex-wrap gap-2">
            {selectedActivities.map((activityId) => {
              const activity = activities.find(a => a.id === activityId);
              return (
                <span
                  key={activityId}
                  className="px-2 py-1 bg-accent text-black text-xs rounded-full"
                >
                  {activity?.name}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}