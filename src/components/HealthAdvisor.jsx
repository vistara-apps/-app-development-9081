import { AlertTriangle, CheckCircle, Info, Heart, Lungs, Sun } from 'lucide-react';
import { useUserStore } from '../store/userStore';

export default function HealthAdvisor({ variant = 'recommendation', weatherData }) {
  const { healthProfile, subscriptionTier } = useUserStore();

  const generateHealthAdvice = () => {
    const advice = [];
    
    if (!weatherData) return advice;

    // UV Index recommendations
    if (weatherData.uvIndex >= 6) {
      advice.push({
        type: 'warning',
        icon: Sun,
        title: 'High UV Index',
        message: 'Apply SPF 30+ sunscreen and wear protective clothing. UV levels are harmful.',
        severity: 'high'
      });
    }

    // Air quality recommendations
    if (weatherData.airQuality === 'Poor') {
      advice.push({
        type: 'warning',
        icon: Lungs,
        title: 'Poor Air Quality',
        message: 'Consider indoor activities. If you must go outside, limit intense exercise.',
        severity: 'medium'
      });
    }

    // Allergy considerations
    if (healthProfile.allergies && weatherData.condition?.toLowerCase().includes('windy')) {
      advice.push({
        type: 'info',
        icon: AlertTriangle,
        title: 'Allergy Alert',
        message: 'Windy conditions may increase pollen levels. Consider taking allergy medication.',
        severity: 'low'
      });
    }

    // Temperature recommendations
    if (weatherData.temperature > 85) {
      advice.push({
        type: 'warning',
        icon: Heart,
        title: 'Heat Advisory',
        message: 'Stay hydrated and take frequent breaks. Avoid prolonged sun exposure.',
        severity: 'medium'
      });
    }

    // Skin sensitivity
    if (healthProfile.skinSensitivity === 'sensitive' && weatherData.uvIndex >= 3) {
      advice.push({
        type: 'info',
        icon: Sun,
        title: 'Skin Protection',
        message: 'Your sensitive skin needs extra protection. Use SPF 50+ and seek shade.',
        severity: 'low'
      });
    }

    return advice;
  };

  const advice = generateHealthAdvice();

  if (subscriptionTier === 'Free') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="text-center">
          <Heart className="w-12 h-12 text-accent mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text mb-2">Health & Wellness Insights</h3>
          <p className="text-text/60 mb-4">
            Get personalized health recommendations based on weather conditions
          </p>
          <button className="px-4 py-2 bg-accent text-black rounded-lg font-medium hover:bg-accent/90 transition-colors">
            Upgrade to Wellness Plan
          </button>
        </div>
      </div>
    );
  }

  if (variant === 'recommendation') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-lg font-semibold text-text mb-4">Health Recommendations</h3>
        
        {advice.length === 0 ? (
          <div className="flex items-center space-x-3 p-4 bg-green-500/10 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <div>
              <p className="text-green-300 font-medium">All Good!</p>
              <p className="text-green-200 text-sm">Current conditions are favorable for your health profile.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {advice.map((item, index) => {
              const IconComponent = item.icon;
              const colorClasses = {
                high: 'bg-red-500/10 border-red-500/20 text-red-300',
                medium: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-300',
                low: 'bg-blue-500/10 border-blue-500/20 text-blue-300'
              };
              
              return (
                <div key={index} className={`p-4 rounded-lg border ${colorClasses[item.severity]}`}>
                  <div className="flex items-start space-x-3">
                    <IconComponent className="w-5 h-5 mt-0.5" />
                    <div>
                      <h4 className="font-medium">{item.title}</h4>
                      <p className="text-sm mt-1 opacity-90">{item.message}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (variant === 'insight') {
    return (
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-lg font-semibold text-text mb-4">Health Insights</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-primary/10 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Sun className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-text">UV Exposure</span>
            </div>
            <p className="text-2xl font-bold text-text">{weatherData?.uvIndex || 0}</p>
            <p className="text-sm text-text/60">
              {weatherData?.uvIndex >= 6 ? 'High risk' : 'Low to moderate'}
            </p>
          </div>
          
          <div className="p-4 bg-primary/10 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Lungs className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-text">Air Quality</span>
            </div>
            <p className="text-lg font-bold text-text">{weatherData?.airQuality || 'Good'}</p>
            <p className="text-sm text-text/60">Suitable for outdoor activities</p>
          </div>
        </div>
        
        <div className="mt-4 p-4 bg-accent/10 rounded-lg">
          <h4 className="text-sm font-medium text-accent mb-2">Your Health Profile</h4>
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-surface text-text/80 text-xs rounded">
              Allergies: {healthProfile.allergies ? 'Yes' : 'No'}
            </span>
            <span className="px-2 py-1 bg-surface text-text/80 text-xs rounded">
              Skin: {healthProfile.skinSensitivity}
            </span>
            <span className="px-2 py-1 bg-surface text-text/80 text-xs rounded">
              Respiratory: {healthProfile.respiratoryIssues ? 'Sensitive' : 'Normal'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}