"use client";

import { motion } from "framer-motion";
import Button from "../common/Button";
import IPhone13ProFrame from "../ui/IPhone13ProFrame";

// Shared Checkmark component for this section
const CheckItem = ({ text }: { text: string }) => (
  <div className="flex items-center gap-2">
    <div className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#0057FF] text-white shadow-md shadow-blue-500/20">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-2 w-2">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </div>
    <span className="text-[11px] font-semibold text-[#000D12]">{text}</span>
  </div>
);

export default function DigitalBankingSection() {
  return (
    <section className="relative overflow-hidden bg-[#E9F4F9] py-20 md:py-24">
      {/* Background Watermark Outline text "N7" */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 flex h-[560px] select-none items-start justify-center overflow-hidden">
        <h2 
          className="text-[320px] font-black leading-none text-transparent opacity-[0.22] md:text-[470px]"
          style={{
            WebkitTextStroke: "1px rgba(0, 87, 255, 0.28)",
          }}
        >
          N7
        </h2>
      </div>
      <div className="pointer-events-none absolute -left-28 top-[210px] h-[520px] w-[520px] rounded-full border border-[#0057FF]/10" />
      <div className="pointer-events-none absolute -right-28 bottom-[190px] h-[620px] w-[620px] rounded-full border border-[#0057FF]/10" />

      <div className="page-center-nudge relative z-10 mx-auto flex w-full max-w-[692px] flex-col gap-16 px-6 md:px-0">
        
        {/* ROW 1: 3-Column Layout */}
        <div className="grid items-center justify-items-center gap-7 md:grid-cols-[210px_176px_250px] md:justify-items-stretch">
          {/* Left: Main Header */}
          <motion.div 
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex w-full max-w-[250px] flex-col items-start justify-self-start pt-6 text-left"
          >
            <h2 className="text-[24px] font-medium leading-[1.08] tracking-tight text-[#000D12] md:text-[30px]">
              Digital banking <br />
              out-of-the-box
            </h2>
            
            <p className="mt-3 max-w-[210px] text-[9px] leading-relaxed text-[#000D12]/70 md:text-[10px]">
              N7 helps your financial institution improve the client experience, 
              automate and optimize procedures
            </p>
            
            <div className="mt-5 flex w-full flex-col items-center gap-6 sm:w-auto sm:flex-row">
              <Button 
                variant="primary"
                className="h-[28px] w-full rounded-[4px] px-6 py-0 text-[8px] shadow-xl shadow-blue-500/20 sm:w-auto"
              >
                REQUEST DEMO
              </Button>
            </div>
            
            <button className="group mt-3 inline-flex items-center justify-center text-center text-[8px] font-bold uppercase tracking-widest text-[#0057FF] transition hover:text-blue-700">
              LEARN MORE <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </motion.div>

          {/* Center: Phone Mockup 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <IPhone13ProFrame width={176} height={365} variant="black" showHomeIndicator={false}>
              <img src="/images/card-toni-kross.png" alt="Banking App Home" className="h-full w-full object-cover" />
            </IPhone13ProFrame>
          </motion.div>

          {/* Right: Compliance */}
          <motion.div 
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-[250px] self-start text-left md:pt-[78px] md:pl-2"
          >
            <h3 className="max-w-[190px] text-[11px] font-semibold leading-[1.25] tracking-tight text-[#000D12] md:text-[12px]">
              Fully compliant with regulatory requirement
            </h3>
            
            <p className="mt-3 max-w-[205px] text-[9px] leading-relaxed text-[#000D12]/70">
              The governance of risk management with regulations is achieved by our risk management 
              framework that is fully integrated to work with digital bank&apos;s operational-risk protocols 
              and procedures.
            </p>

            <div className="mt-5 w-full space-y-2">
              <CheckItem text="Pre-integrated Security System" />
              <CheckItem text="Fully Compliant With Regulatory Requirement" />
              <CheckItem text="Digitally Connected Core" />
            </div>
          </motion.div>
        </div>

        {/* ROW 2: 2-Column Layout */}
        <div className="grid items-center justify-items-center gap-7 md:grid-cols-[210px_176px_250px] md:justify-items-stretch">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-[250px] self-start md:col-start-2 md:max-w-[210px] md:-ml-[12px] md:pt-[34px]"
          >
            <h3 className="text-[12px] font-semibold leading-[1.25] tracking-tight text-[#000D12]">
              No legacy IT systems
            </h3>
            
            <p className="mt-3 text-[9px] leading-relaxed text-[#000D12]/70">
              Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.
            </p>
            
            <div className="mt-5 w-full space-y-2">
              <CheckItem text="Adaptive & Intelligent API monetization" />
              <CheckItem text="Ambient User Experience" />
              <CheckItem text="Cloud-native With lower TCO" />
            </div>
          </motion.div>

          {/* Right Phone Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:col-start-3 md:justify-start"
          >
            <IPhone13ProFrame width={176} height={365} variant="black" showHomeIndicator={false}>
              <img src="/images/card-chart.png" alt="Banking App Analytics" className="h-full w-full object-cover" />
            </IPhone13ProFrame>
          </motion.div>
        </div>

        {/* ROW 3: 2-Column Layout */}
        <div className="grid items-center justify-items-center gap-7 md:grid-cols-[210px_176px_250px] md:justify-items-stretch">
          {/* Left Phone Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:col-start-2 md:justify-start"
          >
            <IPhone13ProFrame width={176} height={365} variant="black" showHomeIndicator={false}>
              <img src="/images/card-profile.png" alt="Banking App Profile" className="h-full w-full object-cover" />
            </IPhone13ProFrame>
          </motion.div>

          {/* Right Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full max-w-[250px] self-start md:col-start-3 md:max-w-[225px] md:pt-[84px] md:pl-2"
          >
            <h3 className="text-[12px] font-semibold leading-[1.25] tracking-tight text-[#000D12]">
              No traditional branches
            </h3>
            
            <p className="mt-3 text-[9px] leading-relaxed text-[#000D12]/70">
              Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.
            </p>
            
            <div className="mt-5 w-full space-y-2">
              <CheckItem text="Branchless & Paperless Banking" />
              <CheckItem text="Digital Transformation Capability" />
              <CheckItem text="Optimized, Adoptable and Scalable" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative left-1/2 mt-2 w-full -translate-x-1/2 overflow-hidden rounded-[18px] bg-[#000D12] px-8 py-14 text-white shadow-2xl shadow-blue-950/20 md:w-[min(1280px,calc(100vw-48px))] md:px-[72px] md:py-[92px]"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_100%,rgba(0,87,255,0.16),transparent_34%)]" />
          <div className="pointer-events-none absolute inset-y-0 right-8 flex items-center">
            <span
              className="text-[230px] font-black leading-none text-transparent opacity-30 md:text-[380px]"
              style={{ WebkitTextStroke: "1px rgba(0, 87, 255, 0.35)" }}
            >
              N7
            </span>
          </div>
          <div className="relative z-10 grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="text-[30px] font-medium leading-[1.18] tracking-tight md:text-[52px]">
                <span className="md:whitespace-nowrap">Take the full advantage of</span> <br />
                going paper-less now.
              </h2>
              <p className="mt-7 max-w-[520px] text-[13px] leading-relaxed text-white/55">
                N7 helps your financial institution improve the client experience,
                automate and optimize procedures, simplify banking operations
              </p>
            </div>
            <div className="flex flex-col gap-6 sm:flex-row">
              <Button variant="outline" className="h-[50px] w-full min-w-[208px] rounded-[8px] border-white/80 px-8 py-0 text-[13px] sm:w-auto">
                CONTACT US
              </Button>
              <Button variant="primary" className="h-[50px] w-full min-w-[210px] rounded-[8px] px-8 py-0 text-[13px] sm:w-auto">
                REQUEST DEMO
              </Button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
