import React from "react";

// Define the type for navigation pages
type Page = "dashboard" | "monitoring" | "reports" | "settings" | "anpr" | "weather";

// Define SidebarProps type
type SidebarProps = {
  isOpen: boolean;
  setActivePage: (page: Page) => void;
  activePage: Page;
  navItems: { id: Page; label: string; icon: React.ReactNode }[];
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen, activePage, setActivePage, navItems }) => {
  return (
    <div
      className={`bg-gray-800 text-white transition-all duration-300 ease-in-out ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      {/* Sidebar Header */}
      <div className="p-4 flex items-center justify-center">
        {isOpen && <span className="text-xl font-bold">TrafficAI</span>}
      </div>

      {/* Navigation Menu */}
      <nav className="mt-8">
        <ul>
          {navItems.map((item) => (
            <li key={item.id} className="mb-2">
              <button
                onClick={() => setActivePage(item.id)}
                className={`flex items-center w-full px-4 py-3 ${
                  activePage === item.id
                    ? "bg-gray-700 text-white"
                    : "text-gray-400 hover:bg-gray-700 hover:text-white"
                } transition-colors duration-200`}
              >
                <span className="inline-flex items-center justify-center">
                  {item.icon}
                </span>
                {isOpen && <span className="ml-4">{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      {isOpen && (
        <div className="absolute bottom-0 w-64 p-4 bg-gray-900">
          <div className="text-xs text-gray-400">
            <p>Traffic Monitoring System</p>
            <p>Version 1.0.0</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
