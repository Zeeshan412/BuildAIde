import { Calendar } from "lucide-react";
import delay from "../../../assets/svg/delay.svg"
import optimize from "../../../assets/svg/optimize.svg"

const ScheduleTab = () => {
  return (
    <div className="w-full max-w-[1092px] bg-white rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <Calendar size={24} className="text-[#1D3679]" />
        <h2 className="font-poppins font-semibold text-[20px] leading-[28px] text-[#2A2A2A]">
          Upcoming Schedules
        </h2>
      </div>
      <p className="font-poppins font-normal pt-2 text-[16px] leading-[20px] text-[#696969] mb-6">
        Stay on top of your important project milestones
      </p>

      {/* Card 1 */}
      <div className="w-full bg-white border border-[#DEE8FD80] rounded-[10px] p-4 mb-4 flex justify-between items-start">
        <div>
          <p className="font-poppins font-medium text-[16px] leading-[24px] text-[#2A2A2A]">
            Foundation Inspection
          </p>
          <p className="font-poppins text-[14px] leading-[20px] text-[#696969] mt-1">
            08/15/2024 &nbsp; 10:00 AM
          </p>
          <ul className="mt-3 space-y-1 list-disc list-inside font-poppins font-normal text-[14px] leading-[20px] text-[#696969]">
            <li>Ensure the concrete has fully cured before proceeding</li>
            <li>Double-check contractor availability</li>
            <li>Prepare inspection documents</li>
          </ul>
        </div>
        <span className="bg-[#F038001A]  text-[#F03800] text-xs font-medium px-3 py-2 rounded-full flex items-center gap-1 h-fit">
          <img src={delay} className="w-3" alt="" />
          <span className="">
            Delay
            </span> 
        </span>
      </div>

      {/* Card 2 */}
      <div className="w-full bg-white border border-[#DEE8FD80] rounded-[10px] p-4 flex justify-between items-start">
        <div>
          <p className="font-poppins font-medium text-[16px] leading-[24px] text-[#2A2A2A]">
            Roof Installation
          </p>
          <p className="font-poppins text-[14px] leading-[20px] text-[#696969] mt-1">
            08/20/2024 &nbsp; 8:00 AM
          </p>
          <ul className="mt-3 space-y-1 list-disc list-inside font-poppins font-normal text-[14px] leading-[20px] text-[#696969]">
            <li>Verify weather conditions</li>
            <li>Ensure safety protocols are followed</li>
            <li>Confirm material delivery</li>
          </ul>
        </div>
        <span className="bg-[#0587291A] text-[#DE9A00] text-xs font-medium px-3 py-2 rounded-full flex items-center gap-1 h-fit">
          <img src={optimize} alt="" />
          <span className="text-[#058729]">

          Optimization
          </span>
        </span>
      </div>
    </div>
  );
};

export default ScheduleTab;
