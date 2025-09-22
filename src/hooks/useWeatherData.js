import { useState, useEffect } from 'react';
import axios from 'axios';

const OPENWEATHER_API_KEY = 'demo_key'; // Replace with actual API key
const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';

export function useWeatherData(latitude, longitude) {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!latitude || !longitude) return;

    const fetchWeatherData = async () => {
      setLoading(true);
      setError(null);

      try {
        // For demo purposes, using mock data since we need API keys
        const mockCurrentWeather = {
          location: 'Current Location',
          temperature: 48,
          condition: 'Partly Cloudy',
          humidity: 65,
          windSpeed: 12,
          uvIndex: 6,
          airQuality: 'Good',
          hourlyForecast: [
            { time: '2:00 PM', temp: 48, condition: 'sunny' },
            { time: '3:00 PM', temp: 50, condition: 'cloudy' },
            { time: '4:00 PM', temp: 52, condition: 'sunny' },
            { time: '5:00 PM', temp: 49, condition: 'rainy' },
            { time: '6:00 PM', temp: 46, condition: 'cloudy' },
          ],
          weeklyForecast: [
            { day: 'Today', high: 52, low: 38, condition: 'sunny' },
            { day: 'Tomorrow', high: 55, low: 41, condition: 'cloudy' },
            { day: 'Wednesday', high: 49, low: 35, condition: 'rainy' },
            { day: 'Thursday', high: 58, low: 42, condition: 'sunny' },
            { day: 'Friday', high: 61, low: 45, condition: 'cloudy' },
            { day: 'Saturday', high: 53, low: 39, condition: 'rainy' },
            { day: 'Sunday', high: 56, low: 41, condition: 'sunny' },
          ]
        };

        setWeatherData(mockCurrentWeather);
        setForecastData(mockCurrentWeather);

        // Uncomment below for real API calls
        /*
        const [currentResponse, forecastResponse] = await Promise.all([
          axios.get(`${OPENWEATHER_BASE_URL}/weather`, {
            params: {
              lat: latitude,
              lon: longitude,
              appid: OPENWEATHER_API_KEY,
              units: 'imperial'
            }
          }),
          axios.get(`${OPENWEATHER_BASE_URL}/forecast`, {
            params: {
              lat: latitude,
              lon: longitude,
              appid: OPENWEATHER_API_KEY,
              units: 'imperial'
            }
          })
        ]);

        setWeatherData(currentResponse.data);
        setForecastData(forecastResponse.data);
        */
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeatherData();
  }, [latitude, longitude]);

  return { weatherData, forecastData, loading, error };
}