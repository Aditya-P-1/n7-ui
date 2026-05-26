"use client";

import { motion } from "framer-motion";
import Button from "../common/Button";

export default function CTASection() {
  return (
    <section className="relative bg-[#000D12] py-20 md:py-32 overflow-hidden border-t-2 border-[#00B4FD]/40">
      <div className="container-width relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
          {/* Left: Heading and Subtext */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 max-w-[650px]"
          >
            <h2 className="text-4xl md:text-5xl lg:text-[52px] font-medium leading-[1.15] tracking-tight text-white mb-6">
              Take the full advantage of <br className="hidden md:inline" />
              going paper-less now.
            </h2>

            <p className="text-sm md:text-base leading-relaxed text-white/50 max-w-[500px]">
              CB7 helps your financial institution improve the client
              experience, automate and optimize procedures, simplify banking
              operations
            </p>
          </motion.div>

          {/* Right: Buttons */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-start lg:justify-end gap-6 w-full lg:w-auto"
          >
            <Button
              variant="outline"
              className="w-full sm:w-auto min-w-[180px] border border-white/20 hover:border-white transition-all duration-300"
            >
              CONTACT US
            </Button>
            <Button
              variant="primary"
              className="w-full sm:w-auto min-w-[180px] shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-300"
            >
              REQUEST DEMO
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
