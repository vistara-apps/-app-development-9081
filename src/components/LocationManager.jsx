import { useState } from 'react';
import { MapPin, Plus, Trash2, Star } from 'lucide-react';
import { useUserStore } from '../store/userStore';

export default function LocationManager() {
  const { savedLocations, addSavedLocation, removeSavedLocation, subscriptionTier } = useUserStore();
  const [showAddLocation, setShowAddLocation] = useState(false);
  const [newLocation, setNewLocation] = useState({ name: '', latitude: '', longitude: '' });

  const maxLocations = subscriptionTier === 'Free' ? 1 : subscriptionTier === 'Active' ? 5 : 999;

  const handleAddLocation = () => {
    if (newLocation.name && newLocation.latitude && newLocation.longitude) {
      const location = {
        id: Date.now().toString(),
        name: newLocation.name,
        latitude: parseFloat(newLocation.latitude),
        longitude: parseFloat(newLocation.longitude),
        alertPreferences: {
          rain: true,
          temperature: true,
          wind: false
        }
      };
      
      addSavedLocation(location);
      setNewLocation({ name: '', latitude: '', longitude: '' });
      setShowAddLocation(false);
    }
  };

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text">Saved Locations</h3>
        {savedLocations.length < maxLocations && (
          <button
            onClick={() => setShowAddLocation(true)}
            className="flex items-center space-x-2 px-3 py-2 bg-accent text-black rounded-lg hover:bg-accent/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">Add Location</span>
          </button>
        )}
      </div>

      {savedLocations.length === 0 ? (
        <div className="text-center py-8">
          <MapPin className="w-12 h-12 text-text/40 mx-auto mb-4" />
          <p className="text-text/60">No saved locations yet</p>
          <p className="text-text/40 text-sm mt-2">Add locations to get hyper-local forecasts</p>
        </div>
      ) : (
        <div className="space-y-3">
          {savedLocations.map((location, index) => (
            <div key={location.id} className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-accent" />
                <div>
                  <p className="font-medium text-text">{location.name}</p>
                  <p className="text-sm text-text/60">
                    {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                  </p>
                </div>
                {index === 0 && (
                  <Star className="w-4 h-4 text-yellow-400" title="Primary location" />
                )}
              </div>
              <button
                onClick={() => removeSavedLocation(location.id)}
                className="text-text/60 hover:text-red-400 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {savedLocations.length >= maxLocations && subscriptionTier !== 'Wellness' && (
        <div className="mt-4 p-3 bg-accent/10 rounded-lg">
          <p className="text-sm text-accent">
            You've reached the limit of {maxLocations} saved location{maxLocations > 1 ? 's' : ''}.
            {subscriptionTier === 'Free' && ' Upgrade to Active for up to 5 locations.'}
            {subscriptionTier === 'Active' && ' Upgrade to Wellness for unlimited locations.'}
          </p>
        </div>
      )}

      {showAddLocation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md">
            <h4 className="text-lg font-semibold text-text mb-4">Add New Location</h4>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text/80 mb-2">Location Name</label>
                <input
                  type="text"
                  value={newLocation.name}
                  onChange={(e) => setNewLocation({ ...newLocation, name: e.target.value })}
                  placeholder="e.g., Home, Office, Park"
                  className="w-full px-3 py-2 bg-bg border border-primary/30 rounded-lg text-text focus:border-accent focus:outline-none"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text/80 mb-2">Latitude</label>
                  <input
                    type="number"
                    value={newLocation.latitude}
                    onChange={(e) => setNewLocation({ ...newLocation, latitude: e.target.value })}
                    placeholder="37.7749"
                    step="any"
                    className="w-full px-3 py-2 bg-bg border border-primary/30 rounded-lg text-text focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text/80 mb-2">Longitude</label>
                  <input
                    type="number"
                    value={newLocation.longitude}
                    onChange={(e) => setNewLocation({ ...newLocation, longitude: e.target.value })}
                    placeholder="-122.4194"
                    step="any"
                    className="w-full px-3 py-2 bg-bg border border-primary/30 rounded-lg text-text focus:border-accent focus:outline-none"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowAddLocation(false)}
                className="flex-1 px-4 py-2 bg-primary/20 text-text rounded-lg hover:bg-primary/30 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddLocation}
                className="flex-1 px-4 py-2 bg-accent text-black rounded-lg hover:bg-accent/90 transition-colors"
              >
                Add Location
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}