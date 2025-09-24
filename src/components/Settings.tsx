
import React, { useState, useCallback } from 'react';
import { Settings as SettingsIcon, Camera, Bell, Save, RefreshCw } from 'lucide-react';

const Settings: React.FC = () => {
  // State Variables
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [highTrafficThreshold, setHighTrafficThreshold] = useState(500);
  const [detectionSensitivity, setDetectionSensitivity] = useState(80);

  // Fixing state issues with explicit types
  const [selectedPeriod, setSelectedPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [selectedVehicleType, setSelectedVehicleType] = useState<'all' | 'cars' | 'buses' | 'suvs'>('all');

  const [cameras, setCameras] = useState([
    { id: 1, name: 'Main Street Intersection', active: true },
    { id: 2, name: 'Highway Entrance', active: true },
    { id: 3, name: 'Downtown Junction', active: false },
  ]);

  // Function to toggle camera activation
  const toggleCamera = useCallback((id: number) => {
    setCameras(prevCameras =>
      prevCameras.map(camera => 
        camera.id === id ? { ...camera, active: !camera.active } : camera
      )
    );
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800">System Settings</h2>
          <SettingsIcon size={20} className="text-gray-500" />
        </div>

        <div className="space-y-6">
          {/* Camera Configuration */}
          <div>
            <h3 className="text-md font-medium text-gray-700 mb-4 flex items-center">
              <Camera size={18} className="mr-2 text-blue-500" />
              Camera Configuration
            </h3>
            <div className="space-y-3">
              {cameras.map(camera => (
                <div key={camera.id} className="flex items-center justify-between p-3 border rounded-md">
                  <div>
                    <p className="font-medium text-gray-800">{camera.name}</p>
                    <p className="text-sm text-gray-500">Camera ID: {camera.id}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      camera.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {camera.active ? 'Active' : 'Inactive'}
                    </span>
                    <button 
                      onClick={() => toggleCamera(camera.id)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                        camera.active ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    >
                      <span 
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                          camera.active ? 'translate-x-6' : 'translate-x-1'
                        }`} 
                      />
                    </button>
                  </div>
                </div>
              ))}
              <button className="mt-3 text-blue-600 text-sm font-medium flex items-center">
                <RefreshCw size={14} className="mr-1" />
                Scan for new cameras
              </button>
            </div>
          </div>

          {/* Notification Settings */}
          <div>
            <h3 className="text-md font-medium text-gray-700 mb-4 flex items-center">
              <Bell size={18} className="mr-2 text-blue-500" />
              Notification Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">Enable Notifications</p>
                  <p className="text-sm text-gray-500">Receive alerts for high traffic events</p>
                </div>
                <button 
                  onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full ${
                    notificationsEnabled ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span 
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`} 
                  />
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  High Traffic Threshold (vehicles per hour)
                </label>
                <input 
                  type="range" 
                  min="100" 
                  max="1000" 
                  step="50"
                  value={highTrafficThreshold}
                  onChange={(e) => setHighTrafficThreshold(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>100</span>
                  <span>{highTrafficThreshold}</span>
                  <span>1000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detection Settings */}
          <div>
            <h3 className="text-md font-medium text-gray-700 mb-4">Detection Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Detection Sensitivity (%)
                </label>
                <input 
                  type="range" 
                  min="50" 
                  max="100" 
                  step="5"
                  value={detectionSensitivity}
                  onChange={(e) => setDetectionSensitivity(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>50% (More vehicles detected, less accuracy)</span>
                  <span>100% (Fewer vehicles detected, more accuracy)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Selection Inputs */}
          <div>
            <h3 className="text-md font-medium text-gray-700 mb-4">Report Settings</h3>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Report Period</label>
            <select 
              value={selectedPeriod} 
              onChange={(e) => setSelectedPeriod(e.target.value as 'daily' | 'weekly' | 'monthly')}
              className="w-full p-2 border rounded-md"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>

            <label className="block text-sm font-medium text-gray-700 mt-4">Select Vehicle Type</label>
            <select 
              value={selectedVehicleType} 
              onChange={(e) => setSelectedVehicleType(e.target.value as 'all' | 'cars' | 'buses' | 'suvs')}
              className="w-full p-2 border rounded-md"
            >
              <option value="all">All</option>
              <option value="cars">Cars</option>
              <option value="buses">Buses</option>
              <option value="suvs">SUVs</option>
            </select>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8 flex justify-end">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors flex items-center">
            <Save size={16} className="mr-2" />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;