"use client";

import { motion } from "framer-motion";

export default function MarqueeSection() {
  const textItems = Array.from({ length: 10 }).map((_, i) => (
    <div key={i} className="flex items-center gap-6 mx-6 whitespace-nowrap">
      <span className="text-4xl md:text-5xl font-bold text-[#0057FF]">CB7</span>
      <span className="text-4xl md:text-5xl">🌟</span>
      <span className="text-4xl md:text-5xl font-bold text-black tracking-tight">Say</span>
      <span className="text-4xl md:text-5xl">🖐️</span>
      <span className="text-4xl md:text-5xl font-bold text-black tracking-tight">to the new way of banking</span>
      <span className="text-4xl md:text-5xl">🌟</span>
    </div>
  ));

  return (
    <section className="bg-white py-8 md:py-12 overflow-hidden border-b border-gray-200">
      <div className="relative flex w-full">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          }}
          className="flex items-center"
        >
          {textItems}
          {textItems} {/* Duplicate for seamless loop */}
        </motion.div>
      </div>
    </section>
  );
}
