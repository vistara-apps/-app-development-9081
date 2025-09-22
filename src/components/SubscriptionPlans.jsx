import { useState } from 'react';
import { Check, Crown, Star, Zap } from 'lucide-react';
import { useUserStore } from '../store/userStore';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function SubscriptionPlans() {
  const { subscriptionTier, setSubscriptionTier } = useUserStore();
  const { createSession } = usePaymentContext();
  const [loading, setLoading] = useState(null);

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      icon: Star,
      features: [
        'Basic weather forecasts',
        'Current conditions',
        '1 saved location',
        'Simple notifications'
      ],
      limitations: [
        'No activity-specific forecasts',
        'No health recommendations',
        'Limited location alerts'
      ]
    },
    {
      name: 'Active',
      price: '$5',
      period: 'month',
      icon: Zap,
      popular: true,
      features: [
        'Everything in Free',
        'Activity-specific planning',
        'Hyper-local alerts',
        'Up to 5 saved locations',
        'Optimal activity timing',
        'Advanced notifications'
      ]
    },
    {
      name: 'Wellness',
      price: '$8',
      period: 'month',
      icon: Crown,
      features: [
        'Everything in Active',
        'Personalized health advice',
        'Environmental health data',
        'Unlimited saved locations',
        'Priority support',
        'Advanced analytics'
      ]
    }
  ];

  const handleSubscribe = async (plan) => {
    if (plan.name === 'Free') {
      setSubscriptionTier('Free');
      return;
    }

    setLoading(plan.name);
    try {
      await createSession(plan.name);
      setSubscriptionTier(plan.name);
      alert(`Successfully upgraded to ${plan.name} plan!`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-text mb-4">Choose Your Plan</h2>
        <p className="text-text/60 max-w-2xl mx-auto">
          Get hyper-personalized weather insights tailored to your activities and health needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => {
          const IconComponent = plan.icon;
          const isCurrentPlan = subscriptionTier === plan.name;
          const isLoading = loading === plan.name;

          return (
            <div
              key={plan.name}
              className={`relative bg-surface rounded-lg p-6 shadow-card ${
                plan.popular
                  ? 'ring-2 ring-accent transform scale-105'
                  : isCurrentPlan
                  ? 'ring-2 ring-primary'
                  : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-black px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              {isCurrentPlan && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    Current Plan
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <IconComponent className={`w-8 h-8 mx-auto mb-4 ${
                  plan.popular ? 'text-accent' : 'text-primary'
                }`} />
                <h3 className="text-xl font-bold text-text mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-3xl font-bold text-text">{plan.price}</span>
                  {plan.period !== 'forever' && (
                    <span className="text-text/60 ml-1">/{plan.period}</span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-text/80 text-sm">{feature}</span>
                  </li>
                ))}
                {plan.limitations?.map((limitation, index) => (
                  <li key={index} className="flex items-center space-x-3 opacity-50">
                    <div className="w-4 h-4 flex-shrink-0"></div>
                    <span className="text-text/60 text-sm line-through">{limitation}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleSubscribe(plan)}
                disabled={isCurrentPlan || isLoading}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                  isCurrentPlan
                    ? 'bg-primary/20 text-primary cursor-not-allowed'
                    : plan.popular
                    ? 'bg-accent text-black hover:bg-accent/90'
                    : 'bg-primary text-white hover:bg-primary/90'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isLoading ? 'Processing...' : isCurrentPlan ? 'Current Plan' : `Get ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <p className="text-text/60 text-sm">
          All plans include 7-day free trial. Cancel anytime. No hidden fees.
        </p>
      </div>
    </div>
  );
}