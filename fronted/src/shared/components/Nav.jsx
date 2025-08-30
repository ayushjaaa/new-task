import React from "react";
import 'remixicon/fonts/remixicon.css';


const Navbar = () => {

  const menuItems = [
    { key: "dashboard", label: "Dashboard" },
    { key: "roster", label: "Roster" },
    { key: "communications", label: "Communications" },
    { key: "crm", label: "CRM" }, 
    { key: "contracts", label: "Contracts" },
    { key: "settings", label: "Settings" },
    { key: "more", label: "More" },
  ];

  return (
    <nav className="w-full h-12 md:h-16 bg-white shadow-sm">
      <div className=" w-full max-w-8xl mx-auto px-5 bg-whit">
        <div className="flex justify-between items-center h-12">
         
          <div className="flex items-center space-x-[6]">
            <span className="text-2xl text-blue-600">#</span>
            <div className="leading-4">
              <h1 className="text-sm font-bold">ROSTER</h1>
              <p className="text-xs text-gray-500">GRID</p>
            </div>
          </div>

      
          <div className="hidden md:flex  items-center space-x-4 bg-gray-200 rounded-full px-4 py-0.6 h-9">
            {menuItems.map((item) => (
         <div className="flex justify-center align-middle">
       <i class="ri-arrow-drop-down-line"></i>
                 <button
                key={item.key}
                className={`px-3 py-[6px] rounded-full text-[10px] font-medium ${
                  item.key === "crm"
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                {item.label}
              </button>
         </div>
            ))}
          </div>
          <div className="md:hidden">
  <button className="text-gray-600 text-4xl">☰</button>
</div>

          <div className=" hidden md:flex items-center space-x-4">
            <button className="text-gray-600 hover:text-blue-600">
            <i class="ri-notification-3-line"></i>
            </button>
            <span className="text-gray-700 text-[14px] ">Michael</span>
            <div className="w-8 h-8 rounded-full bg-red-500 text-[15px] flex items-center justify-center text-white font-bold">
              M
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
