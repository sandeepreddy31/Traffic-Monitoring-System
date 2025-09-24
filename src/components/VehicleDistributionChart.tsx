import React from 'react';
import { VehicleCount } from '../types';

interface VehicleDistributionChartProps {
  vehicleCount: VehicleCount;
}

const VehicleDistributionChart: React.FC<VehicleDistributionChartProps> = ({ vehicleCount }) => {
  const total = vehicleCount.total || 1; // Prevent division by zero
  
  const carPercentage = Math.round((vehicleCount.cars / total) * 100);
  const busPercentage = Math.round((vehicleCount.buses / total) * 100);
  const suvPercentage = Math.round((vehicleCount.suvs / total) * 100);
  
  return (
    <div className="h-64 flex flex-col justify-center">
      {/* Pie chart visualization (simplified) */}
      <div className="relative w-40 h-40 mx-auto">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Draw pie segments */}
          {/* Cars segment */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#4ADE80" // green-400
            strokeWidth="20"
            strokeDasharray={`${carPercentage * 2.51} ${(100 - carPercentage) * 2.51}`}
            strokeDashoffset="0"
            transform="rotate(-90 50 50)"
          />
          
          {/* Buses segment */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#FACC15" // yellow-400
            strokeWidth="20"
            strokeDasharray={`${busPercentage * 2.51} ${(100 - busPercentage) * 2.51}`}
            strokeDashoffset={`${-(carPercentage) * 2.51}`}
            transform="rotate(-90 50 50)"
          />
          
          {/* SUVs segment */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#C084FC" // purple-400
            strokeWidth="20"
            strokeDasharray={`${suvPercentage * 2.51} ${(100 - suvPercentage) * 2.51}`}
            strokeDashoffset={`${-(carPercentage + busPercentage) * 2.51}`}
            transform="rotate(-90 50 50)"
          />
        </svg>
      </div>
      
      {/* Legend */}
      <div className="flex justify-center mt-8 space-x-6">
        <div className="flex flex-col items-center">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-400 rounded mr-1"></div>
            <span className="text-sm text-gray-600">Cars</span>
          </div>
          <span className="text-lg font-semibold">{carPercentage}%</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-400 rounded mr-1"></div>
            <span className="text-sm text-gray-600">Buses</span>
          </div>
          <span className="text-lg font-semibold">{busPercentage}%</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-purple-400 rounded mr-1"></div>
            <span className="text-sm text-gray-600">SUVs</span>
          </div>
          <span className="text-lg font-semibold">{suvPercentage}%</span>
        </div>
      </div>
    </div>
  );
};

export default VehicleDistributionChart;