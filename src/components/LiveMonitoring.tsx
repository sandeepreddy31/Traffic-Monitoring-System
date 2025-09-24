import React, { useState, useEffect } from 'react';
import { 
  Camera, Play, Pause, AlertTriangle, CheckCircle, RefreshCw 
} from 'lucide-react';
import { VehicleCount } from '../types';

interface LiveMonitoringProps {
  todayCount: VehicleCount;
}

interface DetectedVehicle {
  id: number;
  type: 'car' | 'bus' | 'suv';
  confidence: number;
  timestamp: Date;
}

const LiveMonitoring: React.FC<LiveMonitoringProps> = ({ todayCount }) => {
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [detectedVehicles, setDetectedVehicles] = useState<DetectedVehicle[]>([]);
  const [streamSource, setStreamSource] = useState<number>(1);

  // Simulate vehicle detection every 3 seconds
  useEffect(() => {
    if (!isStreaming) return;

    const interval = setInterval(() => {
      const vehicleTypes: DetectedVehicle['type'][] = ['car', 'bus', 'suv'];
      const randomType = vehicleTypes[Math.floor(Math.random() * vehicleTypes.length)];
      const confidence = Math.floor(Math.random() * 21) + 75; // 75-95% confidence

      setDetectedVehicles(prev => [
        {
          id: Date.now(),
          type: randomType,
          confidence,
          timestamp: new Date(),
        },
        ...prev.slice(0, 9), // Keep only the 10 most recent detections
      ]);
    }, 3000);

    return () => clearInterval(interval);
  }, [isStreaming]);

  const toggleStreaming = () => setIsStreaming(prev => !prev);
  const changeStreamSource = () => setStreamSource(prev => (prev % 3) + 1);

  return (
    <div className="space-y-6">
      {/* Live Traffic Feed */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Live Traffic Feed</h2>
          <div className="flex space-x-2">
            <button 
              onClick={toggleStreaming}
              className={`p-2 rounded-full ${isStreaming ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}
            >
              {isStreaming ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button 
              onClick={changeStreamSource}
              className="p-2 rounded-full bg-blue-100 text-blue-600"
            >
              <RefreshCw size={18} />
            </button>
          </div>
        </div>

        <div className="relative bg-gray-900 rounded-lg overflow-hidden" style={{ height: '400px' }}>
          {isStreaming ? (
            <>
              <img 
                src="https://images.unsplash.com/photo-1494783367193-149034c05e8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
                alt="Traffic camera feed" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full flex items-center">
                <Camera size={16} className="mr-2" />
                <span className="text-sm">Camera {streamSource}</span>
              </div>
              <div className="absolute top-4 right-4 bg-green-500 bg-opacity-75 text-white px-3 py-1 rounded-full flex items-center">
                <CheckCircle size={16} className="mr-2" />
                <span className="text-sm">Live</span>
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-white">
              <AlertTriangle size={48} className="text-yellow-500 mb-4" />
              <p>Stream paused. Click play to resume.</p>
            </div>
          )}
        </div>
      </div>

      {/* Today's Detection Count */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-md font-medium text-gray-700 mb-4">Today's Detection Count</h3>
          <div className="space-y-4">
            {['cars', 'buses', 'suvs'].map(type => (
              <div key={type} className="flex justify-between items-center">
                <span className="text-gray-600">{type.charAt(0).toUpperCase() + type.slice(1)}</span>
                <span className="font-semibold">{todayCount[type as keyof VehicleCount]}</span>
              </div>
            ))}
            <div className="pt-2 border-t">
              <div className="flex justify-between items-center">
                <span className="text-gray-800 font-medium">Total</span>
                <span className="font-bold">{todayCount.total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Detections */}
        <div className="bg-white rounded-lg shadow p-6 md:col-span-2">
          <h3 className="text-md font-medium text-gray-700 mb-4">Recent Detections</h3>
          <div className="overflow-y-auto max-h-64">
            <table className="min-w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 text-sm font-medium text-gray-500">Time</th>
                  <th className="text-left py-2 text-sm font-medium text-gray-500">Vehicle Type</th>
                  <th className="text-left py-2 text-sm font-medium text-gray-500">Confidence</th>
                </tr>
              </thead>
              <tbody>
                {detectedVehicles.length > 0 ? (
                  detectedVehicles.map(vehicle => (
                    <tr key={vehicle.id} className="border-b">
                      <td className="py-2 text-sm text-gray-600">
                        {vehicle.timestamp.toLocaleTimeString()}
                      </td>
                      <td className="py-2 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          vehicle.type === 'car' ? 'bg-green-100 text-green-800' :
                          vehicle.type === 'bus' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {vehicle.type.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-2 text-sm text-gray-600">
                        {vehicle.confidence}%
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="py-4 text-center text-gray-500">
                      No vehicles detected yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveMonitoring;
