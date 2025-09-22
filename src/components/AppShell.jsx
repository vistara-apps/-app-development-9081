import React from 'react';
import { Cloud, Activity, Heart, Settings, Bell } from 'lucide-react';
import { NotificationBell } from './NotificationBell';

export function AppShell({ children, currentView, onViewChange, userPreferences, onUpgradeClick }) {
  const navItems = [
    { id: 'dashboard', icon: Cloud, label: 'Weather' },
    { id: 'activities', icon: Activity, label: 'Activities' },
    { id: 'health', icon: Heart, label: 'Health' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen flex flex-col max-w-6xl mx-auto">
      {/* Header */}
      <header className="flex items-center justify-between p-4 lg:p-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-white/20 flex items-center justify-center">
            <Cloud className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg lg:text-xl font-bold text-white">Atmosphere Pulse</h1>
            <p className="text-xs lg:text-sm text-white/80 capitalize">
              {userPreferences.subscriptionTier || 'free'} plan
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <NotificationBell count={2} />
          {userPreferences.subscriptionTier === 'free' && (
            <button
              onClick={onUpgradeClick}
              className="px-3 py-1.5 lg:px-4 lg:py-2 bg-accent text-white text-xs lg:text-sm font-medium rounded-lg hover:bg-accent/90 transition-colors"
            >
              Upgrade
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 lg:px-6 pb-20 lg:pb-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 lg:static lg:mt-4">
        <div className="max-w-6xl mx-auto px-4 lg:px-6">
          <div className="glass-effect rounded-t-2xl lg:rounded-2xl p-4">
            <div className="flex justify-around">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-all ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'text-white/60 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-5 h-5 lg:w-6 lg:h-6" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}