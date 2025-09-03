import React, { useState } from 'react';

const ResponsiveLandingPage = () => {
  const [openFAQ, setOpenFAQ] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="font-['DM_Sans'] text-[#111111] overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[928px] lg:min-h-[928px] md:min-h-[700px] sm:min-h-[600px] bg-gradient-to-br from-[#2663ae] to-[#48a1d9] overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute w-[800px] h-[800px] lg:w-[800px] lg:h-[800px] md:w-[600px] md:h-[600px] sm:w-[400px] sm:h-[400px] bg-white/10 rounded-full -left-[152px] lg:-left-[152px] md:-left-[100px] sm:-left-[50px] top-[136px] lg:top-[136px] md:top-[100px] sm:top-[50px]"></div>
          <div className="absolute w-[935px] h-[935px] lg:w-[935px] lg:h-[935px] md:w-[700px] md:h-[700px] sm:w-[500px] sm:h-[500px] bg-white/10 rounded-full right-[-128px] lg:right-[-128px] md:right-[-100px] sm:right-[-50px] -top-[175px] lg:-top-[175px] md:-top-[100px] sm:-top-[50px]"></div>
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-[50px] lg:px-[50px] md:px-[30px] sm:px-[20px] py-[48px] lg:py-[48px] md:py-[30px] sm:py-[20px]">
          <div className="flex items-center gap-[12px]">
            <div className="w-[48px] h-[48px] lg:w-[48px] lg:h-[48px] md:w-[40px] md:h-[40px] sm:w-[32px] sm:h-[32px] bg-white rounded-full"></div>
            <span className="text-white text-[29px] lg:text-[29px] md:text-[24px] sm:text-[20px] font-bold">LOGO</span>
          </div>
          <div className="hidden md:flex items-center gap-[20px]">
            <button className="text-white text-[14px] font-medium px-[20px] py-[16px]">Sign In</button>
            <button className="bg-white text-[#2663ae] text-[14px] font-medium px-[24px] py-[16px] rounded-[8px] hover:bg-gray-100 transition-colors">Get Started</button>
          </div>
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-[100px] left-0 right-0 bg-[#2663ae] z-20 p-[20px]">
            <div className="flex flex-col gap-[16px]">
              <button className="text-white text-[16px] font-medium py-[12px] text-left">Sign In</button>
              <button className="bg-white text-[#2663ae] text-[16px] font-medium py-[12px] px-[20px] rounded-[8px]">Get Started</button>
            </div>
          </div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 px-[100px] lg:px-[100px] md:px-[50px] sm:px-[20px] mt-[50px] lg:mt-[50px] md:mt-[30px] sm:mt-[20px]">
          <div className="max-w-[1080px] mx-auto text-center">
            <h1 className="text-white text-[24px] lg:text-[24px] md:text-[20px] sm:text-[18px] font-medium mb-[36px] lg:mb-[36px] md:mb-[24px] sm:mb-[16px] tracking-[0px]" style={{ fontVariationSettings: "'opsz' 14" }}>
              Pathseeker
            </h1>
            <h2 className="text-white text-[64px] lg:text-[64px] md:text-[48px] sm:text-[32px] font-bold leading-[1.2] mb-[54px] lg:mb-[54px] md:mb-[36px] sm:mb-[24px] tracking-[-1.28px] lg:tracking-[-1.28px] md:tracking-[-0.96px] sm:tracking-[-0.64px] max-w-[1080px]">
              Empowering Students to Choose Their Future with Confidence
            </h2>
            
            {/* CTA Buttons */}
            <div className="flex items-center justify-center gap-[20px] lg:gap-[20px] md:gap-[16px] sm:gap-[12px] mb-[60px] lg:mb-[60px] md:mb-[40px] sm:mb-[30px] flex-wrap">
              <button className="bg-white text-[#2663ae] text-[16px] lg:text-[16px] md:text-[14px] sm:text-[14px] font-medium px-[32px] lg:px-[32px] md:px-[24px] sm:px-[20px] py-[16px] lg:py-[16px] md:py-[12px] sm:py-[10px] rounded-[8px] hover:bg-gray-100 transition-colors">
                Get Started
              </button>
              <button className="border-2 border-white text-white text-[16px] lg:text-[16px] md:text-[14px] sm:text-[14px] font-medium px-[32px] lg:px-[32px] md:px-[24px] sm:px-[20px] py-[16px] lg:py-[16px] md:py-[12px] sm:py-[10px] rounded-[8px] hover:bg-white/10 transition-colors">
                Request A Demo
              </button>
            </div>
          </div>

          {/* Hero Images */}
          <div className="flex lg:flex-row md:flex-row sm:flex-col gap-[40px] lg:gap-[40px] md:gap-[24px] sm:gap-[16px] max-w-[1240px] mx-auto">
            <div className="flex-1 h-[440px] lg:h-[440px] md:h-[300px] sm:h-[250px] bg-gray-200 rounded-[16px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600 text-[18px] lg:text-[18px] md:text-[16px] sm:text-[14px]">
                Feature Preview 1
              </div>
            </div>
            <div className="w-[500px] lg:w-[500px] md:w-[400px] sm:w-full h-[440px] lg:h-[440px] md:h-[300px] sm:h-[250px] bg-gray-200 rounded-[16px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600 text-[18px] lg:text-[18px] md:text-[16px] sm:text-[14px]">
                Feature Preview 2
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-[120px] lg:py-[120px] md:py-[80px] sm:py-[60px] bg-white">
        <div className="max-w-[1240px] mx-auto px-[100px] lg:px-[100px] md:px-[50px] sm:px-[20px]">
          <div className="flex lg:flex-row md:flex-col sm:flex-col gap-[80px] lg:gap-[80px] md:gap-[40px] sm:gap-[30px] items-center">
            <div className="w-[580px] lg:w-[580px] md:w-full sm:w-full h-[620px] lg:h-[620px] md:h-[400px] sm:h-[300px] bg-gray-200 rounded-[16px] overflow-hidden lg:order-1 md:order-2 sm:order-2">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600 text-[18px] lg:text-[18px] md:text-[16px] sm:text-[14px]">
                Challenge Image
              </div>
            </div>
            <div className="flex-1 lg:order-2 md:order-1 sm:order-1">
              <div className="mb-[46px] lg:mb-[46px] md:mb-[32px] sm:mb-[24px]">
                <h3 className="text-[17px] lg:text-[17px] md:text-[15px] sm:text-[14px] font-medium text-[#2663ae] mb-[12px]">The Challenge</h3>
                <h2 className="text-[44px] lg:text-[44px] md:text-[36px] sm:text-[28px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] lg:tracking-[-0.88px] md:tracking-[-0.72px] sm:tracking-[-0.56px]">
                  Choosing a College Major and Potential Career Path
                </h2>
              </div>
              <div className="space-y-[24px] lg:space-y-[24px] md:space-y-[20px] sm:space-y-[16px]">
                <div className="flex items-start gap-[16px]">
                  <div className="w-[8px] h-[8px] bg-[#2663ae] rounded-full mt-[8px] flex-shrink-0"></div>
                  <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                    Many students choose majors without adequate self reflection.
                  </p>
                </div>
                <div className="flex items-start gap-[16px]">
                  <div className="w-[8px] h-[8px] bg-[#2663ae] rounded-full mt-[8px] flex-shrink-0"></div>
                  <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                    External influences overshadow personal strengths and interests.
                  </p>
                </div>
                <div className="flex items-start gap-[16px]">
                  <div className="w-[8px] h-[8px] bg-[#2663ae] rounded-full mt-[8px] flex-shrink-0"></div>
                  <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                    Missing knowledge on how majors map to career success factors, contingent upon unique traits, talents and mindsets.
                  </p>
                </div>
                <div className="flex items-start gap-[16px]">
                  <div className="w-[8px] h-[8px] bg-[#2663ae] rounded-full mt-[8px] flex-shrink-0"></div>
                  <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                    These insight shortages can lead to choosing paths that do not fit, yielding misalignment and dissatisfaction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-0 bg-white">
        <div className="box-border flex lg:flex-row md:flex-row sm:flex-col gap-10 lg:gap-10 md:gap-6 sm:gap-4 items-center justify-center px-[100px] lg:px-[100px] md:px-[50px] sm:px-[20px] py-0 w-full h-auto lg:h-[300px] md:h-auto sm:h-auto">
          {/* Card 1: 6-Year Graduation Rate */}
          <div className="flex-1 lg:flex-1 md:flex-1 sm:w-full min-h-[300px] lg:min-h-[300px] md:min-h-[280px] sm:min-h-[250px] p-[30px] lg:p-[30px] md:p-[24px] sm:p-[20px] rounded-[16px] border border-[rgba(0,0,0,0.1)] bg-white flex flex-col justify-between cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#2663ae] hover:text-white group">
            <div className="flex flex-col items-start justify-center w-full">
              <h3 className="text-[22px] lg:text-[22px] md:text-[20px] sm:text-[18px] font-medium leading-[1.2] text-[#0a0909] group-hover:text-white font-['DM_Sans'] w-full" style={{ fontVariationSettings: "'opsz' 14" }}>
                6-Year Graduation Rate for Bachelor's Degrees
              </h3>
            </div>
            <div className="flex items-end justify-between w-full">
              <div className="flex flex-col gap-2.5 pr-5">
                <div className="text-[76px] lg:text-[76px] md:text-[64px] sm:text-[48px] font-medium leading-[1.2] tracking-[-3.04px] lg:tracking-[-3.04px] md:tracking-[-2.56px] sm:tracking-[-1.92px] text-[#0a305f] group-hover:text-white font-['DM_Sans']" style={{ fontVariationSettings: "'opsz' 14" }}>
                  62%
                </div>
                <div className="text-[16px] lg:text-[16px] md:text-[14px] sm:text-[12px] font-normal leading-[1.2] text-[#0a0909] group-hover:text-white font-['DM_Sans']" style={{ fontVariationSettings: "'opsz' 14" }}>
                  6-Year Graduation Rate
                </div>
              </div>
              <div className="bg-[#2663ae] group-hover:bg-white rounded-full w-[50px] h-[50px] lg:w-[50px] lg:h-[50px] md:w-[45px] md:h-[45px] sm:w-[40px] sm:h-[40px] flex items-center justify-center transition-colors duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white group-hover:text-[#2663ae] transition-colors duration-300 lg:w-6 lg:h-6 md:w-5 md:h-5 sm:w-4 sm:h-4">
                  <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Card 2: Students Change Majors */}
          <div className="flex-1 lg:flex-1 md:flex-1 sm:w-full min-h-[300px] lg:min-h-[300px] md:min-h-[280px] sm:min-h-[250px] p-[30px] lg:p-[30px] md:p-[24px] sm:p-[20px] rounded-[16px] border border-[rgba(0,0,0,0.1)] bg-white flex flex-col justify-between cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#2663ae] hover:text-white group">
            <div className="flex flex-col items-start justify-center w-full">
              <h3 className="text-[22px] lg:text-[22px] md:text-[20px] sm:text-[18px] font-medium leading-[1.2] text-[#0a0909] group-hover:text-white font-['DM_Sans'] w-full" style={{ fontVariationSettings: "'opsz' 14" }}>
                Bachelor's Degree Students Change Majors at Least Once
              </h3>
            </div>
            <div className="flex items-end justify-between w-full">
              <div className="flex flex-col gap-2.5 pr-5">
                <div className="text-[76px] lg:text-[76px] md:text-[64px] sm:text-[48px] font-medium leading-[1.2] tracking-[-3.04px] lg:tracking-[-3.04px] md:tracking-[-2.56px] sm:tracking-[-1.92px] text-[#0a305f] group-hover:text-white font-['DM_Sans']" style={{ fontVariationSettings: "'opsz' 14" }}>
                  33%
                </div>
                <div className="text-[16px] lg:text-[16px] md:text-[14px] sm:text-[12px] font-normal leading-[1.2] text-[#0a0909] group-hover:text-white font-['Barlow']">
                  of Students Change Majors
                </div>
              </div>
              <div className="bg-[#2663ae] group-hover:bg-white rounded-full w-[50px] h-[50px] lg:w-[50px] lg:h-[50px] md:w-[45px] md:h-[45px] sm:w-[40px] sm:h-[40px] flex items-center justify-center transition-colors duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white group-hover:text-[#2663ae] transition-colors duration-300 lg:w-6 lg:h-6 md:w-5 md:h-5 sm:w-4 sm:h-4">
                  <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Card 3: Unrelated Career */}
          <div className="flex-1 lg:flex-1 md:flex-1 sm:w-full min-h-[300px] lg:min-h-[300px] md:min-h-[280px] sm:min-h-[250px] p-[30px] lg:p-[30px] md:p-[24px] sm:p-[20px] rounded-[16px] border border-[rgba(0,0,0,0.1)] bg-white flex flex-col justify-between cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#2663ae] hover:text-white group">
            <div className="flex flex-col items-start justify-center w-full">
              <h3 className="text-[22px] lg:text-[22px] md:text-[20px] sm:text-[18px] font-medium leading-[1.2] text-[#0a0909] group-hover:text-white font-['DM_Sans'] w-full" style={{ fontVariationSettings: "'opsz' 14" }}>
                Bachelor's Degree Holders Say Their First Job is Unrelated to Their Major
              </h3>
            </div>
            <div className="flex items-end justify-between w-full">
              <div className="flex flex-col gap-2.5 pr-5">
                <div className="text-[76px] lg:text-[76px] md:text-[64px] sm:text-[48px] font-medium leading-[1.2] tracking-[-3.04px] lg:tracking-[-3.04px] md:tracking-[-2.56px] sm:tracking-[-1.92px] text-[#0a305f] group-hover:text-white font-['DM_Sans']" style={{ fontVariationSettings: "'opsz' 14" }}>
                  1 in 3
                </div>
                <div className="text-[16px] lg:text-[16px] md:text-[14px] sm:text-[12px] font-normal leading-[1.2] text-[#0a0909] group-hover:text-white font-['DM_Sans']" style={{ fontVariationSettings: "'opsz' 14" }}>
                  Unrelated Career
                </div>
              </div>
              <div className="bg-[#2663ae] group-hover:bg-white rounded-full w-[50px] h-[50px] lg:w-[50px] lg:h-[50px] md:w-[45px] md:h-[45px] sm:w-[40px] sm:h-[40px] flex items-center justify-center transition-colors duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white group-hover:text-[#2663ae] transition-colors duration-300 lg:w-6 lg:h-6 md:w-5 md:h-5 sm:w-4 sm:h-4">
                  <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pathseeker Experience Section */}
      <section className="py-[120px] lg:py-[120px] md:py-[80px] sm:py-[60px] bg-white">
        <div className="max-w-[1240px] mx-auto px-[100px] lg:px-[100px] md:px-[50px] sm:px-[20px]">
          {/* Section Header */}
          <div className="text-center mb-[80px] lg:mb-[80px] md:mb-[60px] sm:mb-[40px]">
            <h2 className="text-[44px] lg:text-[44px] md:text-[36px] sm:text-[28px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] lg:tracking-[-0.88px] md:tracking-[-0.72px] sm:tracking-[-0.56px] mb-[24px]">
              Pathseeker – Your Journey to a Fitting Future
            </h2>
            <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#666666] max-w-[863px] mx-auto">
              Timely and objective knowledge on how to match unique traits and interests to fitting careers
            </p>
          </div>

          {/* Feature Icons */}
          <div className="flex lg:flex-row md:flex-row sm:flex-col gap-[32px] lg:gap-[32px] md:gap-[24px] sm:gap-[20px] mb-[48px] lg:mb-[48px] md:mb-[40px] sm:mb-[32px]">
            <div className="flex-1 text-center">
              <div className="w-[80px] h-[80px] lg:w-[80px] lg:h-[80px] md:w-[70px] md:h-[70px] sm:w-[60px] sm:h-[60px] bg-[#90d2dc] rounded-[16px] mx-auto mb-[24px] lg:mb-[24px] md:mb-[20px] sm:mb-[16px] flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] lg:w-10 lg:h-10 md:w-8 md:h-8 sm:w-7 sm:h-7">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                Supports informed, confident, future-ready decisions.
              </p>
            </div>
            <div className="flex-1 text-center">
              <div className="w-[80px] h-[80px] lg:w-[80px] lg:h-[80px] md:w-[70px] md:h-[70px] sm:w-[60px] sm:h-[60px] bg-[#90d2dc] rounded-[16px] mx-auto mb-[24px] lg:mb-[24px] md:mb-[20px] sm:mb-[16px] flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] lg:w-10 lg:h-10 md:w-8 md:h-8 sm:w-7 sm:h-7">
                  <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2"/>
                  <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                Structured guidance for students to shape a future that fits.
              </p>
            </div>
            <div className="flex-1 text-center">
              <div className="w-[80px] h-[80px] lg:w-[80px] lg:h-[80px] md:w-[70px] md:h-[70px] sm:w-[60px] sm:h-[60px] bg-[#90d2dc] rounded-[16px] mx-auto mb-[24px] lg:mb-[24px] md:mb-[20px] sm:mb-[16px] flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] lg:w-10 lg:h-10 md:w-8 md:h-8 sm:w-7 sm:h-7">
                  <path d="M14 9V5a3 3 0 0 0-6 0v4" stroke="currentColor" strokeWidth="2"/>
                  <rect x="6" y="9" width="12" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                Roadmap for self discovery and career exploration.
              </p>
            </div>
            <div className="flex-1 text-center">
              <div className="w-[80px] h-[80px] lg:w-[80px] lg:h-[80px] md:w-[70px] md:h-[70px] sm:w-[60px] sm:h-[60px] bg-[#90d2dc] rounded-[16px] mx-auto mb-[24px] lg:mb-[24px] md:mb-[20px] sm:mb-[16px] flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] lg:w-10 lg:h-10 md:w-8 md:h-8 sm:w-7 sm:h-7">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="m9 9 5 5m0-5-5 5" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                Student-centered exploration platform.
              </p>
            </div>
          </div>

          <div className="text-center">
            <button className="bg-[#2663ae] text-white text-[16px] lg:text-[16px] md:text-[14px] sm:text-[14px] font-medium px-[32px] lg:px-[32px] md:px-[24px] sm:px-[20px] py-[16px] lg:py-[16px] md:py-[12px] sm:py-[10px] rounded-[8px] hover:bg-[#1e4f8c] transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* Experience Features */}
      <section className="py-[120px] lg:py-[120px] md:py-[80px] sm:py-[60px] bg-[#f8f9fa]">
        <div className="max-w-[1240px] mx-auto px-[100px] lg:px-[100px] md:px-[50px] sm:px-[20px]">
          <div className="text-center mb-[80px] lg:mb-[80px] md:mb-[60px] sm:mb-[40px]">
            <h2 className="text-[44px] lg:text-[44px] md:text-[36px] sm:text-[28px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] lg:tracking-[-0.88px] md:tracking-[-0.72px] sm:tracking-[-0.56px] mb-[24px]">
              The Pathseeker Experience
            </h2>
            <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#666666] max-w-[880px] mx-auto">
              Helping students discover and pursue paths where their talents, values and interests truly align.
            </p>
          </div>

          {/* Feature 1: Explore You */}
          <div className="flex lg:flex-row md:flex-col sm:flex-col gap-[64px] lg:gap-[64px] md:gap-[40px] sm:gap-[30px] items-center mb-[120px] lg:mb-[120px] md:mb-[80px] sm:mb-[60px]">
            <div className="flex-1 lg:order-1 md:order-1 sm:order-1">
              <div className="w-[88px] h-[88px] lg:w-[88px] lg:h-[88px] md:w-[72px] md:h-[72px] sm:w-[60px] sm:h-[60px] bg-[#90d2dc] rounded-[16px] mb-[24px] flex items-center justify-center">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] lg:w-11 lg:h-11 md:w-9 md:h-9 sm:w-7 sm:h-7">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-[44px] lg:text-[44px] md:text-[36px] sm:text-[28px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] lg:tracking-[-0.88px] md:tracking-[-0.72px] sm:tracking-[-0.56px] mb-[32px] lg:mb-[32px] md:mb-[24px] sm:mb-[20px]">
                Explore You
              </h3>
              <div className="space-y-[24px] lg:space-y-[24px] md:space-y-[20px] sm:space-y-[16px]">
                <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                  Uncover your unique interests, traits and talent through interactive discovery tools.
                </p>
                <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                  Enables Self-discovery – unique you Uncovers strengths, interests and opportunities for growth.
                </p>
              </div>
            </div>
            <div className="w-[640px] lg:w-[640px] md:w-full sm:w-full h-[430px] lg:h-[430px] md:h-[350px] sm:h-[250px] bg-gray-200 rounded-[16px] overflow-hidden lg:order-2 md:order-2 sm:order-2">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600 text-[18px] lg:text-[18px] md:text-[16px] sm:text-[14px]">
                Explore You Interface
              </div>
            </div>
          </div>

          {/* Feature 2: Explore Professions */}
          <div className="flex lg:flex-row md:flex-col sm:flex-col gap-[64px] lg:gap-[64px] md:gap-[40px] sm:gap-[30px] items-center mb-[120px] lg:mb-[120px] md:mb-[80px] sm:mb-[60px]">
            <div className="w-[640px] lg:w-[640px] md:w-full sm:w-full h-[430px] lg:h-[430px] md:h-[350px] sm:h-[250px] bg-gray-200 rounded-[16px] overflow-hidden lg:order-1 md:order-2 sm:order-2">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600 text-[18px] lg:text-[18px] md:text-[16px] sm:text-[14px]">
                Explore Professions Interface
              </div>
            </div>
            <div className="flex-1 lg:order-2 md:order-1 sm:order-1">
              <div className="w-[88px] h-[88px] lg:w-[88px] lg:h-[88px] md:w-[72px] md:h-[72px] sm:w-[60px] sm:h-[60px] bg-[#90d2dc] rounded-[16px] mb-[24px] flex items-center justify-center">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] lg:w-11 lg:h-11 md:w-9 md:h-9 sm:w-7 sm:h-7">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                  <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-[44px] lg:text-[44px] md:text-[36px] sm:text-[28px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] lg:tracking-[-0.88px] md:tracking-[-0.72px] sm:tracking-[-0.56px] mb-[32px] lg:mb-[32px] md:mb-[24px] sm:mb-[20px]">
                Explore Professions
              </h3>
              <div className="space-y-[24px] lg:space-y-[24px] md:space-y-[20px] sm:space-y-[16px]">
                <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                  Match your strengths to real-world careers.
                </p>
                <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                  Links you with majors – careers. Provides insights into career expectations & paths.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 3: Explore More */}
          <div className="flex lg:flex-row md:flex-col sm:flex-col gap-[64px] lg:gap-[64px] md:gap-[40px] sm:gap-[30px] items-center">
            <div className="flex-1 lg:order-1 md:order-1 sm:order-1">
              <div className="w-[88px] h-[88px] lg:w-[88px] lg:h-[88px] md:w-[72px] md:h-[72px] sm:w-[60px] sm:h-[60px] bg-[#90d2dc] rounded-[16px] mb-[24px] flex items-center justify-center">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] lg:w-11 lg:h-11 md:w-9 md:h-9 sm:w-7 sm:h-7">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2"/>
                  <path d="m2 17 10 5 10-5" stroke="currentColor" strokeWidth="2"/>
                  <path d="m2 12 10 5 10-5" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-[44px] lg:text-[44px] md:text-[36px] sm:text-[28px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] lg:tracking-[-0.88px] md:tracking-[-0.72px] sm:tracking-[-0.56px] mb-[32px] lg:mb-[32px] md:mb-[24px] sm:mb-[20px]">
                Explore More
              </h3>
              <div className="space-y-[24px] lg:space-y-[24px] md:space-y-[20px] sm:space-y-[16px]">
                <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                  Cultivate career-essential life skills.
                </p>
                <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                  Empowers DIY learning. Fosters specific career skill growth.
                </p>
              </div>
            </div>
            <div className="w-[640px] lg:w-[640px] md:w-full sm:w-full h-[430px] lg:h-[430px] md:h-[350px] sm:h-[250px] bg-gray-200 rounded-[16px] overflow-hidden lg:order-2 md:order-2 sm:order-2">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600 text-[18px] lg:text-[18px] md:text-[16px] sm:text-[14px]">
                Explore More Interface
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Request Section */}
      <section className="py-[120px] lg:py-[120px] md:py-[80px] sm:py-[60px] bg-gradient-to-br from-[#2663ae] to-[#48a1d9] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>

        <div className="relative z-10 max-w-[1240px] mx-auto px-[100px] lg:px-[100px] md:px-[50px] sm:px-[20px]">
          <div className="text-center mb-[72px] lg:mb-[72px] md:mb-[48px] sm:mb-[36px]">
            <h2 className="text-white text-[44px] lg:text-[44px] md:text-[36px] sm:text-[28px] font-bold leading-[1.2] tracking-[-0.88px] lg:tracking-[-0.88px] md:tracking-[-0.72px] sm:tracking-[-0.56px] mb-[24px] max-w-[421px] lg:max-w-[421px] md:max-w-[350px] sm:max-w-[280px] mx-auto">
              Request A Full Demo
            </h2>
            <p className="text-white text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] max-w-[960px] lg:max-w-[960px] md:max-w-[700px] sm:max-w-[100%] mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.
            </p>
          </div>
          
          <div className="w-full h-[688px] lg:h-[688px] md:h-[400px] sm:h-[300px] bg-white/10 rounded-[16px] flex items-center justify-center text-white text-xl lg:text-xl md:text-lg sm:text-base">
            Demo Video Placeholder
          </div>
        </div>
      </section>

      {/* Educator Opportunity Section */}
      <section className="py-[120px] lg:py-[120px] md:py-[80px] sm:py-[60px] bg-white">
        <div className="max-w-[1240px] mx-auto px-[100px] lg:px-[100px] md:px-[50px] sm:px-[20px]">
          <div className="flex lg:flex-row md:flex-col sm:flex-col gap-[80px] lg:gap-[80px] md:gap-[40px] sm:gap-[30px] items-center">
            <div className="flex-1 lg:order-1 md:order-1 sm:order-1">
              <div className="mb-[46px] lg:mb-[46px] md:mb-[32px] sm:mb-[24px]">
                <h2 className="text-[44px] lg:text-[44px] md:text-[36px] sm:text-[28px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] lg:tracking-[-0.88px] md:tracking-[-0.72px] sm:tracking-[-0.56px] mb-[24px]">
                  The Opportunity for Educators
                </h2>
                <p className="text-[24px] lg:text-[24px] md:text-[20px] sm:text-[18px] leading-[1] text-[#111111]">
                  Enabling students to make confident, informed decisions
                </p>
              </div>
              <div className="space-y-[24px] lg:space-y-[24px] md:space-y-[20px] sm:space-y-[16px]">
                <div className="flex items-start gap-[20px] lg:gap-[20px] md:gap-[16px] sm:gap-[12px] p-[24px] lg:p-[24px] md:p-[20px] sm:p-[16px] bg-[#f8f9fa] rounded-[12px] border-l-4 border-[#90d2dc]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] flex-shrink-0 lg:w-12 lg:h-12 md:w-10 md:h-10 sm:w-8 sm:h-8">
                    <path d="M2 3h6v18H2z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M22 3h-6v18h6z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M10 3h4v18h-4z" stroke="currentColor" strokeWidth="2"/>
                    <path d="m9 9 3-3 3 3" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                    Help students connect strengths, interests, and values to career paths
                  </p>
                </div>
                <div className="flex items-start gap-[20px] lg:gap-[20px] md:gap-[16px] sm:gap-[12px] p-[24px] lg:p-[24px] md:p-[20px] sm:p-[16px] bg-[#f8f9fa] rounded-[12px] border-l-4 border-[#90d2dc]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] flex-shrink-0 lg:w-12 lg:h-12 md:w-10 md:h-10 sm:w-8 sm:h-8">
                    <path d="M2 3h6v18H2z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M22 3h-6v18h6z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M10 3h4v18h-4z" stroke="currentColor" strokeWidth="2"/>
                    <path d="m9 9 3-3 3 3" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                    Help students connect strengths, interests, and values to career paths
                  </p>
                </div>
                <div className="flex items-start gap-[20px] lg:gap-[20px] md:gap-[16px] sm:gap-[12px] p-[24px] lg:p-[24px] md:p-[20px] sm:p-[16px] bg-[#f8f9fa] rounded-[12px] border-l-4 border-[#90d2dc]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] flex-shrink-0 lg:w-12 lg:h-12 md:w-10 md:h-10 sm:w-8 sm:h-8">
                    <path d="M2 3h6v18H2z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M22 3h-6v18h6z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M10 3h4v18h-4z" stroke="currentColor" strokeWidth="2"/>
                    <path d="m9 9 3-3 3 3" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <p className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111]">
                    Bridge the gap between self-awareness and future success.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-[580px] lg:w-[580px] md:w-full sm:w-full h-[620px] lg:h-[620px] md:h-[400px] sm:h-[300px] bg-gray-200 rounded-[16px] overflow-hidden lg:order-2 md:order-2 sm:order-2">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600 text-[18px] lg:text-[18px] md:text-[16px] sm:text-[14px]">
                Educator Image
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-[120px] lg:py-[120px] md:py-[80px] sm:py-[60px] bg-[#f8f9fa]">
        <div className="max-w-[1240px] mx-auto px-[100px] lg:px-[100px] md:px-[50px] sm:px-[20px]">
          <div className="flex lg:flex-row md:flex-col sm:flex-col gap-[80px] lg:gap-[80px] md:gap-[40px] sm:gap-[30px]">
            <div className="w-[580px] lg:w-[580px] md:w-full sm:w-full h-[620px] lg:h-[620px] md:h-[400px] sm:h-[300px] bg-gray-200 rounded-[16px] overflow-hidden lg:order-1 md:order-2 sm:order-2">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600 text-[18px] lg:text-[18px] md:text-[16px] sm:text-[14px]">
                FAQ Image
              </div>
            </div>
            <div className="flex-1 lg:order-2 md:order-1 sm:order-1">
              <h2 className="text-[44px] lg:text-[44px] md:text-[36px] sm:text-[28px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] lg:tracking-[-0.88px] md:tracking-[-0.72px] sm:tracking-[-0.56px] mb-[48px] lg:mb-[48px] md:mb-[36px] sm:mb-[24px]">
                Frequently Asked Questions
              </h2>
              
              <div className="space-y-[24px] lg:space-y-[24px] md:space-y-[20px] sm:space-y-[16px]">
                {[
                  {
                    question: "Is Pathseeker aimed at a certain year(s) in high school?",
                    answer: "Pathseeker is designed for students in grades 9-12, with content that adapts to different maturity levels and decision-making timeframes."
                  },
                  {
                    question: "What goals do you think Pathseeker will help the student achieve, besides helping them choose a college major that is a fit for them?",
                    answer: "Beyond major selection, Pathseeker helps students develop self-awareness, critical thinking skills, and confidence in decision-making that will serve them throughout their careers."
                  },
                  {
                    question: "Does Pathseeker allow for parent involvement in a non-intrusive way?",
                    answer: "Yes, Pathseeker includes optional parent dashboards and discussion guides that facilitate meaningful conversations without overwhelming the student's exploration process."
                  },
                  {
                    question: "How does Pathseeker match high school students' unique traits, talents and interests to professional careers?",
                    answer: "Our proprietary algorithm analyzes assessment results, interest inventories, and values surveys to provide personalized career recommendations backed by labor market data."
                  },
                  {
                    question: "How does Pathseeker increase the effectiveness of counselors and educators?",
                    answer: "Pathseeker provides educators with data-driven insights about their students, curriculum integration tools, and professional development resources to enhance their guidance capabilities."
                  }
                ].map((faq, index) => (
                  <div key={index} className="border-b border-[#90d2dc] pb-[24px] lg:pb-[24px] md:pb-[20px] sm:pb-[16px]">
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="flex items-start justify-between w-full text-left group"
                    >
                      <h3 className="text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] text-[#111111] pr-[20px] flex-1">
                        {faq.question}
                      </h3>
                      <div className="w-[40px] h-[40px] lg:w-[40px] lg:h-[40px] md:w-[36px] md:h-[36px] sm:w-[32px] sm:h-[32px] flex items-center justify-center flex-shrink-0">
                        <svg 
                          width="24" 
                          height="24" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          className={`text-[#2663ae] transition-transform duration-200 lg:w-6 lg:h-6 md:w-5 md:h-5 sm:w-4 sm:h-4 ${
                            openFAQ === index ? 'rotate-45' : ''
                          }`}
                        >
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                          <line x1="12" y1="8" x2="12" y2="16" stroke="currentColor" strokeWidth="2"/>
                          <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="2"/>
                        </svg>
                      </div>
                    </button>
                    {openFAQ === index && (
                      <div className="mt-[16px] lg:mt-[16px] md:mt-[12px] sm:mt-[8px] pr-[60px] lg:pr-[60px] md:pr-[50px] sm:pr-[40px]">
                        <p className="text-[18px] lg:text-[18px] md:text-[16px] sm:text-[14px] leading-[1.6] text-[#666666]">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-[120px] lg:py-[120px] md:py-[80px] sm:py-[60px] bg-gradient-to-br from-[#2663ae] to-[#48a1d9] relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute w-[800px] h-[800px] lg:w-[800px] lg:h-[800px] md:w-[600px] md:h-[600px] sm:w-[400px] sm:h-[400px] bg-white/10 rounded-full -left-[243px] lg:-left-[243px] md:-left-[200px] sm:-left-[100px] -top-[26px] lg:-top-[26px] md:-top-[20px] sm:-top-[10px]"></div>
          <div className="absolute w-[935px] h-[935px] lg:w-[935px] lg:h-[935px] md:w-[700px] md:h-[700px] sm:w-[500px] sm:h-[500px] bg-white/10 rounded-full right-[-134px] lg:right-[-134px] md:right-[-100px] sm:right-[-50px] -top-[337px] lg:-top-[337px] md:-top-[250px] sm:-top-[150px]"></div>
        </div>

        <div className="relative z-10 max-w-[966px] mx-auto px-[237px] lg:px-[237px] md:px-[100px] sm:px-[20px] text-center">
          <div className="mb-[64px] lg:mb-[64px] md:mb-[48px] sm:mb-[32px]">
            <h2 className="text-white text-[64px] lg:text-[64px] md:text-[48px] sm:text-[32px] font-bold leading-[1.2] tracking-[-1.28px] lg:tracking-[-1.28px] md:tracking-[-0.96px] sm:tracking-[-0.64px] mb-[36px] lg:mb-[36px] md:mb-[24px] sm:mb-[16px]">
              Contact Us
            </h2>
            <h3 className="text-white text-[64px] lg:text-[64px] md:text-[48px] sm:text-[28px] font-bold leading-[1.2] tracking-[-1.28px] lg:tracking-[-1.28px] md:tracking-[-0.96px] sm:tracking-[-0.56px] mb-[32px] lg:mb-[32px] md:mb-[24px] sm:mb-[20px]">
              Ready to start your journey to a fitting future?
            </h3>
            <p className="text-white text-[20px] lg:text-[20px] md:text-[18px] sm:text-[16px] leading-[1.6] max-w-[966px] lg:max-w-[966px] md:max-w-[700px] sm:max-w-[100%]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          
          <button className="bg-white text-[#2663ae] text-[16px] lg:text-[16px] md:text-[14px] sm:text-[14px] font-medium px-[32px] lg:px-[32px] md:px-[24px] sm:px-[20px] py-[16px] lg:py-[16px] md:py-[12px] sm:py-[10px] rounded-[8px] hover:bg-gray-100 transition-colors">
            Get Started
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#051a34] text-white py-[64px] lg:py-[64px] md:py-[48px] sm:py-[40px]">
        <div className="max-w-[1240px] mx-auto px-[100px] lg:px-[100px] md:px-[50px] sm:px-[20px]">
          {/* Newsletter */}
          <div className="flex lg:flex-row md:flex-row sm:flex-col items-center justify-between mb-[40px] pb-[40px] border-b border-white/20 gap-[20px] sm:gap-[16px]">
            <div className="flex items-center gap-[12px] lg:order-1 md:order-1 sm:order-1">
              <div className="w-[48px] h-[48px] lg:w-[48px] lg:h-[48px] md:w-[40px] md:h-[40px] sm:w-[32px] sm:h-[32px] bg-white rounded-full"></div>
              <span className="text-[29px] lg:text-[29px] md:text-[24px] sm:text-[20px] font-bold">LOGO</span>
            </div>
            <div className="flex lg:flex-row md:flex-row sm:flex-col items-center gap-[20px] lg:gap-[20px] md:gap-[16px] sm:gap-[12px] lg:order-2 md:order-2 sm:order-2">
              <span className="text-[24px] lg:text-[24px] md:text-[20px] sm:text-[18px] font-medium">Join our newsletter</span>
              <div className="flex items-center">
                <input
                  type="email"
                  placeholder="Enter Email Address"
                  className="bg-transparent text-white text-[17px] lg:text-[17px] md:text-[15px] sm:text-[14px] border-b-2 border-white/30 pb-[8px] px-0 w-[320px] lg:w-[320px] md:w-[250px] sm:w-[200px] focus:outline-none focus:border-white"
                />
              </div>
            </div>
          </div>

          {/* Footer Content */}
          <div className="flex lg:flex-row md:flex-row sm:flex-col gap-[75px] lg:gap-[75px] md:gap-[40px] sm:gap-[30px] mb-[40px] lg:mb-[40px] md:mb-[32px] sm:mb-[24px]">
            <div className="w-[400px] lg:w-[400px] md:w-[300px] sm:w-full">
              <h4 className="text-[24px] lg:text-[24px] md:text-[20px] sm:text-[18px] font-medium mb-[24px] lg:mb-[24px] md:mb-[20px] sm:mb-[16px]">About Us</h4>
              <p className="text-[17px] lg:text-[17px] md:text-[15px] sm:text-[14px] leading-[1.5] text-white/80">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
            <div>
              <h4 className="text-[24px] lg:text-[24px] md:text-[20px] sm:text-[18px] font-medium mb-[24px] lg:mb-[24px] md:mb-[20px] sm:mb-[16px]">Solutions</h4>
              <div className="space-y-[20px] lg:space-y-[20px] md:space-y-[16px] sm:space-y-[12px]">
                <a href="#" className="block text-[22px] lg:text-[22px] md:text-[18px] sm:text-[16px] text-white/80 hover:text-white transition-colors">Explore You</a>
                <a href="#" className="block text-[22px] lg:text-[22px] md:text-[18px] sm:text-[16px] text-white/80 hover:text-white transition-colors">Explore Professions</a>
                <a href="#" className="block text-[22px] lg:text-[22px] md:text-[18px] sm:text-[16px] text-white/80 hover:text-white transition-colors">Explore More</a>
              </div>
            </div>
            <div>
              <h4 className="text-[24px] lg:text-[24px] md:text-[20px] sm:text-[18px] font-medium mb-[24px] lg:mb-[24px] md:mb-[20px] sm:mb-[16px]">Quick Links</h4>
              <div className="space-y-[20px] lg:space-y-[20px] md:space-y-[16px] sm:space-y-[12px]">
                <a href="#" className="block text-[22px] lg:text-[22px] md:text-[18px] sm:text-[16px] text-white/80 hover:text-white transition-colors">About Us</a>
                <a href="#" className="block text-[22px] lg:text-[22px] md:text-[18px] sm:text-[16px] text-white/80 hover:text-white transition-colors">Contact Us</a>
                <a href="#" className="block text-[22px] lg:text-[22px] md:text-[18px] sm:text-[16px] text-white/80 hover:text-white transition-colors">Terms & Conditions</a>
                <a href="#" className="block text-[22px] lg:text-[22px] md:text-[18px] sm:text-[16px] text-white/80 hover:text-white transition-colors">Privacy Policy</a>
              </div>
            </div>
            <div>
              <h4 className="text-[24px] lg:text-[24px] md:text-[20px] sm:text-[18px] font-medium mb-[24px] lg:mb-[24px] md:mb-[20px] sm:mb-[16px]">Contact Info</h4>
              <div className="space-y-[20px] lg:space-y-[20px] md:space-y-[16px] sm:space-y-[12px]">
                <p className="text-[22px] lg:text-[22px] md:text-[18px] sm:text-[16px] text-white/80">Email: admin@careerquest.com</p>
                <p className="text-[22px] lg:text-[22px] md:text-[18px] sm:text-[16px] text-white/80">Phone: (000) 000-0000</p>
                <p className="text-[22px] lg:text-[22px] md:text-[18px] sm:text-[16px] text-white/80">Address: Insert full address here</p>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="flex lg:flex-row md:flex-row sm:flex-col items-center justify-between pt-[20px] border-t border-white/20 gap-[16px] sm:gap-[12px]">
            <div className="flex items-center gap-[16px] lg:order-1 md:order-1 sm:order-2">
              <div className="w-[20px] h-[20px] bg-white/20 rounded"></div>
              <div className="w-[20px] h-[20px] bg-white/20 rounded"></div>
              <div className="w-[20px] h-[20px] bg-white/20 rounded"></div>
            </div>
            <p className="text-[17px] lg:text-[17px] md:text-[15px] sm:text-[14px] text-white/60 lg:order-2 md:order-2 sm:order-1">© 2025 Career Quest. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ResponsiveLandingPage;