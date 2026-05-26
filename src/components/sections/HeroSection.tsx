"use client";

import { motion } from "framer-motion";
import Button from "../common/Button";

export default function HeroSection() {
  const logos = [
    { name: "SHELLS", mark: "shells" },
    { name: "SmartFinder", mark: "smartfinder" },
    { name: "Zoomerr", mark: "zoomerr" },
    { name: "ArtVenue", mark: "artvenue" },
    { name: "kontrastr", mark: "kontrastr" },
    { name: "WAVESMARATHON", mark: "waves" },
  ];

  return (
    <section className="relative flex min-h-[675px] items-start overflow-hidden bg-[#000D12] pb-16 pt-[280px]">
      <div className="page-center-nudge relative z-10 mx-auto w-full max-w-[1026px] px-[55px]">
        <div className="grid items-start gap-[70px] lg:grid-cols-[480px_1fr]">
          
          {/* Left Content */}
          <div className="flex flex-col items-start z-20">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5 text-[46px] font-medium leading-[1.16] tracking-[-0.01em] text-[#EAF2F8]"
            >
              The new foundation <br /> of modern banking
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-[34px] max-w-[310px] text-[11px] leading-[1.35] text-white/70"
            >
              We drive innovation and growth, provide seamless customer experience and operational excellence
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-[84px] flex flex-wrap items-center gap-[13px]"
            >
              <Button variant="primary" className="h-[34px] min-w-[141px] rounded-[6px] px-6 py-0 text-[10px]">
                REQUEST DEMO
              </Button>
              <Button variant="outline" className="h-[34px] min-w-[140px] rounded-[6px] px-6 py-0 text-[10px]">
                CONTACT US
              </Button>
            </motion.div>

            {/* Trusted By */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="w-full"
            >
              <p className="mb-[13px] text-xs text-white/65">Trusted By:</p>
              <div className="flex items-center gap-x-[14px] whitespace-nowrap opacity-55">
                {logos.map((logo, index) => (
                  <div key={index} className="flex items-center gap-[5px] text-[#9BAEC0] transition-all hover:text-white">
                    <LogoMark mark={logo.mark} />
                    <span className="text-[10px] font-semibold tracking-tight">{logo.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Image Composition */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative w-[395px]"
          >
            {/* Background Glow */}
            <div className="absolute left-[120px] top-[-76px] h-[388px] w-[388px] rounded-full bg-[#0057FF]/35 blur-[118px]" />
            <div className="absolute left-[232px] top-[-18px] h-[190px] w-[190px] rounded-full bg-[#0EA5E9]/20 blur-[70px]" />
            
            {/* Main Woman Image (large rounded rectangle) */}
            <div className="relative ml-[79px] aspect-[246/204] w-[246px] overflow-hidden rounded-[18px] border border-white/10">
              <img 
                src="/images/woman-laptop.jpg" 
                alt="Modern Banking" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Card: Top Right - User Info & Balance */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="absolute right-[1px] top-[15px] z-20 w-[139px] rounded-[9px] border-[3px] border-[#A7B0B7] bg-white/90 p-[9px] shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-[9px] flex items-center gap-[6px]">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80" 
                  alt="Toni Kross" 
                  className="h-[18px] w-[18px] rounded-full border border-gray-200 object-cover"
                />
                <div>
                  <p className="text-[7px] font-bold leading-tight text-gray-900">Toni Kross</p>
                  <p className="text-[5px] text-gray-400">Good Morning</p>
                </div>
                <div className="ml-auto">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="1.5">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <p className="text-[5px] font-semibold uppercase tracking-wider text-gray-400">Total Balance</p>
              <p className="text-[11px] font-bold tracking-tight text-[#092B84]">$42,295.00 USD</p>

              <div className="mt-[20px] flex items-end justify-between">
                {["Fund Transfer", "Add Money", "More"].map((item, index) => (
                  <div key={item} className="flex flex-col items-center gap-[5px]">
                    <div className="flex h-[18px] w-[18px] items-center justify-center rounded-[5px] bg-gray-100">
                      <span className="text-[8px] font-bold text-gray-800">{index === 0 ? "↔" : index === 1 ? "$" : "⌘"}</span>
                    </div>
                    <span className="text-[4.5px] font-semibold text-gray-900">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating Card: Bottom Left - Recent Activity */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="absolute left-0 top-[102px] z-20 w-[166px] rounded-[9px] border-[3px] border-[#A7B0B7] bg-white/90 p-[7px] shadow-2xl backdrop-blur-xl"
            >
              <h5 className="mb-[7px] text-[8px] font-bold text-gray-900">Recent activity</h5>
              
              {/* Tabs */}
              <div className="mb-[7px] flex items-center gap-[3px] rounded-full bg-gray-100 p-[2px]">
                <span className="flex-1 py-[2px] text-center text-[5px] font-medium text-gray-500">This Day</span>
                <span className="flex-1 rounded-full bg-[#0057FF] py-[2px] text-center text-[5px] font-medium text-white">This Week</span>
                <span className="flex-1 py-[2px] text-center text-[5px] font-medium text-gray-500">This Month</span>
                <span className="flex-1 py-[2px] text-center text-[5px] font-medium text-gray-500">6 Month</span>
              </div>

              {/* Transaction */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-[20px] w-[20px] items-center justify-center rounded-[6px] bg-[#8B5CF6]/80">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[6px] font-bold leading-tight text-gray-900">To Jin · Work</p>
                    <p className="text-[5px] text-gray-400">12 Jun 2022</p>
                  </div>
                </div>
                <span className="text-[6px] font-bold text-gray-800">-$59</span>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function LogoMark({ mark }: { mark: string }) {
  const common = "h-[14px] w-[14px] shrink-0";

  if (mark === "shells") {
    return (
      <svg className={common} viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 3.5v13M4.8 7.2h10.4M4.8 12.8h10.4" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    );
  }

  if (mark === "smartfinder") {
    return (
      <svg className={common} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M2 7.5 10.5 3 18 7.4l-3.9 2.2-3.7-2.1-3.8 2.2L2 7.5Z" />
        <path d="M6.6 10.7 10.4 13l3.8-2.3 3.8 2.2-7.6 4.1L2 12.8l4.6-2.1Z" opacity=".75" />
      </svg>
    );
  }

  if (mark === "zoomerr") {
    return (
      <svg className={common} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <circle cx="10" cy="10" r="8" />
        <path d="M11.2 4.5 6.5 10.7h3.2l-.9 4.8 4.7-6.2h-3.2l.9-4.8Z" fill="#000D12" />
      </svg>
    );
  }

  if (mark === "artvenue") {
    return (
      <svg className="h-[14px] w-[28px] shrink-0" viewBox="0 0 36 18" fill="none" aria-hidden="true">
        <path d="M1 1h7l9 16h-7L1 1Zm9 0h7l9 16h-7L10 1Zm9 0h7l9 16h-7L19 1Z" fill="currentColor" />
      </svg>
    );
  }

  if (mark === "kontrastr") {
    return (
      <svg className={common} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M4 3h7l5 4v10H4V3Z" opacity=".6" />
        <path d="M8 3h4v14H8V3Z" />
      </svg>
    );
  }

  return (
    <svg className={common} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 3v14M6 5v10M9 2v16M12 6v8M15 4v12M18 7v6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
