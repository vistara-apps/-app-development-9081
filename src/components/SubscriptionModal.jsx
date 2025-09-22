import React from 'react';
import { X, Check } from 'lucide-react';

export function SubscriptionModal({ currentTier = 'free', onClose, onSubscribe }) {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Basic weather forecasts',
        'Single location',
        'Standard notifications',
      ],
      limitations: [
        'No hyper-local alerts',
        'No activity planning',
        'No health insights',
      ]
    },
    {
      id: 'active',
      name: 'Active',
      price: '$5',
      period: 'month',
      features: [
        'Everything in Free',
        'Hyper-local micro-climate alerts',
        'Activity-specific forecasts',
        'Optimal activity timing',
        'Up to 5 saved locations',
        'Premium notifications',
      ],
      popular: true
    },
    {
      id: 'wellness',
      name: 'Wellness',
      price: '$8',
      period: 'month',
      features: [
        'Everything in Active',
        'Personalized health advice',
        'Environmental health data',
        'Allergy & UV alerts',
        'Air quality monitoring',
        'Unlimited locations',
        'Priority support',
      ]
    }
  ];

  const handleSubscribe = (planId) => {
    // Here you would integrate with a payment processor
    onSubscribe(planId);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="glass-effect rounded-2xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Choose Your Plan</h2>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white/5 rounded-2xl p-6 border transition-all ${
                plan.popular
                  ? 'border-accent shadow-lg scale-105'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  {plan.period !== 'forever' && (
                    <span className="text-white/60">/{plan.period}</span>
                  )}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </div>
                ))}
                
                {plan.limitations && plan.limitations.map((limitation, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-white/50 text-sm">{limitation}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={currentTier === plan.id}
                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  currentTier === plan.id
                    ? 'bg-white/10 text-white/50 cursor-not-allowed'
                    : plan.popular
                    ? 'bg-accent text-white hover:bg-accent/90'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {currentTier === plan.id ? 'Current Plan' : 
                 plan.id === 'free' ? 'Current Plan' : 'Upgrade'}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <p className="text-white/60 text-sm">
            All plans include a 7-day free trial. Cancel anytime.
          </p>
        </div>
      </div>
    </div>
  );
}