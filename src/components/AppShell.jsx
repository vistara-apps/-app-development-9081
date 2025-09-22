import { useState } from 'react';
import { Menu, X, Settings, Bell, User } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useUserStore } from '../store/userStore';
import NotificationBell from './NotificationBell';

export default function AppShell({ children, variant = 'default' }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { subscriptionTier } = useUserStore();

  const navigation = [
    { name: 'Dashboard', href: '#dashboard', current: true },
    { name: 'Locations', href: '#locations', current: false },
    { name: 'Activities', href: '#activities', current: false },
    { name: 'Health', href: '#health', current: false, premium: true },
    { name: 'Settings', href: '#settings', current: false },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)} />
        <div className="fixed left-0 top-0 h-full w-64 bg-surface shadow-xl">
          <div className="flex items-center justify-between p-4 border-b border-primary/20">
            <h2 className="text-lg font-semibold text-text">Menu</h2>
            <button onClick={() => setSidebarOpen(false)} className="text-text/60 hover:text-text">
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="p-4 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  item.current
                    ? 'bg-primary text-white'
                    : 'text-text/80 hover:bg-primary/20 hover:text-text'
                } ${
                  item.premium && subscriptionTier === 'Free'
                    ? 'opacity-50 cursor-not-allowed'
                    : ''
                }`}
                onClick={(e) => {
                  if (item.premium && subscriptionTier === 'Free') {
                    e.preventDefault();
                  }
                }}
              >
                {item.name}
                {item.premium && subscriptionTier === 'Free' && (
                  <span className="ml-2 px-1.5 py-0.5 text-xs bg-accent rounded text-black">Pro</span>
                )}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      {variant === 'sidebar' && (
        <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:block bg-surface border-r border-primary/20">
          <div className="p-4">
            <h1 className="text-xl font-bold text-text">Atmosphere Pulse</h1>
          </div>
          <nav className="p-4 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  item.current
                    ? 'bg-primary text-white'
                    : 'text-text/80 hover:bg-primary/20 hover:text-text'
                } ${
                  item.premium && subscriptionTier === 'Free'
                    ? 'opacity-50 cursor-not-allowed'
                    : ''
                }`}
              >
                {item.name}
                {item.premium && subscriptionTier === 'Free' && (
                  <span className="ml-2 px-1.5 py-0.5 text-xs bg-accent rounded text-black">Pro</span>
                )}
              </a>
            ))}
          </nav>
        </div>
      )}

      {/* Main content */}
      <div className={variant === 'sidebar' ? 'lg:ml-64' : ''}>
        {/* Top header */}
        <header className="bg-surface/80 backdrop-blur-sm border-b border-primary/20 sticky top-0 z-40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <button
                  className="lg:hidden text-text/60 hover:text-text mr-3"
                  onClick={() => setSidebarOpen(true)}
                >
                  <Menu className="w-6 h-6" />
                </button>
                <h1 className="text-xl font-bold text-text lg:hidden">Atmosphere Pulse</h1>
                {variant !== 'sidebar' && (
                  <h1 className="hidden lg:block text-xl font-bold text-text">Atmosphere Pulse</h1>
                )}
              </div>

              <div className="flex items-center space-x-4">
                <NotificationBell variant="withBadge" />
                <ConnectButton />
                <div className="text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    subscriptionTier === 'Free' ? 'bg-gray-600 text-white' :
                    subscriptionTier === 'Active' ? 'bg-accent text-black' :
                    'bg-purple-600 text-white'
                  }`}>
                    {subscriptionTier}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="min-h-screen">
          {children}
        </main>
      </div>
    </div>
  );
}