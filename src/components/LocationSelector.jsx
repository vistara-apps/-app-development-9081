import React, { useState } from 'react';
import { MapPin, Plus, X } from 'lucide-react';

export function LocationSelector() {
  const [showModal, setShowModal] = useState(false);
  const [newLocation, setNewLocation] = useState('');

  const handleAddLocation = () => {
    if (newLocation.trim()) {
      // Here you would integrate with geocoding API
      console.log('Adding location:', newLocation);
      setNewLocation('');
      setShowModal(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="flex items-center space-x-1 px-3 py-1.5 bg-white/10 rounded-lg text-white/80 hover:bg-white/20 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span className="text-sm">Add</span>
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="glass-effect rounded-2xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">Add Location</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <input
                type="text"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                placeholder="Enter city name or address"
                className="w-full px-4 py-3 bg-white/10 rounded-lg text-white placeholder-white/50 border border-white/20 focus:border-accent focus:outline-none"
              />
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddLocation}
                  className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
                >
                  Add Location
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}