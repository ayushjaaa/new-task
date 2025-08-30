
import React, { useState } from "react";
import DealRow from "../DealRow/DealRow";
import 'remixicon/fonts/remixicon.css';


const DealSection = ({ stageName, totalBudget, deals }) => {
  const [open, setOpen] = useState(true);

  return (
    <div className=" mb-4 ">
  
    <div  className="w-full">
   <div className="flex justify-start align-middle items-center">
   <span  className="pointer-fine:"  onClick={() => setOpen(!open)}>{open ? <i class="ri-arrow-drop-up-line"></i> : <i class="ri-arrow-drop-down-line"></i>}</span>
    <div
        className={` flex gap-5 items-center w-full px-4 py-2 cursor-pointe rounded-lg  border border-gray-200 ${ stageName === "Negotiating" ? "bg-[#F3F6FE]" : "bg-[#F9F2FE]"}`}
     
      >
        <span className="text-[12px]   text-gray-800">
          {stageName}  
        </span>
        <button className="px-2  font-[6px] py-1 bg-white   rounded-full text-sm text-[9px]">
    {deals.length}
            </button>
            <button className="px-2  font-[6px] py-2 bg-white   rounded-full text-sm text-[9px]" > ${totalBudget.toLocaleString()}</button>
      </div>

   </div>
    </div>
   
      {open && (
        <div>
    
          <div className="grid grid-cols-4 px-4 py-2  bg-white text-gray-600 text-[10px] font-medium ">
            <span>Client</span>
            <span>Deal Name</span>
            <span>Deal Budget</span>
            <span>Assignee</span>
          </div>

          {deals.map((deal) => (
            <DealRow
              key={deal.id}
              client={deal.client}
              dealName={deal.dealName}
              budget={deal.budget}
              assignee={deal.assignee}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default DealSection;
