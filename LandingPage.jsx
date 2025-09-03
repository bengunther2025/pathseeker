import React, { useState } from 'react';

const LandingPage = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="font-['DM_Sans'] text-[#111111] overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-[928px] bg-gradient-to-br from-[#2663ae] to-[#48a1d9] overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute w-[800px] h-[800px] bg-white/10 rounded-full -left-[152px] top-[136px]"></div>
          <div className="absolute w-[935px] h-[935px] bg-white/10 rounded-full right-[-128px] -top-[175px]"></div>
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-[50px] py-[48px]">
          <div className="flex items-center gap-[12px]">
            <div className="w-[48px] h-[48px] bg-white rounded-full"></div>
            <span className="text-white text-[29px] font-bold">LOGO</span>
          </div>
          <div className="flex items-center gap-[20px]">
            <button className="text-white text-[14px] font-medium px-[20px] py-[16px]">Sign In</button>
            <button className="bg-white text-[#2663ae] text-[14px] font-medium px-[24px] py-[16px] rounded-[8px] hover:bg-gray-100 transition-colors">Get Started</button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 px-[100px] mt-[50px]">
          <div className="max-w-[1080px] mx-auto text-center">
            <h1 className="text-white text-[24px] font-medium mb-[36px] tracking-[0px]" style={{ fontVariationSettings: "'opsz' 14" }}>
              Pathseeker
            </h1>
            <h2 className="text-white text-[64px] font-bold leading-[1.2] mb-[54px] tracking-[-1.28px] max-w-[1080px]">
              Empowering Students to Choose Their Future with Confidence
            </h2>
            
            {/* CTA Buttons */}
            <div className="flex items-center justify-center gap-[20px] mb-[60px]">
              <button className="bg-white text-[#2663ae] text-[16px] font-medium px-[32px] py-[16px] rounded-[8px] hover:bg-gray-100 transition-colors">
                Get Started
              </button>
              <button className="border-2 border-white text-white text-[16px] font-medium px-[32px] py-[16px] rounded-[8px] hover:bg-white/10 transition-colors">
                Request A Demo
              </button>
            </div>
          </div>

          {/* Hero Images */}
          <div className="flex gap-[40px] max-w-[1240px] mx-auto">
            <div className="flex-1 h-[440px] bg-gray-200 rounded-[16px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600">
                Feature Preview 1
              </div>
            </div>
            <div className="w-[500px] h-[440px] bg-gray-200 rounded-[16px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600">
                Feature Preview 2
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-[120px] bg-white">
        <div className="max-w-[1240px] mx-auto px-[100px]">
          <div className="flex gap-[80px] items-center">
            <div className="w-[580px] h-[620px] bg-gray-200 rounded-[16px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600">
                Challenge Image
              </div>
            </div>
            <div className="flex-1">
              <div className="mb-[46px]">
                <h3 className="text-[17px] font-medium text-[#2663ae] mb-[12px]">The Challenge</h3>
                <h2 className="text-[44px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px]">
                  Choosing a College Major and Potential Career Path
                </h2>
              </div>
              <div className="space-y-[24px]">
                <div className="flex items-start gap-[16px]">
                  <div className="w-[8px] h-[8px] bg-[#2663ae] rounded-full mt-[8px] flex-shrink-0"></div>
                  <p className="text-[20px] leading-[1.6] text-[#111111]">
                    Many students choose majors without adequate self reflection.
                  </p>
                </div>
                <div className="flex items-start gap-[16px]">
                  <div className="w-[8px] h-[8px] bg-[#2663ae] rounded-full mt-[8px] flex-shrink-0"></div>
                  <p className="text-[20px] leading-[1.6] text-[#111111]">
                    External influences overshadow personal strengths and interests.
                  </p>
                </div>
                <div className="flex items-start gap-[16px]">
                  <div className="w-[8px] h-[8px] bg-[#2663ae] rounded-full mt-[8px] flex-shrink-0"></div>
                  <p className="text-[20px] leading-[1.6] text-[#111111]">
                    Missing knowledge on how majors map to career success factors, contingent upon unique traits, talents and mindsets.
                  </p>
                </div>
                <div className="flex items-start gap-[16px]">
                  <div className="w-[8px] h-[8px] bg-[#2663ae] rounded-full mt-[8px] flex-shrink-0"></div>
                  <p className="text-[20px] leading-[1.6] text-[#111111]">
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
      </section>

      {/* Pathseeker Experience Section */}
      <section className="py-[120px] bg-white">
        <div className="max-w-[1240px] mx-auto px-[100px]">
          {/* Section Header */}
          <div className="text-center mb-[80px]">
            <h2 className="text-[44px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] mb-[24px]">
              Pathseeker – Your Journey to a Fitting Future
            </h2>
            <p className="text-[20px] leading-[1.6] text-[#666666] max-w-[863px] mx-auto">
              Timely and objective knowledge on how to match unique traits and interests to fitting careers
            </p>
          </div>

          {/* Feature Icons */}
          <div className="flex gap-[32px] mb-[48px]">
            <div className="flex-1 text-center">
              <div className="w-[80px] h-[80px] bg-[#90d2dc] rounded-[16px] mx-auto mb-[24px] flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-[#2663ae]">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <p className="text-[20px] leading-[1.6] text-[#111111]">
                Supports informed, confident, future-ready decisions.
              </p>
            </div>
            <div className="flex-1 text-center">
              <div className="w-[80px] h-[80px] bg-[#90d2dc] rounded-[16px] mx-auto mb-[24px] flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-[#2663ae]">
                  <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2"/>
                  <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <p className="text-[20px] leading-[1.6] text-[#111111]">
                Structured guidance for students to shape a future that fits.
              </p>
            </div>
            <div className="flex-1 text-center">
              <div className="w-[80px] h-[80px] bg-[#90d2dc] rounded-[16px] mx-auto mb-[24px] flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-[#2663ae]">
                  <path d="M14 9V5a3 3 0 0 0-6 0v4" stroke="currentColor" strokeWidth="2"/>
                  <rect x="6" y="9" width="12" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <p className="text-[20px] leading-[1.6] text-[#111111]">
                Roadmap for self discovery and career exploration.
              </p>
            </div>
            <div className="flex-1 text-center">
              <div className="w-[80px] h-[80px] bg-[#90d2dc] rounded-[16px] mx-auto mb-[24px] flex items-center justify-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-[#2663ae]">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="m9 9 5 5m0-5-5 5" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <p className="text-[20px] leading-[1.6] text-[#111111]">
                Student-centered exploration platform.
              </p>
            </div>
          </div>

          <div className="text-center">
            <button className="bg-[#2663ae] text-white text-[16px] font-medium px-[32px] py-[16px] rounded-[8px] hover:bg-[#1e4f8c] transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* Experience Features */}
      <section className="py-[120px] bg-[#f8f9fa]">
        <div className="max-w-[1240px] mx-auto px-[100px]">
          <div className="text-center mb-[80px]">
            <h2 className="text-[44px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] mb-[24px]">
              The Pathseeker Experience
            </h2>
            <p className="text-[20px] leading-[1.6] text-[#666666] max-w-[880px] mx-auto">
              Helping students discover and pursue paths where their talents, values and interests truly align.
            </p>
          </div>

          {/* Feature 1: Explore You */}
          <div className="flex gap-[64px] items-center mb-[120px]">
            <div className="flex-1">
              <div className="w-[88px] h-[88px] bg-[#90d2dc] rounded-[16px] mb-[24px] flex items-center justify-center">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-[#2663ae]">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-[44px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] mb-[32px]">
                Explore You
              </h3>
              <div className="space-y-[24px]">
                <p className="text-[20px] leading-[1.6] text-[#111111]">
                  Uncover your unique interests, traits and talent through interactive discovery tools.
                </p>
                <p className="text-[20px] leading-[1.6] text-[#111111]">
                  Enables Self-discovery – unique you Uncovers strengths, interests and opportunities for growth.
                </p>
              </div>
            </div>
            <div className="w-[640px] h-[430px] bg-gray-200 rounded-[16px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600">
                Explore You Interface
              </div>
            </div>
          </div>

          {/* Feature 2: Explore Professions */}
          <div className="flex gap-[64px] items-center mb-[120px]">
            <div className="w-[640px] h-[430px] bg-gray-200 rounded-[16px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600">
                Explore Professions Interface
              </div>
            </div>
            <div className="flex-1">
              <div className="w-[88px] h-[88px] bg-[#90d2dc] rounded-[16px] mb-[24px] flex items-center justify-center">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-[#2663ae]">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
                  <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-[44px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] mb-[32px]">
                Explore Professions
              </h3>
              <div className="space-y-[24px]">
                <p className="text-[20px] leading-[1.6] text-[#111111]">
                  Match your strengths to real-world careers.
                </p>
                <p className="text-[20px] leading-[1.6] text-[#111111]">
                  Links you with majors – careers. Provides insights into career expectations & paths.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 3: Explore More */}
          <div className="flex gap-[64px] items-center">
            <div className="flex-1">
              <div className="w-[88px] h-[88px] bg-[#90d2dc] rounded-[16px] mb-[24px] flex items-center justify-center">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-[#2663ae]">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2"/>
                  <path d="m2 17 10 5 10-5" stroke="currentColor" strokeWidth="2"/>
                  <path d="m2 12 10 5 10-5" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="text-[44px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] mb-[32px]">
                Explore More
              </h3>
              <div className="space-y-[24px]">
                <p className="text-[20px] leading-[1.6] text-[#111111]">
                  Cultivate career-essential life skills.
                </p>
                <p className="text-[20px] leading-[1.6] text-[#111111]">
                  Empowers DIY learning. Fosters specific career skill growth.
                </p>
              </div>
            </div>
            <div className="w-[640px] h-[430px] bg-gray-200 rounded-[16px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600">
                Explore More Interface
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Request Section */}
      <section className="py-[120px] bg-gradient-to-br from-[#2663ae] to-[#48a1d9] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        </div>

        <div className="relative z-10 max-w-[1240px] mx-auto px-[100px]">
          <div className="text-center mb-[72px]">
            <h2 className="text-white text-[44px] font-bold leading-[1.2] tracking-[-0.88px] mb-[24px] max-w-[421px] mx-auto">
              Request A Full Demo
            </h2>
            <p className="text-white text-[20px] leading-[1.6] max-w-[960px] mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.
            </p>
          </div>
          
          <div className="w-full h-[688px] bg-white/10 rounded-[16px] flex items-center justify-center text-white text-xl">
            Demo Video Placeholder
          </div>
        </div>
      </section>

      {/* Educator Opportunity Section */}
      <section className="py-[120px] bg-white">
        <div className="max-w-[1240px] mx-auto px-[100px]">
          <div className="flex gap-[80px] items-center">
            <div className="flex-1">
              <div className="mb-[46px]">
                <h2 className="text-[44px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] mb-[24px]">
                  The Opportunity for Educators
                </h2>
                <p className="text-[24px] leading-[1] text-[#111111]">
                  Enabling students to make confident, informed decisions
                </p>
              </div>
              <div className="space-y-[24px]">
                <div className="flex items-start gap-[20px] p-[24px] bg-[#f8f9fa] rounded-[12px] border-l-4 border-[#90d2dc]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] flex-shrink-0">
                    <path d="M2 3h6v18H2z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M22 3h-6v18h6z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M10 3h4v18h-4z" stroke="currentColor" strokeWidth="2"/>
                    <path d="m9 9 3-3 3 3" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <p className="text-[20px] leading-[1.6] text-[#111111]">
                    Help students connect strengths, interests, and values to career paths
                  </p>
                </div>
                <div className="flex items-start gap-[20px] p-[24px] bg-[#f8f9fa] rounded-[12px] border-l-4 border-[#90d2dc]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] flex-shrink-0">
                    <path d="M2 3h6v18H2z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M22 3h-6v18h6z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M10 3h4v18h-4z" stroke="currentColor" strokeWidth="2"/>
                    <path d="m9 9 3-3 3 3" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <p className="text-[20px] leading-[1.6] text-[#111111]">
                    Help students connect strengths, interests, and values to career paths
                  </p>
                </div>
                <div className="flex items-start gap-[20px] p-[24px] bg-[#f8f9fa] rounded-[12px] border-l-4 border-[#90d2dc]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="text-[#2663ae] flex-shrink-0">
                    <path d="M2 3h6v18H2z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M22 3h-6v18h6z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M10 3h4v18h-4z" stroke="currentColor" strokeWidth="2"/>
                    <path d="m9 9 3-3 3 3" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <p className="text-[20px] leading-[1.6] text-[#111111]">
                    Bridge the gap between self-awareness and future success.
                  </p>
                </div>
              </div>
            </div>
            <div className="w-[580px] h-[620px] bg-gray-200 rounded-[16px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600">
                Educator Image
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-[120px] bg-[#f8f9fa]">
        <div className="max-w-[1240px] mx-auto px-[100px]">
          <div className="flex gap-[80px]">
            <div className="w-[580px] h-[620px] bg-gray-200 rounded-[16px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-gray-600">
                FAQ Image
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-[44px] font-bold leading-[1.2] text-[#111111] tracking-[-0.88px] mb-[48px]">
                Frequently Asked Questions
              </h2>
              
              <div className="space-y-[24px]">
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
                  <div key={index} className="border-b border-[#90d2dc] pb-[24px]">
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="flex items-start justify-between w-full text-left group"
                    >
                      <h3 className="text-[20px] leading-[1.6] text-[#111111] pr-[20px] flex-1">
                        {faq.question}
                      </h3>
                      <div className="w-[40px] h-[40px] flex items-center justify-center flex-shrink-0">
                        <svg 
                          width="24" 
                          height="24" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          className={`text-[#2663ae] transition-transform duration-200 ${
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
                      <div className="mt-[16px] pr-[60px]">
                        <p className="text-[18px] leading-[1.6] text-[#666666]">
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
      <section className="py-[120px] bg-gradient-to-br from-[#2663ae] to-[#48a1d9] relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute w-[800px] h-[800px] bg-white/10 rounded-full -left-[243px] -top-[26px]"></div>
          <div className="absolute w-[935px] h-[935px] bg-white/10 rounded-full right-[-134px] -top-[337px]"></div>
        </div>

        <div className="relative z-10 max-w-[966px] mx-auto px-[237px] text-center">
          <div className="mb-[64px]">
            <h2 className="text-white text-[64px] font-bold leading-[1.2] tracking-[-1.28px] mb-[36px]">
              Contact Us
            </h2>
            <h3 className="text-white text-[64px] font-bold leading-[1.2] tracking-[-1.28px] mb-[32px]">
              Ready to start your journey to a fitting future?
            </h3>
            <p className="text-white text-[20px] leading-[1.6] max-w-[966px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          
          <button className="bg-white text-[#2663ae] text-[16px] font-medium px-[32px] py-[16px] rounded-[8px] hover:bg-gray-100 transition-colors">
            Get Started
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#051a34] text-white py-[64px]">
        <div className="max-w-[1240px] mx-auto px-[100px]">
          {/* Newsletter */}
          <div className="flex items-center justify-between mb-[40px] pb-[40px] border-b border-white/20">
            <div className="flex items-center gap-[12px]">
              <div className="w-[48px] h-[48px] bg-white rounded-full"></div>
              <span className="text-[29px] font-bold">LOGO</span>
            </div>
            <div className="flex items-center gap-[20px]">
              <span className="text-[24px] font-medium">Join our newsletter</span>
              <div className="flex items-center">
                <input
                  type="email"
                  placeholder="Enter Email Address"
                  className="bg-transparent text-white text-[17px] border-b-2 border-white/30 pb-[8px] px-0 w-[320px] focus:outline-none focus:border-white"
                />
              </div>
            </div>
          </div>

          {/* Footer Content */}
          <div className="flex gap-[75px] mb-[40px]">
            <div className="w-[400px]">
              <h4 className="text-[24px] font-medium mb-[24px]">About Us</h4>
              <p className="text-[17px] leading-[1.5] text-white/80">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
            <div>
              <h4 className="text-[24px] font-medium mb-[24px]">Solutions</h4>
              <div className="space-y-[20px]">
                <a href="#" className="block text-[22px] text-white/80 hover:text-white transition-colors">Explore You</a>
                <a href="#" className="block text-[22px] text-white/80 hover:text-white transition-colors">Explore Professions</a>
                <a href="#" className="block text-[22px] text-white/80 hover:text-white transition-colors">Explore More</a>
              </div>
            </div>
            <div>
              <h4 className="text-[24px] font-medium mb-[24px]">Quick Links</h4>
              <div className="space-y-[20px]">
                <a href="#" className="block text-[22px] text-white/80 hover:text-white transition-colors">About Us</a>
                <a href="#" className="block text-[22px] text-white/80 hover:text-white transition-colors">Contact Us</a>
                <a href="#" className="block text-[22px] text-white/80 hover:text-white transition-colors">Terms & Conditions</a>
                <a href="#" className="block text-[22px] text-white/80 hover:text-white transition-colors">Privacy Policy</a>
              </div>
            </div>
            <div>
              <h4 className="text-[24px] font-medium mb-[24px]">Contact Info</h4>
              <div className="space-y-[20px]">
                <p className="text-[22px] text-white/80">Email: admin@careerquest.com</p>
                <p className="text-[22px] text-white/80">Phone: (000) 000-0000</p>
                <p className="text-[22px] text-white/80">Address: Insert full address here</p>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="flex items-center justify-between pt-[20px] border-t border-white/20">
            <div className="flex items-center gap-[16px]">
              <div className="w-[20px] h-[20px] bg-white/20 rounded"></div>
              <div className="w-[20px] h-[20px] bg-white/20 rounded"></div>
              <div className="w-[20px] h-[20px] bg-white/20 rounded"></div>
            </div>
            <p className="text-[17px] text-white/60">© 2025 Career Quest. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;