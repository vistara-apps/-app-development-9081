import { Cloud, Sun, CloudRain } from 'lucide-react';

const weatherIcons = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  default: Cloud
};

export default function HourlyForecast({ data }) {
  if (!data?.hourlyForecast) return null;

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <h3 className="text-lg font-semibold text-text mb-4">Hourly Forecast</h3>
      
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {data.hourlyForecast.map((hour, index) => {
          const IconComponent = weatherIcons[hour.condition] || weatherIcons.default;
          
          return (
            <div key={index} className="flex-shrink-0 text-center min-w-[80px]">
              <p className="text-sm text-text/80 mb-2">{hour.time}</p>
              <IconComponent className="w-6 h-6 text-accent mx-auto mb-2" />
              <p className="text-lg font-medium text-text">{hour.temp}°</p>
              <p className="text-xs text-text/60 capitalize">{hour.condition}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}