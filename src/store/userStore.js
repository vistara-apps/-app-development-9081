import { useState, useEffect } from 'react';

// Simple state management for user data
class UserStore {
  constructor() {
    this.subscribers = [];
    this.state = {
      user: null,
      subscriptionTier: 'Free', // Free, Active, Wellness
      savedLocations: [],
      followedActivities: [],
      healthProfile: {
        allergies: false,
        skinSensitivity: 'normal',
        respiratoryIssues: false
      },
      preferences: {
        temperatureUnit: 'fahrenheit',
        notifications: true,
        darkMode: true
      }
    };

    // Load from localStorage
    this.loadFromStorage();
  }

  subscribe(callback) {
    this.subscribers.push(callback);
    return () => {
      this.subscribers = this.subscribers.filter(sub => sub !== callback);
    };
  }

  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.saveToStorage();
    this.subscribers.forEach(callback => callback(this.state));
  }

  getState() {
    return this.state;
  }

  // User actions
  setUser(user) {
    this.setState({ user });
  }

  setSubscriptionTier(tier) {
    this.setState({ subscriptionTier: tier });
  }

  addSavedLocation(location) {
    const savedLocations = [...this.state.savedLocations, location];
    this.setState({ savedLocations });
  }

  removeSavedLocation(locationId) {
    const savedLocations = this.state.savedLocations.filter(loc => loc.id !== locationId);
    this.setState({ savedLocations });
  }

  updateFollowedActivities(activities) {
    this.setState({ followedActivities: activities });
  }

  updateHealthProfile(profile) {
    this.setState({ healthProfile: { ...this.state.healthProfile, ...profile } });
  }

  updatePreferences(preferences) {
    this.setState({ preferences: { ...this.state.preferences, ...preferences } });
  }

  saveToStorage() {
    try {
      localStorage.setItem('atmosphere-pulse-user', JSON.stringify(this.state));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }

  loadFromStorage() {
    try {
      const stored = localStorage.getItem('atmosphere-pulse-user');
      if (stored) {
        this.state = { ...this.state, ...JSON.parse(stored) };
      }
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
    }
  }
}

const userStore = new UserStore();

export function useUserStore() {
  const [state, setState] = useState(userStore.getState());

  useEffect(() => {
    const unsubscribe = userStore.subscribe(setState);
    return unsubscribe;
  }, []);

  return {
    ...state,
    setUser: userStore.setUser.bind(userStore),
    setSubscriptionTier: userStore.setSubscriptionTier.bind(userStore),
    addSavedLocation: userStore.addSavedLocation.bind(userStore),
    removeSavedLocation: userStore.removeSavedLocation.bind(userStore),
    updateFollowedActivities: userStore.updateFollowedActivities.bind(userStore),
    updateHealthProfile: userStore.updateHealthProfile.bind(userStore),
    updatePreferences: userStore.updatePreferences.bind(userStore)
  };
}