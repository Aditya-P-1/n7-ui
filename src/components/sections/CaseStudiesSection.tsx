"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Slide Data
const caseStudies = [
  {
    category: "GETTING STARTED",
    title: "How we help brand reach out to more people",
    client: "Zoomerr",
    buttonText: "READ MORE",
  },
  {
    category: "INNOVATION",
    title: "Simplifying cross-border digital transactions",
    client: "SmartFinder",
    buttonText: "READ MORE",
  },
  {
    category: "CORE TECH",
    title: "Architecting modern micro-services core banking",
    client: "WavesMarathon",
    buttonText: "READ MORE",
  },
];

const CaseVector = () => {
  return (
    <div className="relative flex aspect-square w-[210px] shrink-0 items-center justify-center rounded-[8px] bg-[#071C49] p-[18px]">
      <svg viewBox="0 0 194 194" className="h-full w-full" aria-hidden="true">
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
      </svg>
    </div>
  );
};

function ReadMoreButton() {
  return (
    <button className="inline-flex w-full items-center justify-center rounded-[5px] border border-white/40 py-[8px] text-center text-[8px] font-medium uppercase tracking-wider text-white/45 transition hover:border-white/70 hover:text-white">
      READ MORE
    </button>
  );
}

function ViewAllButton() {
  return (
    <button className="group flex items-center justify-center gap-1.5 text-center text-[9px] font-bold uppercase tracking-widest text-[#00B4FD] transition hover:text-cyan-300">
      <span className="relative overflow-hidden pb-1">
        VIEW ALL
        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
      </span>
      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </button>
  );
}

export default function CaseStudiesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % caseStudies.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  const handleDotClick = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const currentStudy = caseStudies[currentIndex];

  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#000D12] py-16 text-white md:py-20">
      <div className="container-width relative z-10 max-w-[980px]">
        
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-[30px] font-medium tracking-tight text-[#EAF2F8] md:text-[34px]">
            Our Case Studies
          </h2>
        </div>

        {/* Carousel Slider Card */}
        <div className="relative mx-auto min-h-[245px] max-w-[690px]">
          <div className="pointer-events-none absolute left-[-44px] top-[26px] hidden h-[190px] w-[260px] rounded-[8px] bg-[#021820]/55 opacity-70 sm:block" />
          <div className="pointer-events-none absolute right-[-44px] top-[26px] hidden h-[190px] w-[260px] rounded-[8px] bg-[#021820]/55 opacity-70 sm:block" />
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="relative mx-auto flex flex-col items-center gap-9 rounded-[12px] bg-[#021A22] p-5 shadow-2xl transition-all duration-300 md:flex-row md:p-5"
            >
              {/* Left Side: Sparkle Pattern Box */}
              <CaseVector />

              {/* Right Side: Case Info */}
              <div className="flex min-h-[210px] flex-1 flex-col items-start justify-between py-4">
                <div>
                  <span className="text-[8px] font-semibold uppercase tracking-widest text-[#00B4FD]/70">
                    {currentStudy.category}
                  </span>
                  
                  <h3 className="mt-5 max-w-[270px] text-[27px] font-medium leading-[1.05] tracking-tight text-white">
                    {currentStudy.title}
                  </h3>
                  
                  <div className="mt-6 flex items-center gap-2">
                    {/* Zoomerr Logo/Client Badge */}
                    <div className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-white/25">
                      <span className="text-[10px] font-black text-[#000D12]">↯</span>
                    </div>
                    <span className="text-[13px] font-semibold text-white/45">{currentStudy.client}</span>
                  </div>
                </div>
                
                <ReadMoreButton />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Control Bar */}
        <div className="mx-auto mt-8 flex max-w-[690px] flex-col items-center justify-between gap-6 px-2 sm:flex-row">
          
          {/* Controls: Left Arrow, Dots, Right Arrow */}
          <div className="flex flex-1 items-center justify-center gap-5">
            
            {/* Left Button */}
            <button 
              onClick={handlePrev}
              className="flex h-[28px] w-[28px] items-center justify-center rounded-full border border-[#00B4FD] text-[#00B4FD] transition hover:bg-[#00B4FD] hover:text-[#000D12] active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Indicator Dots */}
            <div className="flex items-center gap-[5px]">
              {caseStudies.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleDotClick(idx)}
                  className={`h-[6px] rounded-full transition-all duration-300 ${
                    idx === currentIndex 
                      ? "w-[22px] bg-[#00B4FD]/55" 
                      : "w-[6px] bg-white/20 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>

            {/* Right Button */}
            <button 
              onClick={handleNext}
              className="flex h-[28px] w-[28px] items-center justify-center rounded-full border border-[#00B4FD] text-[#00B4FD] transition hover:bg-[#00B4FD] hover:text-[#000D12] active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

          </div>

          {/* View All Link */}
          <div>
            <ViewAllButton />
          </div>

        </div>

      </div>
    </section>
  );
}
