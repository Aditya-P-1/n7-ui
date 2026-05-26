import Button from "../common/Button";

const solutions = [
  {
    icon: "core",
    title: "Core Banking CB7",
    description:
      "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
  },
  {
    icon: "digital",
    title: "Digital Banking N7",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
  },
  {
    icon: "open",
    title: "Open Banking",
    description:
      "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
  },
  {
    icon: "origination",
    tag: "NBFC",
    title: "Loan Origination System",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
  },
  {
    icon: "management",
    tag: "NBFC",
    title: "Loan Management System",
    description:
      "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients",
  },
];

export default function SolutionsSection() {
  return (
    <section className="relative overflow-hidden bg-[#000D12] py-24 md:py-32 border-t border-white/5">
      <div className="pointer-events-none absolute bottom-[-260px] right-[-140px] h-[560px] w-[560px] rounded-full bg-[#0057FF]/25 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-[-180px] right-[130px] h-[320px] w-[320px] rounded-full bg-cyan-400/10 blur-[110px]" />

      <div className="container-width relative z-10 grid gap-20 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Left Column */}
        <div className="h-fit">
          <h2 className="max-w-[400px] text-4xl md:text-5xl font-medium leading-[1.15] text-white">
            All of our solutions are tailor-made to your needs
          </h2>

          <div className="mt-12">
            <Button variant="outline" className="text-xs px-6 py-3 border-white/20">
              REQUEST DEMO
            </Button>
          </div>
        </div>

        {/* Right Column Grid */}
        <div className="grid gap-x-12 gap-y-20 sm:grid-cols-2">
          {solutions.map((item, idx) => (
            <div key={idx} className="flex flex-col items-start">
              <div className="mb-6 h-10 w-10 text-white/50">
                <SolutionIcon type={item.icon} />
              </div>

              {/* Tag (if any) */}
              {item.tag && (
                <div className="mb-3 text-[10px] font-bold tracking-widest text-white/40 self-end">
                  {item.tag}
                </div>
              )}

              <h3 className="text-2xl font-medium text-white mb-6">
                {item.title}
              </h3>

              <p className="text-sm leading-relaxed text-white/50 mb-8 max-w-[280px]">
                {item.description}
              </p>

              <LearnMoreButton />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LearnMoreButton() {
  return (
    <button className="group mt-auto flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 transition hover:text-cyan-300 focus-visible:outline-none">
      <span className="relative overflow-hidden pb-1">
        LEARN MORE
        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-current transition-transform duration-300 group-hover:scale-x-0 group-focus-visible:scale-x-0 group-active:translate-x-full" />
        <span className="absolute bottom-0 left-0 h-px w-full -translate-x-full bg-current transition-transform duration-300 group-hover:translate-x-0 group-focus-visible:translate-x-0 group-active:translate-x-0" />
      </span>
      <span className="transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1">→</span>
    </button>
  );
}

function SolutionIcon({ type }: { type: string }) {
  const className = "h-full w-full";

  if (type === "core") {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 6c8 0 10 6 8 12 6-2 12 0 12 8 0 7-6 10-12 8 2 6-1 12-8 12s-10-6-8-12c-6 2-12-1-12-8 0-8 6-10 12-8-2-6 0-12 8-12Z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M24 6c-6 7-5 15 0 18 5-3 6-11 0-18Zm0 18c-8-2-15 1-18 8 9 2 15-1 18-8Zm0 0c2 8-1 15-8 18-2-9 1-15 8-18Zm0 0c8 2 15-1 18-8-9-2-15 1-18 8Zm0 0c-2-8 1-15 8-18 2 9-1 15-8 18Z" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    );
  }

  if (type === "digital") {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 20c-7-10 7-19 10-8 11-3 10 13 0 12 10 7 0 20-6 10-7 10-19-1-10-8-12 1-13-15-2-12 3-11 17-2 8 6Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="3" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }

  if (type === "open") {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M8 24c8-15 24-15 32 0-8 15-24 15-32 0Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M24 8c15 8 15 24 0 32C9 32 9 16 24 8Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M12 12l24 24M36 12 12 36" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "origination") {
    return (
      <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 4c0 12-8 20-20 20 12 0 20 8 20 20 0-12 8-20 20-20-12 0-20-8-20-20Z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M24 10c0 9-5 14-14 14 9 0 14 5 14 14 0-9 5-14 14-14-9 0-14-5-14-14Z" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M8 11h32v26H8V11Z" stroke="currentColor" strokeWidth="1.3" />
      <path d="M14 18h20M14 24h20M14 30h12" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M33 29l3 3 6-7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
