import React, { useState } from "react";
import StatCard from "@/components/dashboard/statcard";
import PropertiesTab from "@/components/dashboard/propertiestab";
import ScheduleTab from "@/components/dashboard/schedulesab";
import ChatTrendsTab from "@/components/dashboard/chattrendstab";
import AlertsTab from "@/components/dashboard/alertstab";
import properties from "../../assets/svg/properties.svg";
import schdule from "../../assets/svg/schdule.svg";
import chatdash from "../../assets/svg/chatdash.svg";
import alerttab from "../../assets/svg/alerttab.svg";
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("Properties");

  const renderTabContent = () => {
    switch (activeTab) {
      case "Properties":
        return <PropertiesTab />;
      case "Schedule":
        return <ScheduleTab />;
      case "Chat Trends":
        return <ChatTrendsTab />;
      case "Alerts":
        return <AlertsTab />;
      default:
        return <PropertiesTab />;
    }
  };

  const tabData = [
    { label: "Properties", icon: properties },
    { label: "Schedule", icon: schdule },
    { label: "Chat Trends", icon: chatdash },
    { label: "Alerts", icon: alerttab },
  ];

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden bg-white">
      {/* Header */}
      <div className="flex flex-col gap-1 rounded-lg border-[1.2px] border-white/80 bg-gradient-to-tl from-white to-[#DEE8FD] p-4">
        <h1 className="font-poppins font-bold text-2xl leading-8">
          Hello, John! 👋
        </h1>
        <p className="font-poppins font-normal text-sm leading-6 text-gray-600">
          Your centralized intelligence hub - tracking patterns, opportunities,
          and optimizations across all your construction business
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        <StatCard
          title="Property Analyses"
          value="04"
          change="+27%"
          changeDirection="up"
          changeColor="green"
        />
        <StatCard
          title="Schedule Insights"
          value="12"
          change="-12%"
          changeDirection="down"
          changeColor="red"
        />
        <StatCard
          title="AI Questions"
          value="156"
          change="+27%"
          changeDirection="up"
          changeColor="green"
        />
        <StatCard
          title="High Priority Alerts"
          value="02"
          change="+9%"
          changeDirection="up"
          changeColor="green"
        />
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-center gap-4 px-6 mt-8 bg-white ">
        {tabData.map(({ label, icon: Icon }) => {
          const isActive = activeTab === label;
          return (
            <div className="">
            <button
              key={label}
              onClick={() => setActiveTab(label)}
              className={`flex items-center pl-10 gap-2 w-[180px] h-[40px]  rounded-[10px] text-sm font-medium font-poppins transition
                ${
                  isActive
                    ? "bg-[#1D3679] text-white"
                    : "bg-[#F6F8FF] text-gray-700 hover:bg-gray-200"
                }
              `}
            >
              <img
          src={Icon}
          alt={label}
          className={`w-4 h-4 transition ${
            isActive ? "filter invert brightness-0" : ""
          }`}
        />
             <span className="pt-[1px]">
                {label}
                </span> 
            </button>
        </div>
          );
        })}
      </div>

      {/* Content */}
      <div className="mt-3">
        <main className="flex-1 px-6 py-5">{renderTabContent()}</main>
      </div>
       {/* Footer */}
      <div className="mx-7 font-poppins mb-5  text-[#AD6800] bg-[#FFEEC38C] flex items-center justify-center border border-[#FFD06180] h-[68px] text-yellow-700 text-[16px] text-center p-2 rounded-[15px] mt-4">
        <p className="flex justify-center items-center">
        AI Insights are in beta. Data is analyzed from your project interactions
        and may vary in accuracy.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
