import React from 'react';
import { Bell } from 'lucide-react';

export function NotificationBell({ count = 0 }) {
  return (
    <button className="relative p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
      <Bell className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
          {count > 9 ? '9+' : count}
        </span>
      )}
    </button>
  );
}