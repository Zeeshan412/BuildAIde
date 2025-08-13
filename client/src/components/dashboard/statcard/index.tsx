import React from "react";
import up from "./../../../assets/svg/up.svg";
import down from "./../../../assets/svg/down.svg";
import homedash from "./../../../assets/svg/homedash.svg";
import insideschedule from "./../../../assets/svg/insideschedule.svg";
import aichat from "./../../../assets/svg/aichat.svg";
import alert from "./../../../assets/svg/alert.svg";
interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeDirection: "up" | "down";
  changeColor: "green" | "red";
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeDirection,
  changeColor,
}) => {
  const colorClass =
    changeColor === "green" ? "text-green-500" : "text-red-500";
 const getIcon = () => {
  switch (title) {
    case "Property Analyses":
      return <img src={homedash} alt="Property Analyses" className="w-4 h-4" />;
    case "Schedule Insights":
      return <img src={insideschedule} alt="Schedule Insights" className="w-4 h-4" />;
    case "AI Questions":
      return <img src={aichat} alt="AI Questions" className="w-4 h-4" />;
    case "High Priority Alerts":
      return <img src={alert} alt="High Priority Alerts" className="w-4 h-4" />;
    default:
      return <img src={homedash} alt="Default" className="w-4 h-4" />;
  }
};

  return (
    <div className="flex flex-col  justify-between py-7  rounded-lg border border-[#DEE8FD80] bg-white p-4 shadow-[0px_4px_16px_rgba(169,184,200,0.15)] w-full h-[132px]">
      <div className="flex items-start justify-between px-2 ">
        <div>
          <div className="font-poppins font-semibold text-2xl leading-none">
            {value}
          </div>
          <div className="font-poppins font-normal text-[#696969] pt-[1px] text-sm leading-[19.5px]">
            {title}
          </div>
        </div>
        <div className="w-[35.38px] h-[35.38px] rounded-[9.58px] bg-[#DEE8FD80] flex items-center justify-center">
          {getIcon()}
        </div>
      </div>

      <div className="flex items-center gap-1 text-xs pl-2">
        <span className={`font-semibold flex items-center gap-[1px] ${colorClass}`}>
          <img
            src={changeDirection === "up" ? up : down}
            alt={changeDirection === "up" ? "Up arrow" : "Down arrow"}
            className="w-3 h-3 object-contain"
          />
          {change}
        </span>

        <span className="text-[#696969] font-poppins text-[12px] font-normal pl-1">since last month</span>
      </div>
    </div>
  );
};

export default StatCard;
