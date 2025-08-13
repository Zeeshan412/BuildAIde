import React from "react";
import { Menu, Search, Bell } from "lucide-react";
import { rightmenu } from "@/assets/svg";

const HeaderDashboard = () => {
  return (
    <div className="flex h-[75px] border-[1px] font-poppins border-b-[#F3F3F3] items-center justify-between bg-white px-2 py-3  w-full ">
      {/* Left: Menu + Dashboard title */}
      <div className="flex items-center gap-4">
        <img src={rightmenu} className="text-[#9CA3AF] w-7 h-7 cursor-pointer" alt="" />
        <h1 className="text-lg font-bold ">Dashboard</h1>
      </div>

      {/* Middle: Search bar */}
      <div className="flex">
      <div className="flex items-center bg-white rounded-[10px] border border-[#E5E7EB] px-3 py-1 w-[432px] h-[42px] mr-5">
        <Search className="text-[#9CA3AF] w-4 h-4" />
        <input
          type="text"
          placeholder="Search anything"
          className="bg-transparent outline-none px-2 text-sm w-full"
        />
      </div>

      {/* Right: Notifications + Profile */}
      <div className="flex items-center gap-4 pr-2">
        <div className="relative cursor-pointer">
          <Bell className="text-gray-500 w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium">John Smith</p>
          <p className="text-xs text-gray-400">Contractor</p>
        </div>
        <div className="w-10 h-10 bg-blue-900 text-white flex items-center justify-center rounded-full text-sm font-bold">
          JS
        </div>
      </div>
      </div>
    </div>
  );
};

export default HeaderDashboard;
