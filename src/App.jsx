import React, { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { WeatherDashboard } from './components/WeatherDashboard';
import { ActivityPlanner } from './components/ActivityPlanner';
import { HealthAdvisor } from './components/HealthAdvisor';
import { SubscriptionModal } from './components/SubscriptionModal';
import { OnboardingFlow } from './components/OnboardingFlow';
import { useWeatherData } from './hooks/useWeatherData';
import { useUserPreferences } from './hooks/useUserPreferences';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  
  const { userPreferences, updatePreferences } = useUserPreferences();
  const { weatherData, loading, error, fetchWeatherData } = useWeatherData();

  useEffect(() => {
    if (userPreferences.primaryLocation && !showOnboarding) {
      fetchWeatherData(userPreferences.primaryLocation);
    }
  }, [userPreferences.primaryLocation, showOnboarding]);

  const handleOnboardingComplete = (preferences) => {
    updatePreferences(preferences);
    setShowOnboarding(false);
  };

  const handleUpgradeClick = () => {
    setShowSubscriptionModal(true);
  };

  const handleSubscriptionComplete = (tier) => {
    updatePreferences({ subscriptionTier: tier });
    setShowSubscriptionModal(false);
  };

  if (showOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <WeatherDashboard
            weatherData={weatherData}
            loading={loading}
            error={error}
            userPreferences={userPreferences}
            onUpgradeClick={handleUpgradeClick}
          />
        );
      case 'activities':
        return (
          <ActivityPlanner
            weatherData={weatherData}
            userPreferences={userPreferences}
            onUpgradeClick={handleUpgradeClick}
          />
        );
      case 'health':
        return (
          <HealthAdvisor
            weatherData={weatherData}
            userPreferences={userPreferences}
            onUpgradeClick={handleUpgradeClick}
          />
        );
      default:
        return (
          <WeatherDashboard
            weatherData={weatherData}
            loading={loading}
            error={error}
            userPreferences={userPreferences}
            onUpgradeClick={handleUpgradeClick}
          />
        );
    }
  };

  return (
    <div className="min-h-screen weather-gradient">
      <AppShell
        currentView={currentView}
        onViewChange={setCurrentView}
        userPreferences={userPreferences}
        onUpgradeClick={handleUpgradeClick}
      >
        {renderView()}
      </AppShell>
      
      {showSubscriptionModal && (
        <SubscriptionModal
          currentTier={userPreferences.subscriptionTier}
          onClose={() => setShowSubscriptionModal(false)}
          onSubscribe={handleSubscriptionComplete}
        />
      )}
    </div>
  );
}

export default App;