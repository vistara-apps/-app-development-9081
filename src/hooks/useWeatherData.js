import { useState, useCallback } from 'react';
import axios from 'axios';

// Note: In a real app, you would use environment variables for API keys
const OPENWEATHER_API_KEY = 'demo_key'; // Replace with actual API key
const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';

export function useWeatherData() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeatherData = useCallback(async (location) => {
    if (!location) return;

    setLoading(true);
    setError(null);

    try {
      // In a real app, you would make actual API calls
      // For demo purposes, we'll use mock data
      setTimeout(() => {
        const mockWeatherData = {
          main: {
            temp: 22,
            feels_like: 24,
            humidity: 65,
            pressure: 1013
          },
          weather: [
            {
              main: 'Clear',
              description: 'clear sky',
              icon: '01d'
            }
          ],
          wind: {
            speed: 3.2
          },
          name: location.name || 'Current Location'
        };

        setWeatherData(mockWeatherData);
        setLoading(false);
      }, 1000);

      // Uncomment below for real API integration:
      /*
      const response = await axios.get(
        `${OPENWEATHER_BASE_URL}/weather`,
        {
          params: {
            lat: location.latitude,
            lon: location.longitude,
            appid: OPENWEATHER_API_KEY,
            units: 'metric'
          }
        }
      );
      
      setWeatherData(response.data);
      setLoading(false);
      */
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      setLoading(false);
    }
  }, []);

  return {
    weatherData,
    loading,
    error,
    fetchWeatherData
  };
}