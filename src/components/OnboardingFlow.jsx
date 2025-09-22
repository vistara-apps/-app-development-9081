import React, { useState } from 'react';
import { MapPin, Activity, Heart, Check } from 'lucide-react';

export function OnboardingFlow({ onComplete }) {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState({
    primaryLocation: null,
    activities: [],
    healthConditions: [],
    subscriptionTier: 'free'
  });

  const activities = [
    { id: 'cycling', name: 'Cycling', icon: '🚴' },
    { id: 'running', name: 'Running', icon: '🏃' },
    { id: 'gardening', name: 'Gardening', icon: '🌱' },
    { id: 'hiking', name: 'Hiking', icon: '🥾' },
    { id: 'picnic', name: 'Picnic', icon: '🧺' },
    { id: 'photography', name: 'Photography', icon: '📸' },
  ];

  const healthConditions = [
    { id: 'allergies', name: 'Allergies' },
    { id: 'asthma', name: 'Asthma' },
    { id: 'skin_sensitivity', name: 'Skin Sensitivity' },
    { id: 'heart_condition', name: 'Heart Condition' },
  ];

  const handleLocationRequest = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setPreferences(prev => ({
            ...prev,
            primaryLocation: {
              name: 'Current Location',
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            }
          }));
          setStep(2);
        },
        (error) => {
          console.error('Location error:', error);
          // Fallback to manual entry or default location
          setPreferences(prev => ({
            ...prev,
            primaryLocation: {
              name: 'New York, NY',
              latitude: 40.7128,
              longitude: -74.0060
            }
          }));
          setStep(2);
        }
      );
    } else {
      // Geolocation not supported, use default
      setPreferences(prev => ({
        ...prev,
        primaryLocation: {
          name: 'New York, NY',
          latitude: 40.7128,
          longitude: -74.0060
        }
      }));
      setStep(2);
    }
  };

  const toggleActivity = (activityId) => {
    setPreferences(prev => ({
      ...prev,
      activities: prev.activities.includes(activityId)
        ? prev.activities.filter(id => id !== activityId)
        : [...prev.activities, activityId]
    }));
  };

  const toggleHealthCondition = (conditionId) => {
    setPreferences(prev => ({
      ...prev,
      healthConditions: prev.healthConditions.includes(conditionId)
        ? prev.healthConditions.filter(id => id !== conditionId)
        : [...prev.healthConditions, conditionId]
    }));
  };

  const handleComplete = () => {
    onComplete(preferences);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center">
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Welcome to Atmosphere Pulse</h2>
            <p className="text-white/70 mb-8 max-w-md mx-auto">
              Get hyper-personalized weather insights for your life and activities. 
              Let's start by setting your location for accurate forecasts.
            </p>
            <button
              onClick={handleLocationRequest}
              className="w-full py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium"
            >
              Enable Location Services
            </button>
            <p className="text-white/50 text-sm mt-4">
              We use your location to provide hyper-local weather alerts
            </p>
          </div>
        );

      case 2:
        return (
          <div className="text-center">
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Activity className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Select Your Activities</h2>
            <p className="text-white/70 mb-8">
              Choose activities you enjoy so we can provide tailored weather advice.
            </p>
            
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
              {activities.map((activity) => (
                <button
                  key={activity.id}
                  onClick={() => toggleActivity(activity.id)}
                  className={`flex flex-col items-center p-4 rounded-lg transition-all ${
                    preferences.activities.includes(activity.id)
                      ? 'bg-accent text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}
                >
                  <span className="text-2xl mb-2">{activity.icon}</span>
                  <span className="text-sm font-medium">{activity.name}</span>
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setStep(3)}
              className="w-full py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium"
            >
              Continue
            </button>
          </div>
        );

      case 3:
        return (
          <div className="text-center">
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Health Profile (Optional)</h2>
            <p className="text-white/70 mb-8">
              Help us provide personalized health recommendations based on weather conditions.
            </p>
            
            <div className="space-y-3 mb-8">
              {healthConditions.map((condition) => (
                <button
                  key={condition.id}
                  onClick={() => toggleHealthCondition(condition.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-lg transition-all ${
                    preferences.healthConditions.includes(condition.id)
                      ? 'bg-accent text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}
                >
                  <span className="font-medium">{condition.name}</span>
                  {preferences.healthConditions.includes(condition.id) && (
                    <Check className="w-5 h-5" />
                  )}
                </button>
              ))}
            </div>
            
            <button
              onClick={handleComplete}
              className="w-full py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-medium"
            >
              Get Started
            </button>
            
            <button
              onClick={() => setStep(2)}
              className="w-full py-2 text-white/60 hover:text-white transition-colors mt-2"
            >
              Back
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen weather-gradient flex items-center justify-center p-4">
      <div className="glass-effect rounded-2xl p-8 w-full max-w-lg">
        {/* Progress Indicator */}
        <div className="flex justify-center space-x-2 mb-8">
          {[1, 2, 3].map((stepNum) => (
            <div
              key={stepNum}
              className={`w-3 h-3 rounded-full transition-colors ${
                stepNum <= step ? 'bg-accent' : 'bg-white/20'
              }`}
            />
          ))}
        </div>

        {renderStep()}
      </div>
    </div>
  );
}