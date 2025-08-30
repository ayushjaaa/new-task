
import React, { useState } from "react";
import { dummyDeals } from "../data/dummyDeals";
import DealSection from "../components/DealSection/DealSection";

const DealsPage = () => {
  const [deals, setdeals] = useState(structuredClone(dummyDeals))
  const [seach, setseach] = useState("")
  const [startDate, setstartDate] = useState("")
  const [endDate, setendDate] = useState("")

  const onChnageHadler =(e)=>{
    e.target.value
    console.log(e.target.value)
    setseach(e.target.value)
  }
  


  const onChnagesStart =(e)=>{
    e.target.value
    console.log(e.target.value)
    setstartDate(e.target.value)
  }


  const onChnageEnd =(e)=>{
    e.target.value
    console.log(e.target.value)
    setendDate(e.target.value)
  }
  let data = structuredClone(deals);

if (seach.trim() !== "") {
  const d = data.filter((elem) =>
    elem.stage.toLowerCase().includes(seach.toLowerCase())
  );
  data = d;
  console.log(data)
}


if (startDate || endDate) {
  data = data
    .map((section) => {
      const filteredDeals = section.deals.filter((deal) => {
        const matchesStart = startDate ? new Date(deal.date) >= new Date(startDate) : true;
        const matchesEnd = endDate ? new Date(deal.date) <= new Date(endDate) : true;
        return matchesStart && matchesEnd;
      });
      return { ...section, deals: filteredDeals };
    })
    .filter((section) => section.deals.length > 0); 
}



  


  
  return (
    <div >

      <div className="p-6 w-full bg-gradient-to-r rounded-2xl bg-[#EDF2FD] min-h-screen">

        <div className="flex items-center justify-between  flex-wrap gap-12">
          <div className="w-[35%]  bg-white   rounded-br-sm  rounded-tr-xl px-4 pt-1">
            <div className="flex gap-3  ">
              <button className="px-4 w-[150px] text-left py-2 bg-white shadow  rounded-lg text-[10px]">
                My Deals
              </button>
              <button className="px-4 w-[100px] py-2 bg-white  shadow rounded-lg text-[10px] text-sm">
                All Clients
              </button>
            </div>
          </div>

          <div className="w-[35%]  bg-white   rounded-tl-sm flex justify-center rounded-tr-xl px-4 pt-1">
            <div className="flex gap-3  ">
           
              <button className="px-4 w-[100px] py-2 bg-white  text-red-600 rounded-lg text-[10px] text-sm">
              <i class="ri-close-line"></i> cancel
              </button>
            </div>
          </div>
        </div>


        <div className="flex items-center justify-between  bg-white p-4 shadow pr-96">
          <div className="w-[50%] flex ">
            <div className="flex gap-6 text-[10px] font-medium text-gray-600 ">
              <span >Pipeline</span>
              <span>List1</span>
            </div>

            <div className="text-gray-700 text-[10px]">
              Total Deals: {dummyDeals.reduce((acc, s) => acc + s.deals.length, 0)} |
              Total Revenue: $
              {dummyDeals
                .reduce((acc, s) => acc + s.totalBudget, 0)
                .toLocaleString()}
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <input
              type="text"
              value={seach}

              onChange={(e)=>onChnageHadler(e)}
              placeholder="Search..."
              className="px-3 py-1 border border-gray-100 rounded-lg text-[8px]"
            />
            <input type="date" value={startDate} onChange={(e)=>onChnagesStart(e)} className="px-2 py-1  border-gray-100  border rounded-lg text-[8px]" />
            <input type="date" value={endDate} onChange={(e)=>onChnageEnd(e)} placeholder="To: dd/mm/yy" className="px-2 py-1  border-gray-100  border rounded-lg text-[8px]" />
            <label className="flex items-center gap-1 text-[8px]">
              <input type="checkbox" /> Active Deals
            </label>
          </div>

        </div>

 
      <div  className="bg-white">
      {data.length >0 && data.map((section, idx) => (
          <DealSection
            key={idx}
            stageName={section.stage}
            totalBudget={section.totalBudget}
            deals={section.deals}
          />
        ))}
      </div>
      </div>
    </div>
  );
};

export default DealsPage;
