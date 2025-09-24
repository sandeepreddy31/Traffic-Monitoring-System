import { useState, useEffect } from "react";
import {  
  Clock, 
  Calendar, 
  Camera, 
  Settings as LucideSettings, 
  Menu, 
  X,
  Home as HomeIcon, 
  FileText,
  CloudRain
} from "lucide-react";

import Dashboard from "./components/Dashboard";
import LiveMonitoring from "./components/LiveMonitoring";
import Reports from "./components/Reports";
import Settings from "./components/Settings";
import ANPR from "./components/ANPR";  
import WeatherTraffic from "./components/WeatherTraffic";
import Sidebar from "./components/Sidebar";
import { TrafficData, VehicleCount } from "./types";
import { generateTrafficData } from "./utils/dataGenerator";

// Define Page type
type Page = "dashboard" | "monitoring" | "reports" | "settings" | "anpr" | "weather";  

function App() {
  const [activePage, setActivePage] = useState<Page>("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [trafficData, setTrafficData] = useState<TrafficData[]>([]);
  const [todayCount, setTodayCount] = useState<VehicleCount>({
    cars: 0,
    buses: 0,
    suvs: 0,
    total: 0
  });

  useEffect(() => {
    const data = generateTrafficData(7); 
    setTrafficData(data);
    
    if (data.length > 0) {
      setTodayCount(data[data.length - 1].vehicleCount);
    }
    
    const interval = setInterval(() => {
      setTodayCount(prevCount => {
        const carIncrease = Math.floor(Math.random() * 3);
        const busIncrease = Math.random() > 0.7 ? 1 : 0;
        const suvIncrease = Math.floor(Math.random() * 2);
        
        return {
          cars: prevCount.cars + carIncrease,
          buses: prevCount.buses + busIncrease,
          suvs: prevCount.suvs + suvIncrease,
          total: prevCount.total + carIncrease + busIncrease + suvIncrease
        };
      });
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard trafficData={trafficData} todayCount={todayCount} />;
      case "monitoring":
        return <LiveMonitoring todayCount={todayCount} />;
      case "reports":
        return <Reports trafficData={trafficData} />;
      case "anpr":   
        return <ANPR />;
      case "weather":  
        return <WeatherTraffic />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard trafficData={trafficData} todayCount={todayCount} />;
    }
  };

  const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "Dashboard", icon: <HomeIcon size={20} /> },      
    { id: "monitoring", label: "Live Monitoring", icon: <Camera size={20} /> },
    { id: "reports", label: "Reports", icon: <FileText size={20} /> },
    { id: "anpr", label: "ANPR", icon: <Camera size={20} /> },  
    { id: "weather", label: "Weather Analysis", icon: <CloudRain size={20} /> },  
    { id: "settings", label: "Settings", icon: <LucideSettings size={20} /> }    
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar isOpen={isSidebarOpen} setActivePage={setActivePage} activePage={activePage} navItems={navItems} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm z-10">
          <div className="px-4 py-3 flex justify-between items-center">
            <div className="flex items-center">
              <button onClick={toggleSidebar} className="p-2 rounded-md text-gray-500 hover:text-gray-600">
                {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <h1 className="ml-4 text-xl font-semibold text-gray-800">Traffic Monitoring System</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600"><Clock className="inline mr-1" size={16} />{new Date().toLocaleTimeString()}</div>
              <div className="text-sm text-gray-600"><Calendar className="inline mr-1" size={16} />{new Date().toLocaleDateString()}</div>
            </div>
          </div>
        </header>
        
        <main className="flex-1 overflow-y-auto p-4">{renderPage()}</main>
      </div>
    </div>
  );
}

export default App;
