
import React from "react";
import Profoiller from "../Profoiller/Profoiller";

const DealRow = ({ client, dealName, budget, assignee }) => {
  return (
    <div className="grid grid-cols-4 items-center px-4 bg-white py-2 text-[10px] text-gray-700">
  
      <Profoiller initials={client.initials} ></Profoiller>

      
      <span>{dealName}</span>

     
      
      <span className="font-medium">${budget.toLocaleString()}</span>

   
    </div>
  );
};

export default DealRow;
