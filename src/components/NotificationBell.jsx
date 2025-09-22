import { useState } from 'react';
import { Bell, X, MapPin, Activity, Heart } from 'lucide-react';

export default function NotificationBell({ variant = 'default' }) {
  const [showNotifications, setShowNotifications] = useState(false);
  
  const notifications = [
    {
      id: 1,
      type: 'location',
      icon: MapPin,
      title: 'Weather Alert',
      message: 'Rain expected in your area in 30 minutes',
      time: '5 min ago',
      unread: true
    },
    {
      id: 2,
      type: 'activity',
      icon: Activity,
      title: 'Perfect Cycling Weather',
      message: 'Ideal conditions for your evening ride',
      time: '1 hour ago',
      unread: true
    },
    {
      id: 3,
      type: 'health',
      icon: Heart,
      title: 'UV Index High',
      message: 'Remember to apply sunscreen before going out',
      time: '2 hours ago',
      unread: false
    }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="relative">
      <button
        onClick={() => setShowNotifications(!showNotifications)}
        className="relative p-2 text-text/60 hover:text-text transition-colors"
      >
        <Bell className="w-5 h-5" />
        {variant === 'withBadge' && unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {showNotifications && (
        <div className="absolute right-0 mt-2 w-80 bg-surface border border-primary/20 rounded-lg shadow-xl z-50">
          <div className="flex items-center justify-between p-4 border-b border-primary/20">
            <h3 className="text-lg font-semibold text-text">Notifications</h3>
            <button
              onClick={() => setShowNotifications(false)}
              className="text-text/60 hover:text-text"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-4 text-center text-text/60">
                No notifications
              </div>
            ) : (
              notifications.map((notification) => {
                const IconComponent = notification.icon;
                return (
                  <div
                    key={notification.id}
                    className={`p-4 border-b border-primary/10 hover:bg-primary/5 transition-colors ${
                      notification.unread ? 'bg-primary/5' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-full ${
                        notification.type === 'location' ? 'bg-blue-500/20 text-blue-400' :
                        notification.type === 'activity' ? 'bg-green-500/20 text-green-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-text">{notification.title}</p>
                          {notification.unread && (
                            <div className="w-2 h-2 bg-accent rounded-full"></div>
                          )}
                        </div>
                        <p className="text-sm text-text/60 mt-1">{notification.message}</p>
                        <p className="text-xs text-text/40 mt-2">{notification.time}</p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="p-4 border-t border-primary/20">
            <button className="w-full text-sm text-accent hover:text-accent/80 transition-colors">
              Mark all as read
            </button>
          </div>
        </div>
      )}
    </div>
  );
}