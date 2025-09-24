import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface VehicleCountCardProps {
  title: string;
  count: number;
  icon: React.ReactNode;
  change: number;
  color: 'blue' | 'green' | 'yellow' | 'purple' | 'red';
}

const VehicleCountCard: React.FC<VehicleCountCardProps> = ({ 
  title, 
  count, 
  icon, 
  change,
  color
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-500',
    green: 'bg-green-50 text-green-500',
    yellow: 'bg-yellow-50 text-yellow-500',
    purple: 'bg-purple-50 text-purple-500',
    red: 'bg-red-50 text-red-500'
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-semibold mt-1">{count}</p>
        </div>
        <div className={`p-3 rounded-full ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-center">
        {change >= 0 ? (
          <ArrowUp size={16} className="text-green-500" />
        ) : (
          <ArrowDown size={16} className="text-red-500" />
        )}
        <span className={`text-sm font-medium ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
          {Math.abs(change)}%
        </span>
        <span className="text-sm text-gray-500 ml-2">from yesterday</span>
      </div>
    </div>
  );
};

export default VehicleCountCard;