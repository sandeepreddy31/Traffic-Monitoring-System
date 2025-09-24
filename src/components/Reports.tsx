import React, { useState } from "react";
import { Download, Calendar, Filter } from "lucide-react";
import { TrafficData } from "../types";

interface ReportsProps {
  trafficData: TrafficData[];
}

const Reports: React.FC<ReportsProps> = ({ trafficData }) => {
  const [selectedPeriod, setSelectedPeriod] = useState<"daily" | "weekly" | "monthly">("daily");
  const [selectedVehicleType, setSelectedVehicleType] = useState<"all" | "cars" | "buses" | "suvs">("all");

  // ✅ Function to filter traffic data by selected period
  const filterByPeriod = (data: TrafficData[]) => {
    const now = new Date();
    return data.filter((entry) => {
      const entryDate = new Date(entry.date);

      if (selectedPeriod === "daily") {
        return entryDate.toDateString() === now.toDateString();
      }
      if (selectedPeriod === "weekly") {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(now.getDate() - 7);
        return entryDate >= oneWeekAgo;
      }
      if (selectedPeriod === "monthly") {
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(now.getMonth() - 1);
        return entryDate >= oneMonthAgo;
      }

      return true;
    });
  };

  // ✅ Function to filter by vehicle type
  const filterByVehicleType = (data: TrafficData[]) => {
    return data.map((entry) => ({
      ...entry,
      vehicleCount: {
        cars: selectedVehicleType === "cars" || selectedVehicleType === "all" ? entry.vehicleCount.cars : 0,
        buses: selectedVehicleType === "buses" || selectedVehicleType === "all" ? entry.vehicleCount.buses : 0,
        suvs: selectedVehicleType === "suvs" || selectedVehicleType === "all" ? entry.vehicleCount.suvs : 0,
        total: selectedVehicleType === "all" ? entry.vehicleCount.total : entry.vehicleCount[selectedVehicleType] || 0,
      },
    }));
  };

  // ✅ Apply both filters
  const filteredData = filterByVehicleType(filterByPeriod(trafficData));

  const calculateTotals = () => {
    return filteredData.reduce(
      (acc, day) => ({
        cars: acc.cars + (day.vehicleCount?.cars || 0),
        buses: acc.buses + (day.vehicleCount?.buses || 0),
        suvs: acc.suvs + (day.vehicleCount?.suvs || 0),
        total: acc.total + (day.vehicleCount?.total || 0),
      }),
      { cars: 0, buses: 0, suvs: 0, total: 0 }
    );
  };

  const totals = calculateTotals();
  const totalVehicles = totals.total || 1; // Avoid division by zero

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return isNaN(date.getTime())
      ? "Invalid Date"
      : date.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800">Traffic Reports</h2>
          <button
            onClick={() => console.log("Export Report clicked")}
            className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
          >
            <Download size={16} className="mr-2" />
            Export Report
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <Calendar size={18} className="text-gray-500" />
            <select
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value as "daily" | "weekly" | "monthly")}
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <Filter size={18} className="text-gray-500" />
            <select
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedVehicleType}
              onChange={(e) => setSelectedVehicleType(e.target.value as "all" | "cars" | "buses" | "suvs")}
            >
              <option value="all">All Vehicles</option>
              <option value="cars">Cars Only</option>
              <option value="buses">Buses Only</option>
              <option value="suvs">SUVs Only</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="py-3 px-4 text-left">Date</th>
                <th className="py-3 px-4 text-left">Cars</th>
                <th className="py-3 px-4 text-left">Buses</th>
                <th className="py-3 px-4 text-left">SUVs</th>
                <th className="py-3 px-4 text-left">Total</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((day, index) => (
                <tr key={index}>
                  <td>{formatDate(day.date)}</td>
                  <td>{day.vehicleCount.cars}</td>
                  <td>{day.vehicleCount.buses}</td>
                  <td>{day.vehicleCount.suvs}</td>
                  <td>{day.vehicleCount.total}</td>
                </tr>
              ))}
              <tr className="font-bold">
                <td>Total</td>
                <td>{totals.cars}</td>
                <td>{totals.buses}</td>
                <td>{totals.suvs}</td>
                <td>{totals.total}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Vehicle Distribution */}
        <div>
          <h4>Vehicle Distribution:</h4>
          <p>Cars: {Math.round((totals.cars / totalVehicles) * 100)}%</p>
          <p>Buses: {Math.round((totals.buses / totalVehicles) * 100)}%</p>
          <p>SUVs: {Math.round((totals.suvs / totalVehicles) * 100)}%</p>
        </div>
      </div>
    </div>
  );
};

export default Reports;
