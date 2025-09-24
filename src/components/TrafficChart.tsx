import React from 'react';
import { TrafficData } from '../types';

interface TrafficChartProps {
  trafficData: TrafficData[];
}

const TrafficChart: React.FC<TrafficChartProps> = ({ trafficData }) => {
  // Find the maximum value to scale the chart properly
  const maxValue = Math.max(
    ...trafficData.map(day => Math.max(day.vehicleCount.cars, day.vehicleCount.buses, day.vehicleCount.suvs))
  );

  // Format date to show only day name
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="h-64">
      {trafficData.length === 0 ? (
        <div className="h-full flex items-center justify-center">
          <p className="text-gray-500">No data available</p>
        </div>
      ) : (
        <div className="h-full flex items-end space-x-2">
          {trafficData.map((day, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="w-full flex space-x-1 h-52">
                {/* Cars bar */}
                <div 
                  className="flex-1 bg-green-400 rounded-t"
                  style={{ 
                    height: `${(day.vehicleCount.cars / maxValue) * 100}%`,
                  }}
                ></div>
                
                {/* Buses bar */}
                <div 
                  className="flex-1 bg-yellow-400 rounded-t"
                  style={{ 
                    height: `${(day.vehicleCount.buses / maxValue) * 100}%`,
                  }}
                ></div>
                
                {/* SUVs bar */}
                <div 
                  className="flex-1 bg-purple-400 rounded-t"
                  style={{ 
                    height: `${(day.vehicleCount.suvs / maxValue) * 100}%`,
                  }}
                ></div>
              </div>
              <div className="text-xs text-gray-500 mt-2">{formatDate(day.date)}</div>
            </div>
          ))}
        </div>
      )}
      
      {/* Legend */}
      <div className="flex justify-center mt-4 space-x-4">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-400 rounded mr-1"></div>
          <span className="text-xs text-gray-600">Cars</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-yellow-400 rounded mr-1"></div>
          <span className="text-xs text-gray-600">Buses</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-purple-400 rounded mr-1"></div>
          <span className="text-xs text-gray-600">SUVs</span>
        </div>
      </div>
    </div>
  );
};

export default TrafficChart;