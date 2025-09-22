import { useState, useEffect } from 'react';
import { Settings, Crown } from 'lucide-react';
import AppShell from './components/AppShell';
import WeatherCard from './components/WeatherCard';
import ActivitySelector from './components/ActivitySelector';
import HealthAdvisor from './components/HealthAdvisor';
import OutdoorActivityPlanner from './components/OutdoorActivityPlanner';
import HourlyForecast from './components/HourlyForecast';
import LocationManager from './components/LocationManager';
import SubscriptionPlans from './components/SubscriptionPlans';
import { useGeolocation } from './hooks/useGeolocation';
import { useWeatherData } from './hooks/useWeatherData';
import { useUserStore } from './store/userStore';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const { location } = useGeolocation();
  const { weatherData, forecastData, loading } = useWeatherData(location?.latitude, location?.longitude);
  const { subscriptionTier, followedActivities } = useUserStore();

  // Navigation handler
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'dashboard';
      setCurrentView(hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial load

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderMainContent = () => {
    switch (currentView) {
      case 'locations':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text mb-2">Location Management</h2>
              <p className="text-text/60">Manage your saved locations for hyper-local forecasts</p>
            </div>
            <LocationManager />
          </div>
        );

      case 'activities':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text mb-2">Activity Preferences</h2>
              <p className="text-text/60">Select activities to get personalized weather recommendations</p>
            </div>
            <ActivitySelector variant="multi-select" />
            {subscriptionTier !== 'Free' && (
              <OutdoorActivityPlanner weatherData={weatherData} />
            )}
          </div>
        );

      case 'health':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text mb-2">Health & Wellness</h2>
              <p className="text-text/60">Personalized health advice based on weather conditions</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <HealthAdvisor variant="recommendation" weatherData={weatherData} />
              <HealthAdvisor variant="insight" weatherData={weatherData} />
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text mb-2">Settings</h2>
              <p className="text-text/60">Manage your preferences and subscription</p>
            </div>
            <SubscriptionPlans />
          </div>
        );

      default: // dashboard
        return (
          <div className="space-y-6">
            {/* Welcome Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold text-text mb-4">
                Welcome to Atmosphere Pulse
              </h1>
              <p className="text-text/60 max-w-2xl mx-auto">
                Hyper-personalized weather insights for your life and activities
              </p>
            </div>

            {/* Main Weather Display */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Current Weather */}
                <WeatherCard variant="current" data={weatherData} />
                
                {/* Hourly Forecast */}
                <HourlyForecast data={forecastData} />
                
                {/* Activity Planning */}
                {followedActivities.length > 0 && (
                  <OutdoorActivityPlanner weatherData={weatherData} />
                )}
              </div>

              <div className="space-y-6">
                {/* 7-Day Forecast */}
                <WeatherCard variant="forecast" data={forecastData} />
                
                {/* Health Advisor */}
                <HealthAdvisor variant="recommendation" weatherData={weatherData} />
                
                {/* Weather Alert */}
                {weatherData?.temperature > 80 && (
                  <WeatherCard 
                    variant="alert" 
                    data={{ alertMessage: "High temperature alert: Stay hydrated and avoid prolonged sun exposure." }}
                  />
                )}
              </div>
            </div>

            {/* Activity Selection for new users */}
            {followedActivities.length === 0 && (
              <div className="mt-8">
                <ActivitySelector variant="multi-select" />
              </div>
            )}

            {/* Subscription Upgrade CTA for Free users */}
            {subscriptionTier === 'Free' && (
              <div className="mt-8 bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg p-6 text-center">
                <Crown className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text mb-2">Unlock Premium Features</h3>
                <p className="text-text/60 mb-4">
                  Get activity-specific planning, health insights, and hyper-local alerts
                </p>
                <button
                  onClick={() => setCurrentView('settings')}
                  className="px-6 py-3 bg-accent text-black rounded-lg font-medium hover:bg-accent/90 transition-colors"
                >
                  View Plans
                </button>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <AppShell variant="default">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-text/60">Loading weather data...</p>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            {renderMainContent()}
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default App;