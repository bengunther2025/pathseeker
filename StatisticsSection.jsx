import React from 'react';

const StatisticsSection = () => {
  return (
    <div className="box-border flex gap-10 items-center justify-center px-[100px] py-0 w-full h-[300px]">
      {/* Card 1: 6-Year Graduation Rate */}
      <div className="flex-1 min-h-[300px] p-[30px] rounded-[16px] border border-[rgba(0,0,0,0.1)] bg-white flex flex-col justify-between cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#2663ae] hover:text-white group">
        <div className="flex flex-col items-start justify-center w-full">
          <h3 className="text-[22px] font-medium leading-[1.2] text-[#0a0909] group-hover:text-white font-['DM_Sans'] w-full" style={{ fontVariationSettings: "'opsz' 14" }}>
            6-Year Graduation Rate for Bachelor's Degrees
          </h3>
        </div>

        <div className="flex items-end justify-between w-full">
          <div className="flex flex-col gap-2.5 pr-5">
            <div className="text-[76px] font-medium leading-[1.2] tracking-[-3.04px] text-[#0a305f] group-hover:text-white font-['DM_Sans']" style={{ fontVariationSettings: "'opsz' 14" }}>
              62%
            </div>
            <div className="text-[16px] font-normal leading-[1.2] text-[#0a0909] group-hover:text-white font-['DM_Sans']" style={{ fontVariationSettings: "'opsz' 14" }}>
              6-Year Graduation Rate
            </div>
          </div>
          
          <div className="bg-[#2663ae] group-hover:bg-white rounded-full w-[50px] h-[50px] flex items-center justify-center transition-colors duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white group-hover:text-[#2663ae] transition-colors duration-300">
              <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Card 2: Students Change Majors */}
      <div className="flex-1 min-h-[300px] p-[30px] rounded-[16px] border border-[rgba(0,0,0,0.1)] bg-white flex flex-col justify-between cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#2663ae] hover:text-white group">
        <div className="flex flex-col items-start justify-center w-full">
          <h3 className="text-[22px] font-medium leading-[1.2] text-[#0a0909] group-hover:text-white font-['DM_Sans'] w-full" style={{ fontVariationSettings: "'opsz' 14" }}>
            Bachelor's Degree Students Change Majors at Least Once
          </h3>
        </div>

        <div className="flex items-end justify-between w-full">
          <div className="flex flex-col gap-2.5 pr-5">
            <div className="text-[76px] font-medium leading-[1.2] tracking-[-3.04px] text-[#0a305f] group-hover:text-white font-['DM_Sans']" style={{ fontVariationSettings: "'opsz' 14" }}>
              33%
            </div>
            <div className="text-[16px] font-normal leading-[1.2] text-[#0a0909] group-hover:text-white font-['Barlow']">
              of Students Change Majors
            </div>
          </div>
          
          <div className="bg-[#2663ae] group-hover:bg-white rounded-full w-[50px] h-[50px] flex items-center justify-center transition-colors duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white group-hover:text-[#2663ae] transition-colors duration-300">
              <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Card 3: Unrelated Career */}
      <div className="flex-1 min-h-[300px] p-[30px] rounded-[16px] border border-[rgba(0,0,0,0.1)] bg-white flex flex-col justify-between cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#2663ae] hover:text-white group">
        <div className="flex flex-col items-start justify-center w-full">
          <h3 className="text-[22px] font-medium leading-[1.2] text-[#0a0909] group-hover:text-white font-['DM_Sans'] w-full" style={{ fontVariationSettings: "'opsz' 14" }}>
            Bachelor's Degree Holders Say Their First Job is Unrelated to Their Major
          </h3>
        </div>

        <div className="flex items-end justify-between w-full">
          <div className="flex flex-col gap-2.5 pr-5">
            <div className="text-[76px] font-medium leading-[1.2] tracking-[-3.04px] text-[#0a305f] group-hover:text-white font-['DM_Sans']" style={{ fontVariationSettings: "'opsz' 14" }}>
              1 in 3
            </div>
            <div className="text-[16px] font-normal leading-[1.2] text-[#0a0909] group-hover:text-white font-['DM_Sans']" style={{ fontVariationSettings: "'opsz' 14" }}>
              Unrelated Career
            </div>
          </div>
          
          <div className="bg-[#2663ae] group-hover:bg-white rounded-full w-[50px] h-[50px] flex items-center justify-center transition-colors duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white group-hover:text-[#2663ae] transition-colors duration-300">
              <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsSection;