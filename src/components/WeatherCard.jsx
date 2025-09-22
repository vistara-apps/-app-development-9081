import { Cloud, Sun, CloudRain, Wind, Droplets, Eye, Thermometer } from 'lucide-react';

const weatherIcons = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  default: Cloud
};

const weatherGradients = {
  sunny: 'weather-sunny',
  cloudy: 'weather-cloudy',
  rainy: 'weather-rainy',
  default: 'weather-default'
};

export default function WeatherCard({ variant = 'current', data, className = '' }) {
  if (variant === 'current') {
    const IconComponent = weatherIcons[data?.condition?.toLowerCase()] || weatherIcons.default;
    const gradientClass = weatherGradients[data?.condition?.toLowerCase()] || weatherGradients.default;

    return (
      <div className={`rounded-lg p-6 text-white shadow-card animate-fade-in ${gradientClass} ${className}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-medium opacity-90">{data?.location || 'Current Location'}</h3>
            <p className="text-3xl font-bold">{data?.temperature || '--'}°</p>
          </div>
          <IconComponent className="w-16 h-16 opacity-80" />
        </div>
        
        <p className="text-lg mb-4 opacity-90">{data?.condition || 'Loading...'}</p>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Droplets className="w-4 h-4" />
            <span>{data?.humidity || '--'}% Humidity</span>
          </div>
          <div className="flex items-center space-x-2">
            <Wind className="w-4 h-4" />
            <span>{data?.windSpeed || '--'} mph</span>
          </div>
          <div className="flex items-center space-x-2">
            <Sun className="w-4 h-4" />
            <span>UV {data?.uvIndex || '--'}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Eye className="w-4 h-4" />
            <span>{data?.airQuality || 'Good'}</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'forecast') {
    return (
      <div className={`bg-surface rounded-lg p-4 shadow-card ${className}`}>
        <h4 className="text-sm font-medium text-text/80 mb-3">7-Day Forecast</h4>
        <div className="space-y-3">
          {data?.weeklyForecast?.map((day, index) => {
            const IconComponent = weatherIcons[day.condition] || weatherIcons.default;
            return (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-text/80 w-20">{day.day}</span>
                <div className="flex items-center space-x-2">
                  <IconComponent className="w-4 h-4 text-accent" />
                  <span className="text-sm text-text/60">{day.condition}</span>
                </div>
                <div className="flex space-x-2 text-sm">
                  <span className="text-text font-medium">{day.high}°</span>
                  <span className="text-text/60">{day.low}°</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (variant === 'alert') {
    return (
      <div className={`bg-red-500/20 border border-red-500/30 rounded-lg p-4 ${className}`}>
        <div className="flex items-start space-x-3">
          <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
          <div>
            <h4 className="text-sm font-medium text-red-300">Weather Alert</h4>
            <p className="text-sm text-red-200 mt-1">
              {data?.alertMessage || 'Sudden weather change expected in your area.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}