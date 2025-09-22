import { useState, useEffect } from 'react';

const STORAGE_KEY = 'atmosphere_pulse_preferences';

const defaultPreferences = {
  subscriptionTier: 'free',
  primaryLocation: null,
  savedLocations: [],
  activities: [],
  healthConditions: [],
  notifications: {
    hyperLocal: true,
    activities: true,
    health: true
  }
};

export function useUserPreferences() {
  const [userPreferences, setUserPreferences] = useState(defaultPreferences);

  useEffect(() => {
    // Load preferences from localStorage
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setUserPreferences(prev => ({ ...prev, ...parsed }));
      }
    } catch (error) {
      console.error('Failed to load user preferences:', error);
    }
  }, []);

  const updatePreferences = (updates) => {
    setUserPreferences(prev => {
      const newPreferences = { ...prev, ...updates };
      
      // Save to localStorage
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newPreferences));
      } catch (error) {
        console.error('Failed to save user preferences:', error);
      }
      
      return newPreferences;
    });
  };

  const addSavedLocation = (location) => {
    updatePreferences({
      savedLocations: [...userPreferences.savedLocations, location]
    });
  };

  const removeSavedLocation = (locationId) => {
    updatePreferences({
      savedLocations: userPreferences.savedLocations.filter(
        loc => loc.id !== locationId
      )
    });
  };

  return {
    userPreferences,
    updatePreferences,
    addSavedLocation,
    removeSavedLocation
  };
}