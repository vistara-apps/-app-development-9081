import React, { useState } from 'react';
import { ActivitySelector } from './ActivitySelector';
import { WeatherCard } from './WeatherCard';
import { Clock, ThermometerSun, Wind, Droplets, Sun } from 'lucide-react';

export function ActivityPlanner({ weatherData, userPreferences, onUpgradeClick }) {
  const [selectedActivity, setSelectedActivity] = useState('cycling');

  const activities = [
    { id: 'cycling', name: 'Cycling', icon: '🚴' },
    { id: 'running', name: 'Running', icon: '🏃' },
    { id: 'gardening', name: 'Gardening', icon: '🌱' },
    { id: 'hiking', name: 'Hiking', icon: '🥾' },
    { id: 'picnic', name: 'Picnic', icon: '🧺' },
    { id: 'photography', name: 'Photography', icon: '📸' },
  ];

  const getActivityRecommendation = (activity) => {
    if (!weatherData) return { score: 0, advice: 'No weather data available' };

    const temp = weatherData.main?.temp || 20;
    const wind = weatherData.wind?.speed || 0;
    const humidity = weatherData.main?.humidity || 50;

    switch (activity) {
      case 'cycling':
        const windScore = wind < 5 ? 100 : wind < 10 ? 80 : 60;
        const tempScore = temp > 15 && temp < 25 ? 100 : temp > 10 && temp < 30 ? 80 : 60;
        return {
          score: Math.round((windScore + tempScore) / 2),
          advice: wind > 10 ? 'Strong winds - consider sheltered routes' : 'Great conditions for cycling!',
          bestTime: '2:00 PM - 4:00 PM'
        };
      
      case 'running':
        const runTempScore = temp > 10 && temp < 20 ? 100 : temp > 5 && temp < 25 ? 80 : 60;
        const humidityScore = humidity < 60 ? 100 : humidity < 80 ? 80 : 60;
        return {
          score: Math.round((runTempScore + humidityScore) / 2),
          advice: temp > 25 ? 'Hot conditions - stay hydrated' : 'Perfect running weather!',
          bestTime: '6:00 AM - 8:00 AM'
        };
      
      default:
        return {
          score: 75,
          advice: 'Good conditions for outdoor activities',
          bestTime: '12:00 PM - 3:00 PM'
        };
    }
  };

  const currentActivity = activities.find(a => a.id === selectedActivity);
  const recommendation = getActivityRecommendation(selectedActivity);

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">Activity Planner</h2>
        <p className="text-white/70">Find the perfect time for your outdoor activities</p>
      </div>

      {/* Activity Selector */}
      <ActivitySelector
        activities={activities}
        selectedActivity={selectedActivity}
        onActivityChange={setSelectedActivity}
      />

      {/* Current Activity Recommendation */}
      <WeatherCard variant="current">
        <div className="text-center">
          <div className="text-4xl mb-3">{currentActivity?.icon}</div>
          <h3 className="text-xl font-semibold text-white mb-2">{currentActivity?.name}</h3>
          
          <div className="flex items-center justify-center mb-4">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${
              recommendation.score >= 80 ? 'bg-green-500 text-white' :
              recommendation.score >= 60 ? 'bg-yellow-500 text-white' :
              'bg-red-500 text-white'
            }`}>
              {recommendation.score}
            </div>
          </div>
          
          <p className="text-white/80 mb-3">{recommendation.advice}</p>
          
          <div className="flex items-center justify-center space-x-2 text-accent">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">Best time: {recommendation.bestTime}</span>
          </div>
        </div>
      </WeatherCard>

      {/* Detailed Conditions */}
      <WeatherCard>
        <h4 className="text-white font-semibold mb-4">Current Conditions for {currentActivity?.name}</h4>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <ThermometerSun className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
            <p className="text-white/60 text-sm">Temperature</p>
            <p className="text-white font-semibold">{Math.round(weatherData?.main?.temp || 0)}°C</p>
          </div>
          
          <div className="text-center">
            <Wind className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <p className="text-white/60 text-sm">Wind Speed</p>
            <p className="text-white font-semibold">{Math.round((weatherData?.wind?.speed || 0) * 3.6)} km/h</p>
          </div>
          
          <div className="text-center">
            <Droplets className="w-8 h-8 text-blue-300 mx-auto mb-2" />
            <p className="text-white/60 text-sm">Humidity</p>
            <p className="text-white font-semibold">{weatherData?.main?.humidity || 0}%</p>
          </div>
          
          <div className="text-center">
            <Sun className="w-8 h-8 text-orange-400 mx-auto mb-2" />
            <p className="text-white/60 text-sm">UV Index</p>
            <p className="text-white font-semibold">5 (Moderate)</p>
          </div>
        </div>
      </WeatherCard>

      {/* Premium Feature Upsell */}
      {userPreferences.subscriptionTier === 'free' && (
        <WeatherCard>
          <div className="text-center py-4">
            <h4 className="text-white font-semibold mb-2">Unlock Advanced Planning</h4>
            <p className="text-white/60 mb-4">Get hourly forecasts and activity-specific alerts</p>
            <button
              onClick={onUpgradeClick}
              className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
            >
              Upgrade to Active Plan
            </button>
          </div>
        </WeatherCard>
      )}

      {/* Weekly Activity Forecast */}
      {userPreferences.subscriptionTier !== 'free' && (
        <WeatherCard>
          <h4 className="text-white font-semibold mb-4">7-Day {currentActivity?.name} Forecast</h4>
          <div className="space-y-3">
            {['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => (
              <div key={day} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-white/80">{day}</span>
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    (85 - index * 5) >= 80 ? 'bg-green-500 text-white' :
                    (85 - index * 5) >= 60 ? 'bg-yellow-500 text-white' :
                    'bg-red-500 text-white'
                  }`}>
                    {85 - index * 5}
                  </div>
                  <span className="text-white/60 text-sm">2:00 PM</span>
                </div>
              </div>
            ))}
          </div>
        </WeatherCard>
      )}
    </div>
  );
}