"use client";

import { motion } from "framer-motion";

// const InsightVector = () => {
//   return (
//     <div className="relative flex aspect-square w-[150px] shrink-0 items-center justify-center rounded-[4px] bg-[#07336B] p-[10px] md:w-[178px]">
//       <svg viewBox="0 0 194 194" className="h-full w-full" aria-hidden="true">
//         <defs>
//           <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
//             <circle cx="1.5" cy="1.5" r="1" fill="#001728" opacity="0.65" />
//           </pattern>
//           <g id="tile">
//             <rect width="82" height="82" fill="#00B4FD" />
//             <rect width="82" height="82" fill="url(#dots)" />
//             <path d="M0 41c22 0 41-19 41-41 0 22 19 41 41 41-22 0-41 19-41 41C41 60 22 41 0 41Z" fill="#001728" />
//             <path d="M14 14c15 0 27-12 27-27 0 15 12 27 27 27-15 0-27 12-27 27 0-15-12-27-27-27Z" fill="#00B4FD" opacity="0.95" />
//             <path d="M14 68c15 0 27 12 27 27 0-15 12-27 27-27-15 0-27-12-27-27 0 15-12 27-27 27Z" fill="#00B4FD" opacity="0.95" />
//           </g>
//         </defs>
//         <use href="#tile" x="0" y="0" />
//         <use href="#tile" x="102" y="0" />
//         <use href="#tile" x="0" y="102" />
//         <use href="#tile" x="102" y="102" />
//       </svg>
//     </div>
//   );
// };
const CaseVector = () => {
  return (
    <div className="relative flex aspect-square w-[210px] shrink-0 items-center justify-center rounded-[8px] bg-[#071C49] p-[18px]">
      {/* <svg viewBox="0 0 194 194" className="h-full w-full" aria-hidden="true">
        <g fill="#00B4FD">
          <path d="M0 42c23 0 42-19 42-42 0 23 19 42 42 42-23 0-42 19-42 42C42 61 23 42 0 42Z" />
          <path d="M110 42c23 0 42-19 42-42 0 23 19 42 42 42-23 0-42 19-42 42 0-23-19-42-42-42Z" />
          <path d="M0 152c23 0 42-19 42-42 0 23 19 42 42 42-23 0-42 19-42 42 0-23-19-42-42-42Z" />
          <path d="M110 152c23 0 42-19 42-42 0 23 19 42 42 42-23 0-42 19-42 42 0-23-19-42-42-42Z" />
        </g>
        <g fill="#071C49">
          <path d="M24 42c10 0 18-8 18-18 0 10 8 18 18 18-10 0-18 8-18 18 0-10-8-18-18-18Z" />
          <path d="M134 42c10 0 18-8 18-18 0 10 8 18 18 18-10 0-18 8-18 18 0-10-8-18-18-18Z" />
          <path d="M24 152c10 0 18-8 18-18 0 10 8 18 18 18-10 0-18 8-18 18 0-10-8-18-18-18Z" />
          <path d="M134 152c10 0 18-8 18-18 0 10 8 18 18 18-10 0-18 8-18 18 0-10-8-18-18-18Z" />
        </g>
      </svg> */}
      <img src={"images/caseVector.png"}/>
    </div>
  );
};

function ReadMoreButton({ className = "" }: { className?: string }) {
  return (
    <button className={`inline-flex items-center justify-center rounded-[5px] border border-white/40 px-12 py-[8px] text-center text-[8px] font-medium uppercase tracking-wider text-white/45 transition hover:border-white/70 hover:text-white ${className}`}>
      READ MORE
    </button>
  );
}

function ReadAllInsights() {
  return (
    <button className="group flex items-center justify-center gap-1.5 text-center text-[9px] font-bold uppercase tracking-widest text-[#00B4FD] transition hover:text-cyan-300">
      <span className="relative overflow-hidden pb-1">
        READ ALL INSIGHTS
        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
      </span>
      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </button>
  );
}

export default function FintechSection() {
  return (
    <section className="relative overflow-hidden bg-[#000D12] py-20 text-white md:py-24">
      <div className="container-width relative z-10 max-w-[980px]">
        
        {/* Main Grid: Left Title Block, Right Articles Block */}
        <div className="grid items-start gap-12 lg:grid-cols-[310px_1fr]">
          
          {/* Left Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-start gap-8"
          >
            <h2 className="max-w-[310px] text-[26px] font-medium leading-[1.15] tracking-tight text-[#EAF2F8] md:text-[30px]">
              Get yourself up-to-speed on all the things happening in fintech
            </h2>
            
            <button className="inline-flex items-center justify-center rounded-[5px] border border-white/70 px-12 py-[10px] text-center text-[9px] font-semibold uppercase tracking-widest text-white/80 transition hover:bg-white hover:text-black">
              INSIGHTS
            </button>
          </motion.div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            
            {/* Top Card: Large Featured Article */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center gap-5 rounded-[12px] bg-[#021A22]/80 p-5 shadow-xl transition-all duration-300 hover:bg-[#03212B]/90 md:flex-row md:items-stretch"
            >
              {/* Image Graphic */}
              <CaseVector />

              {/* Content */}
              <div className="flex flex-1 flex-col items-start justify-between gap-7 py-2">
                <div>
                  <span className="text-[8px] font-semibold uppercase tracking-widest text-[#00B4FD]/70">
                    GETTING STARTED
                  </span>
                  
                  <h3 className="mt-5 max-w-[260px] text-[18px] font-medium leading-[1.15] tracking-tight text-white transition hover:text-[#00B4FD] md:text-[20px]">
                    How to transition from a traditional to a digital bank
                  </h3>
                  
                  <div className="mt-4 flex items-center gap-3 text-[8px] text-white/45">
                    <span className="text-[#00B4FD]/80">David Grohl</span>
                    <span>17/08/24</span>
                  </div>
                </div>
                
                <ReadMoreButton className="w-full" />
              </div>
            </motion.div>

            {/* Bottom Row: Two Sub-articles */}
            <div className="grid gap-6 md:grid-cols-2">
              {[1, 2].map((cardId) => (
                <motion.div 
                  key={cardId}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: cardId * 0.1 }}
                  className="flex min-h-[190px] flex-col justify-between gap-6 rounded-[10px] bg-[#021A22]/80 p-5 shadow-lg transition-all duration-300 hover:bg-[#03212B]/90"
                >
                  <div>
                    <span className="text-[8px] font-semibold uppercase tracking-widest text-[#00B4FD]/70">
                      GETTING STARTED
                    </span>
                    
                    <h4 className="mt-5 max-w-[210px] text-[18px] font-medium leading-[1.05] tracking-tight text-white transition hover:text-[#00B4FD]">
                      How to transition from a traditional to a digital bank
                    </h4>
                    
                    <div className="mt-4 flex items-center gap-3 text-[8px] text-white/45">
                      <span className="text-[#00B4FD]/80">David Grohl</span>
                      <span>17/08/24</span>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <ReadMoreButton className="w-full" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Read All Link */}
            <div className="flex justify-end">
              <ReadAllInsights />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
