import { Calendar, Clock, ThermometerSun, Wind, Droplets, Sun } from 'lucide-react';
import { useUserStore } from '../store/userStore';

export default function OutdoorActivityPlanner({ weatherData }) {
  const { followedActivities, subscriptionTier } = useUserStore();

  const generateActivityRecommendations = () => {
    if (!weatherData || !weatherData.hourlyForecast) return [];

    const recommendations = [];
    const activities = {
      cycling: { name: 'Cycling', ideal_temp: [60, 80], avoid_rain: true, wind_sensitive: true },
      running: { name: 'Running', ideal_temp: [45, 75], avoid_rain: true, wind_sensitive: false },
      hiking: { name: 'Hiking', ideal_temp: [50, 85], avoid_rain: true, wind_sensitive: false },
      gardening: { name: 'Gardening', ideal_temp: [55, 85], avoid_rain: false, wind_sensitive: false },
    };

    weatherData.hourlyForecast?.forEach((hour, index) => {
      followedActivities.forEach(activityId => {
        const activity = activities[activityId];
        if (!activity) return;

        let score = 100;
        let factors = [];

        // Temperature scoring
        if (hour.temp < activity.ideal_temp[0] || hour.temp > activity.ideal_temp[1]) {
          score -= 30;
          factors.push(`Temperature ${hour.temp}°F outside ideal range`);
        }

        // Rain considerations
        if (activity.avoid_rain && hour.condition === 'rainy') {
          score -= 50;
          factors.push('Rain expected');
        }

        // Wind considerations
        if (activity.wind_sensitive && weatherData.windSpeed > 15) {
          score -= 20;
          factors.push('High wind speeds');
        }

        if (score >= 70) {
          recommendations.push({
            time: hour.time,
            activity: activity.name,
            score,
            condition: hour.condition,
            temperature: hour.temp,
            factors: factors.length === 0 ? ['Ideal conditions'] : factors
          });
        }
      });
    });

    return recommendations.sort((a, b) => b.score - a.score).slice(0, 6);
  };

  const recommendations = generateActivityRecommendations();

  if (subscriptionTier === 'Free') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="text-center">
          <Calendar className="w-12 h-12 text-accent mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text mb-2">Activity Planner</h3>
          <p className="text-text/60 mb-4">
            Get optimal timing recommendations for your outdoor activities
          </p>
          <button className="px-4 py-2 bg-accent text-black rounded-lg font-medium hover:bg-accent/90 transition-colors">
            Upgrade to Active Plan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <h3 className="text-lg font-semibold text-text mb-4">Optimal Activity Times</h3>
      
      {recommendations.length === 0 ? (
        <div className="text-center py-8">
          <Clock className="w-12 h-12 text-text/40 mx-auto mb-4" />
          <p className="text-text/60">No optimal times found for your selected activities today.</p>
          <p className="text-text/40 text-sm mt-2">Try adjusting your activity preferences or check back later.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div key={index} className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-accent" />
                    <span className="font-medium text-text">{rec.time}</span>
                  </div>
                  <span className="px-2 py-1 bg-accent text-black text-xs rounded-full font-medium">
                    {rec.activity}
                  </span>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-medium ${
                  rec.score >= 90 ? 'bg-green-500/20 text-green-400' :
                  rec.score >= 80 ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-blue-500/20 text-blue-400'
                }`}>
                  {rec.score}% optimal
                </div>
              </div>
              
              <div className="flex items-center space-x-4 mb-3 text-sm text-text/80">
                <div className="flex items-center space-x-1">
                  <ThermometerSun className="w-4 h-4" />
                  <span>{rec.temperature}°F</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Wind className="w-4 h-4" />
                  <span>{weatherData.windSpeed} mph</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Droplets className="w-4 h-4" />
                  <span>{weatherData.humidity}%</span>
                </div>
              </div>
              
              <div>
                <p className="text-xs text-text/60 mb-1">Conditions:</p>
                <div className="flex flex-wrap gap-1">
                  {rec.factors.map((factor, factorIndex) => (
                    <span
                      key={factorIndex}
                      className="px-2 py-1 bg-surface text-text/70 text-xs rounded"
                    >
                      {factor}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-6 p-4 bg-accent/10 rounded-lg">
        <h4 className="text-sm font-medium text-accent mb-2">Planning Tips</h4>
        <ul className="text-sm text-text/80 space-y-1">
          <li>• Check back hourly for updated recommendations</li>
          <li>• Consider wind direction for cycling activities</li>
          <li>• Always bring appropriate gear for changing conditions</li>
        </ul>
      </div>
    </div>
  );
}