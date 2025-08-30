import React from "react";
import client from "../../assets/client-cover.png"
const HeroSection = () => {
  return (
    <section className="w-full h-fit md:h-[52%] p-0 flex flex-col md:flex-row items-center justify-between bg-gradient-to-b from-[#FCFCFC] to-[#E5EDFF] px-6 md:px-2 py-3">
    
      <div className="flex-1 text-center md:text-left space-y-3">
        <p className="text-gray-600 text-xl md:text-[8px] ">Welcome!</p>
        <h1 className="text-2xl md:text-4xl font-medium  leading-tight text-gray-800">
          Manage your{" "}
          <span className="text-blue-600">Deals</span>
        </h1>
        <button className="bg-blue-600 mt-4 text-2xl md:text-[9px] text-white px-2 py-2 rounded-sm shadow hover:bg-blue-700 transition">
          Get Started
        </button>
      </div>


      <div className="flex-1 mt-6 md:mt-0  md:pr-30  flex justify-center">
        <img
          src={client}
          alt="Team Illustration"
          className="w-full max-w-md rounded-2xl  object-contain"
        />
      </div>
    </section>
  );
};

export default HeroSection;
