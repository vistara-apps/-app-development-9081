import React, { useState } from 'react';
import { WeatherCard } from './WeatherCard';
import { AlertTriangle, Shield, Heart, Eye, Lungs, Sun } from 'lucide-react';

export function HealthAdvisor({ weatherData, userPreferences, onUpgradeClick }) {
  const [selectedCondition, setSelectedCondition] = useState('allergies');

  const healthConditions = [
    { id: 'allergies', name: 'Allergies', icon: Eye },
    { id: 'asthma', name: 'Asthma', icon: Lungs },
    { id: 'skin', name: 'Skin Sensitivity', icon: Sun },
    { id: 'heart', name: 'Heart Condition', icon: Heart },
  ];

  const getHealthAdvice = (condition) => {
    if (!weatherData) return { level: 'unknown', advice: 'No weather data available' };

    const temp = weatherData.main?.temp || 20;
    const humidity = weatherData.main?.humidity || 50;
    const wind = weatherData.wind?.speed || 0;

    switch (condition) {
      case 'allergies':
        const pollenRisk = wind < 3 && humidity > 60 ? 'high' : wind > 8 ? 'low' : 'moderate';
        return {
          level: pollenRisk,
          advice: pollenRisk === 'high' 
            ? 'High pollen day - consider antihistamines before going out'
            : 'Moderate pollen levels - keep windows closed during peak hours',
          tips: [
            'Check local pollen forecast',
            'Shower after outdoor activities', 
            'Keep windows closed 5AM-10AM'
          ]
        };
      
      case 'asthma':
        const airQuality = humidity > 80 ? 'poor' : temp < 5 || temp > 30 ? 'moderate' : 'good';
        return {
          level: airQuality === 'poor' ? 'high' : airQuality === 'moderate' ? 'moderate' : 'low',
          advice: airQuality === 'poor'
            ? 'High humidity may trigger symptoms - carry rescue inhaler'
            : 'Good conditions for outdoor activities',
          tips: [
            'Warm up slowly in cold weather',
            'Stay hydrated',
            'Monitor air quality index'
          ]
        };
      
      case 'skin':
        const uvRisk = temp > 20 ? 'high' : 'moderate';
        return {
          level: uvRisk,
          advice: uvRisk === 'high'
            ? 'Strong UV exposure expected - use SPF 30+ sunscreen'
            : 'Moderate UV levels - SPF 15+ recommended',
          tips: [
            'Apply sunscreen 30 minutes before going out',
            'Reapply every 2 hours',
            'Seek shade during peak hours (10AM-4PM)'
          ]
        };
      
      default:
        return {
          level: 'low',
          advice: 'Good conditions for outdoor activities',
          tips: ['Stay hydrated', 'Listen to your body', 'Take breaks as needed']
        };
    }
  };

  const currentCondition = healthConditions.find(c => c.id === selectedCondition);
  const advice = getHealthAdvice(selectedCondition);
  const Icon = currentCondition?.icon || Heart;

  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return 'text-red-400 bg-red-500/20';
      case 'moderate': return 'text-yellow-400 bg-yellow-500/20';
      case 'low': return 'text-green-400 bg-green-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">Health & Wellness</h2>
        <p className="text-white/70">Personalized health advice based on weather conditions</p>
      </div>

      {/* Health Condition Selector */}
      <WeatherCard>
        <h3 className="text-white font-semibold mb-4">Health Conditions</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {healthConditions.map((condition) => {
            const ConditionIcon = condition.icon;
            return (
              <button
                key={condition.id}
                onClick={() => setSelectedCondition(condition.id)}
                className={`flex flex-col items-center p-3 rounded-lg transition-all ${
                  selectedCondition === condition.id
                    ? 'bg-accent text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
                }`}
              >
                <ConditionIcon className="w-6 h-6 mb-2" />
                <span className="text-sm font-medium text-center">{condition.name}</span>
              </button>
            );
          })}
        </div>
      </WeatherCard>

      {/* Current Risk Assessment */}
      <WeatherCard variant="current">
        <div className="text-center mb-6">
          <Icon className="w-16 h-16 mx-auto mb-4 text-white/80" />
          <h3 className="text-xl font-semibold text-white mb-2">{currentCondition?.name}</h3>
          
          <div className={`inline-flex items-center px-4 py-2 rounded-lg ${getRiskColor(advice.level)}`}>
            {advice.level === 'high' && <AlertTriangle className="w-4 h-4 mr-2" />}
            {advice.level === 'low' && <Shield className="w-4 h-4 mr-2" />}
            <span className="font-medium capitalize">{advice.level} Risk</span>
          </div>
        </div>
        
        <p className="text-white/80 text-center mb-4">{advice.advice}</p>
      </WeatherCard>

      {/* Health Tips */}
      <WeatherCard>
        <h4 className="text-white font-semibold mb-4">Today's Health Tips</h4>
        <div className="space-y-3">
          {advice.tips.map((tip, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-white/5 rounded-lg">
              <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-accent text-sm font-bold">{index + 1}</span>
              </div>
              <span className="text-white/80">{tip}</span>
            </div>
          ))}
        </div>
      </WeatherCard>

      {/* Environmental Data */}
      <WeatherCard>
        <h4 className="text-white font-semibold mb-4">Environmental Conditions</h4>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="text-center p-3 bg-white/5 rounded-lg">
            <p className="text-white/60 text-sm mb-1">Air Quality</p>
            <p className="text-white font-semibold">Good</p>
            <p className="text-green-400 text-xs">AQI: 45</p>
          </div>
          
          <div className="text-center p-3 bg-white/5 rounded-lg">
            <p className="text-white/60 text-sm mb-1">UV Index</p>
            <p className="text-white font-semibold">5</p>
            <p className="text-yellow-400 text-xs">Moderate</p>
          </div>
          
          <div className="text-center p-3 bg-white/5 rounded-lg">
            <p className="text-white/60 text-sm mb-1">Pollen</p>
            <p className="text-white font-semibold">Medium</p>
            <p className="text-yellow-400 text-xs">Tree: High</p>
          </div>
        </div>
      </WeatherCard>

      {/* Premium Feature Upsell */}
      {userPreferences.subscriptionTier !== 'wellness' && (
        <WeatherCard>
          <div className="text-center py-4">
            <h4 className="text-white font-semibold mb-2">
              {userPreferences.subscriptionTier === 'free' 
                ? 'Unlock Advanced Health Insights' 
                : 'Upgrade to Wellness Plan'}
            </h4>
            <p className="text-white/60 mb-4">
              Get personalized health alerts and detailed environmental tracking
            </p>
            <button
              onClick={onUpgradeClick}
              className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
            >
              {userPreferences.subscriptionTier === 'free' ? 'Upgrade Now' : 'Upgrade to Wellness'}
            </button>
          </div>
        </WeatherCard>
      )}

      {/* Weekly Health Forecast */}
      {userPreferences.subscriptionTier === 'wellness' && (
        <WeatherCard>
          <h4 className="text-white font-semibold mb-4">Weekly {currentCondition?.name} Forecast</h4>
          <div className="space-y-3">
            {['Today', 'Tomorrow', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day, index) => {
              const riskLevels = ['low', 'low', 'moderate', 'high', 'moderate', 'low', 'low'];
              const currentRisk = riskLevels[index];
              
              return (
                <div key={day} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <span className="text-white/80">{day}</span>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(currentRisk)}`}>
                    {currentRisk} risk
                  </div>
                </div>
              );
            })}
          </div>
        </WeatherCard>
      )}
    </div>
  );
}