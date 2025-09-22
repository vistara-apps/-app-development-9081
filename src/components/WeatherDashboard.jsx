import React from 'react';
import { WeatherCard } from './WeatherCard';
import { LocationSelector } from './LocationSelector';
import { MapPin, Thermometer, Droplets, Wind, Sun } from 'lucide-react';

export function WeatherDashboard({ weatherData, loading, error, userPreferences, onUpgradeClick }) {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-effect rounded-2xl p-6 text-center">
        <p className="text-white/80 mb-4">Unable to load weather data</p>
        <p className="text-white/60 text-sm">{error}</p>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="glass-effect rounded-2xl p-6 text-center">
        <p className="text-white/80">No weather data available</p>
      </div>
    );
  }

  const currentTemp = Math.round(weatherData.main?.temp || 0);
  const feelsLike = Math.round(weatherData.main?.feels_like || 0);
  const humidity = weatherData.main?.humidity || 0;
  const windSpeed = Math.round(weatherData.wind?.speed * 3.6 || 0); // Convert m/s to km/h

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Location Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MapPin className="w-5 h-5 text-white/80" />
          <span className="text-white text-lg font-medium">
            {userPreferences.primaryLocation?.name || 'Current Location'}
          </span>
        </div>
        <LocationSelector />
      </div>

      {/* Main Weather Card */}
      <WeatherCard variant="current" className="mb-6">
        <div className="text-center py-8">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Sun className="w-16 h-16 text-yellow-300" />
            <div className="text-right">
              <div className="text-6xl lg:text-7xl font-thin text-white">
                {currentTemp}°
              </div>
              <div className="text-white/60 text-lg">
                Feels like {feelsLike}°
              </div>
            </div>
          </div>
          
          <p className="text-white/80 text-xl mb-2 capitalize">
            {weatherData.weather?.[0]?.description || 'Clear sky'}
          </p>
          
          <div className="flex justify-center space-x-6 mt-6">
            <div className="flex items-center space-x-2 text-white/70">
              <Droplets className="w-4 h-4" />
              <span className="text-sm">{humidity}%</span>
            </div>
            <div className="flex items-center space-x-2 text-white/70">
              <Wind className="w-4 h-4" />
              <span className="text-sm">{windSpeed} km/h</span>
            </div>
            <div className="flex items-center space-x-2 text-white/70">
              <Thermometer className="w-4 h-4" />
              <span className="text-sm">{Math.round(weatherData.main?.pressure || 0)} hPa</span>
            </div>
          </div>
        </div>
      </WeatherCard>

      {/* Hyper-Local Alerts */}
      <div className="glass-effect rounded-2xl p-4 lg:p-6">
        <h3 className="text-white font-semibold mb-3 flex items-center">
          <span className="w-3 h-3 bg-accent rounded-full mr-2"></span>
          Hyper-Local Alerts
        </h3>
        
        {userPreferences.subscriptionTier === 'free' ? (
          <div className="text-center py-4">
            <p className="text-white/60 mb-3">Unlock neighborhood-level weather alerts</p>
            <button
              onClick={onUpgradeClick}
              className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
            >
              Upgrade to Active
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <span className="text-white/80">Rain expected in 45 minutes</span>
              <span className="text-accent text-sm font-medium">High confidence</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <span className="text-white/80">Temperature drop of 5°C at 6 PM</span>
              <span className="text-yellow-400 text-sm font-medium">Medium confidence</span>
            </div>
          </div>
        )}
      </div>

      {/* 5-Day Forecast */}
      <div className="glass-effect rounded-2xl p-4 lg:p-6">
        <h3 className="text-white font-semibold mb-4">5-Day Forecast</h3>
        <div className="grid grid-cols-5 gap-2 lg:gap-4">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, index) => (
            <div key={day} className="text-center">
              <p className="text-white/60 text-sm mb-2">{day}</p>
              <Sun className="w-6 h-6 text-yellow-300 mx-auto mb-2" />
              <p className="text-white text-sm font-medium">
                {currentTemp - index}°
              </p>
              <p className="text-white/50 text-xs">
                {currentTemp - index - 8}°
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}