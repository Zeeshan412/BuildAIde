import React from "react";
import {
  whiteLogo,
  trackerlogo,
  calculator,
  bid,
  material,
  dashboard,
} from "@/assets/svg";
import builder from "../../../assets/svg/builder.svg";
import bot from "../../../assets/svg/bot.svg";
import userdash from "../../../assets/svg/userdash.svg";
import searchdash from "../../../assets/svg/searchdash.svg";

const SideBar = ({
  onMenuClick,
  activePage,
}: {
  onMenuClick: (page: string) => void;
  activePage: string;
}) => {
  const MenuItem = ({
    icon,
    text,
  }: {
    icon: string;
    text: string;
  }) => {
    const isActive = activePage === text;

    return (
      <div
        onClick={() => onMenuClick(text)}
        className={`flex pl-3 items-center gap-3 h-[40px] w-[259px] rounded-[10px] cursor-pointer transition
          ${isActive ? "bg-white text-[#1D3679] " : "hover:bg-white/20 text-white"}`}
      >
        {/* SVG Icon */}
        <div
  className="w-[18px] h-[18px]"
  style={{
    WebkitMask: `url(${icon}) no-repeat center / contain`,
    mask: `url(${icon}) no-repeat center / contain`,
    backgroundColor: isActive ? "#1D3679" : "#FFFFFF",
  }}
/>
        <span className="text-sm font-medium">{text}</span>
      </div>
    );
  };

  return (
    <div className="h-screen rounded-l-[20px] bg-[linear-gradient(111.18deg,#1D3679_8.14%,#137DC5_125.55%)] flex flex-col">
      {/* Logo */}
      <div className="w-[300px] pl-4">
        <div className="flex items-center gap-2 mb-3">
          <img src={whiteLogo} className="w-[60px] h-[70px]" alt="Logo" />
        </div>
        <p className="uppercase text-xs pl-4 text-white/70 mb-3">Menu</p>

        {/* Menu Items */}
        <nav className="flex flex-col gap-1">
          <MenuItem icon={dashboard} text="Dashboard" />
          <MenuItem icon={calculator} text="Project Estimator" />
          <MenuItem icon={bid} text="Bid Generator" />
          <MenuItem icon={builder} text="Schedule Builder" />
          <MenuItem icon={material} text="Material Price Center" />
          <MenuItem icon={bot} text="Construction AI Assistant" />
          <MenuItem icon={userdash} text="Subcontractor Management" />
          <MenuItem icon={searchdash} text="Lead Finder" />
          <MenuItem icon={trackerlogo} text="AI Expense Tracker" />
        </nav>
      </div>

      {/* Switch Mode Section */}
      <div className="pl-7 pr-4 pt-4 font-poppins font-normal text-white">
        <p className="uppercase text-xs text-white/70 mb-4">Switch Mode</p>
        <div className="flex items-center justify-between">
          <span className="text-sm">Switch to Consumer Mode</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" defaultChecked className="sr-only peer" />
            <div className="w-10 h-5 bg-gray-400 rounded-full peer peer-checked:bg-white transition-colors"></div>
            <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full peer-checked:translate-x-5 peer-checked:bg-[#1D3679] transition-transform"></div>
          </label>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
