// components/layer/LayoutDashboard.tsx
import React, { useState } from "react";
import HeaderDashboard from "@/components/layer/header";
import SideBar from "@/components/layer/sidebar";

// Pages / Components
import Estimator from "@/components/dashboard/pages/estimator";
import BidGenerator from "@/components/dashboard/pages/bidgenerator";
import Dashboard from "./dashboard";


const LayoutDashboard = () => {
  const [activePage, setActivePage] = useState("Dashboard");

  // Select page according to sidebar click
  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;
      case "Project Estimator":
        return <Estimator />;
      case "Bid Generator":
        return <BidGenerator />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div className="w-[300px] flex-shrink-0">
        <SideBar onMenuClick={setActivePage} activePage={activePage} />
      </div>

      {/* Right Section */}
      <div className="flex flex-col flex-1">
        {/* Fixed Header */}
        <div className="sticky top-0 z-50">
          <HeaderDashboard />
        </div>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto bg-white p-4">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default LayoutDashboard;
