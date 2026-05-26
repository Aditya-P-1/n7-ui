"use client";

import Link from "next/link";

export default function Footer() {
  const solutionsLinks = [
    { label: "Core Banking CB7", href: "#" },
    { label: "Digital Banking N7", href: "#" },
    { label: "Open Banking", href: "#" },
    { label: "Loan Origination System", href: "#" },
    { label: "Loan Management System", href: "#" },
    { label: "Digital Transformation", href: "#" },
  ];

  const bankingLinks = [
    { label: "About Us", href: "#" },
    { label: "Solutions", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Company", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Insights", href: "#" },
    { label: "Core Team", href: "#" },
    { label: "Brand Center", href: "#" },
  ];

  const socialLinks = [
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-[#000D12] pb-10 pt-0 text-white select-none">
      <div className="pointer-events-none absolute -left-[40px] -top-[95px] z-0">
        <h2 className="bg-gradient-to-br from-cyan-300 via-sky-500 to-blue-700 bg-clip-text text-[330px] font-black leading-none tracking-tighter text-transparent md:text-[430px]">
          N7
        </h2>
      </div>

      <div className="container-width relative z-10">
        <div className="grid gap-10 pb-24 pt-0 md:grid-cols-3 md:pl-[410px]">
          <FooterAddress
            city="London"
            lines={["Linkia Infosystems Ltd – CB7,", "26 Main Road Sundridge, TN14 6EP,", "England, United Kingdom."]}
          />
          <FooterAddress
            city="Dubai"
            lines={["Jumeirah Business Center 6", "Cluster W, Jumeirah Lakes Towers,", "Dubai, United Arab Emirates"]}
          />
          <FooterAddress
            city="London"
            lines={["Linktia Infosystems Ltd –", "CB7,Nirmal, Anand Nagar,", "Suncity Road, Pune,", "Maharashtra, 411041, India"]}
          />
        </div>

        <div className="grid gap-12 pb-20 md:grid-cols-3 md:pl-[410px]">
          <FooterColumn title="Solutions" links={solutionsLinks} widthClass="max-w-[165px]" />
          <FooterColumn title="N7 Banking" links={bankingLinks} widthClass="max-w-[165px]" />
          <FooterColumn title="Our Socials" links={socialLinks} widthClass="max-w-[165px]" />
        </div>

        <div className="md:pl-[410px]">
          <p className="max-w-[820px] text-[14px] leading-[1.25] text-white/20">
            Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies
            Act 2006 in England and Wales | Number of Incorporation 13100992]
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterAddress({ city, lines }: { city: string; lines: string[] }) {
  return (
    <div>
      <h4 className="mb-14 text-[16px] font-medium text-white">{city}</h4>
      <p className="max-w-[270px] text-[16px] leading-[1.32] text-white/62">
        {lines.map((line) => (
          <span key={line}>
            {line}
            <br />
          </span>
        ))}
      </p>
    </div>
  );
}

function FooterColumn({
  title,
  links,
  widthClass,
}: {
  title: string;
  links: { label: string; href: string }[];
  widthClass: string;
}) {
  return (
    <div>
      <h4 className="mb-5 text-[16px] font-medium text-white">{title}</h4>
      <ul className="space-y-[13px]">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className={`group flex items-start justify-between gap-5 text-[16px] leading-[1.28] text-white/62 transition hover:text-[#00B4FD] ${widthClass}`}
            >
              <span>{link.label}</span>
              <span className="shrink-0 text-[20px] leading-none text-[#00B4FD] transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
