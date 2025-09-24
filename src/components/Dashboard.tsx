import React from 'react';
import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Car, 
  Bus, 
  Truck,
  Activity
} from 'lucide-react';
import { TrafficData, VehicleCount } from '../types';
import VehicleCountCard from './VehicleCountCard';
import TrafficChart from './TrafficChart';
import VehicleDistributionChart from './VehicleDistributionChart';

interface DashboardProps {
  trafficData: TrafficData[];
  todayCount: VehicleCount;
}

const Dashboard: React.FC<DashboardProps> = ({ trafficData, todayCount }) => {
  // Calculate percentage changes compared to yesterday
  const getPercentageChange = (today: number, yesterday: number) => {
    if (yesterday === 0) return 100;
    return Math.round(((today - yesterday) / yesterday) * 100);
  };

  const yesterdayData = trafficData.length > 1 ? trafficData[trafficData.length - 2].vehicleCount : {
    cars: 0,
    buses: 0,
    suvs: 0,
    total: 0
  };

  const carChange = getPercentageChange(todayCount.cars, yesterdayData.cars);
  const busChange = getPercentageChange(todayCount.buses, yesterdayData.buses);
  const suvChange = getPercentageChange(todayCount.suvs, yesterdayData.suvs);
  const totalChange = getPercentageChange(todayCount.total, yesterdayData.total);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <VehicleCountCard 
          title="Total Vehicles" 
          count={todayCount.total}
          icon={<Activity size={24} className="text-blue-500" />}
          change={totalChange}
          color="blue"
        />
        <VehicleCountCard 
          title="Cars" 
          count={todayCount.cars}
          icon={<Car size={24} className="text-green-500" />}
          change={carChange}
          color="green"
        />
        <VehicleCountCard 
          title="Buses" 
          count={todayCount.buses}
          icon={<Bus size={24} className="text-yellow-500" />}
          change={busChange}
          color="yellow"
        />
        <VehicleCountCard 
          title="SUVs" 
          count={todayCount.suvs}
          icon={<Truck size={24} className="text-purple-500" />}
          change={suvChange}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Traffic Trend (Last 7 Days)</h2>
            <BarChart3 size={20} className="text-gray-500" />
          </div>
          <TrafficChart trafficData={trafficData} />
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Vehicle Distribution</h2>
            <PieChart size={20} className="text-gray-500" />
          </div>
          <VehicleDistributionChart vehicleCount={todayCount} />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Traffic Insights</h2>
          <TrendingUp size={20} className="text-gray-500" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="border rounded-lg p-4">
            <h3 className="text-md font-medium text-gray-700 mb-2">Peak Traffic Hours</h3>
            <p className="text-gray-600">8:00 AM - 9:30 AM</p>
            <p className="text-gray-600">5:00 PM - 6:30 PM</p>
          </div>
          <div className="border rounded-lg p-4">
            <h3 className="text-md font-medium text-gray-700 mb-2">Most Common Vehicle</h3>
            <div className="flex items-center">
              <Car size={18} className="text-green-500 mr-2" />
              <p className="text-gray-600">Cars ({Math.round((todayCount.cars / todayCount.total) * 100)}% of traffic)</p>
            </div>
          </div>
          <div className="border rounded-lg p-4">
            <h3 className="text-md font-medium text-gray-700 mb-2">Traffic Density</h3>
            <p className={`font-medium ${
              todayCount.total > 500 ? 'text-red-500' : 
              todayCount.total > 300 ? 'text-yellow-500' : 
              'text-green-500'
            }`}>
              {todayCount.total > 500 ? 'High' : 
               todayCount.total > 300 ? 'Medium' : 
               'Low'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;