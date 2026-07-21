import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Solution – NeaPure Smart Water Care Platform",
  description:
    "NeaPure transforms traditional water purifier ownership into a connected digital service experience.",
};

const crystalStyles = `
  @keyframes diamond-shine {
    0% { transform: translateX(-100%) rotate(25deg); }
    100% { transform: translateX(200%) rotate(25deg); }
  }
  @keyframes diamond-pulse {
    0%, 100% { opacity: 0; }
    50% { opacity: 1; }
  }
  .crystal-card {
    position: relative;
    overflow: hidden;
    transition: transform 0.35s cubic-bezier(0.23, 1, 0.32, 1),
                box-shadow 0.35s cubic-bezier(0.23, 1, 0.32, 1),
                border-color 0.35s ease;
  }
  .crystal-card::before {
    content: "";
    position: absolute;
    top: -50%;
    left: -50%;
    width: 40%;
    height: 200%;
    background: linear-gradient(
      105deg,
      transparent 40%,
      rgba(255, 255, 255, 0.12) 45%,
      rgba(255, 255, 255, 0.25) 50%,
      rgba(255, 255, 255, 0.12) 55%,
      transparent 60%
    );
    transform: translateX(-100%) rotate(25deg);
    transition: none;
    pointer-events: none;
    z-index: 1;
  }
  .crystal-card::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    opacity: 0;
    transition: opacity 0.35s ease;
    background: linear-gradient(
      135deg,
      rgba(56, 189, 248, 0.06) 0%,
      transparent 40%,
      transparent 60%,
      rgba(56, 189, 248, 0.06) 100%
    );
    pointer-events: none;
    z-index: 0;
  }
  .crystal-card:hover {
    transform: translateY(-4px);
    box-shadow:
      0 8px 30px rgba(56, 189, 248, 0.08),
      0 2px 8px rgba(0, 0, 0, 0.04);
    border-color: rgba(56, 189, 248, 0.25);
  }
  .crystal-card:hover::before {
    animation: diamond-shine 0.7s cubic-bezier(0.23, 1, 0.32, 1) forwards;
  }
  .crystal-card:hover::after {
    opacity: 1;
  }
  .crystal-card > * {
    position: relative;
    z-index: 2;
  }
`;

const benefits = [
  { icon: "🛡️", title: "Digital Warranty", desc: "All your product warranties stored digitally, always accessible." },
  { icon: "📱", title: "QR Product Registration", desc: "Instant product registration by scanning the QR code on your purifier." },
  { icon: "🔧", title: "Certified Installation", desc: "Professional installation by NeaPure-certified technicians." },
  { icon: "📋", title: "Service Tracking", desc: "Real-time visibility into every service request and its status." },
  { icon: "🔔", title: "Reminder Notifications", desc: "Timely alerts for filter changes, servicing, and warranty renewals." },
  { icon: "📦", title: "Genuine Replacement Kits", desc: "Authentic NeaPure replacement parts delivered to your doorstep." },
  { icon: "📜", title: "Complete Service History", desc: "A full record of every service, repair, and replacement — always on hand." },
];

export default function SolutionPage() {
  return (
    <main className="flex flex-col">
      {/* eslint-disable-next-line react/no-danger */}
      <style dangerouslySetInnerHTML={{ __html: crystalStyles }} />
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white px-6 py-20 text-center dark:from-blue-950 dark:to-transparent">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          NeaPure Smart Water Care Platform
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
          More Than a Water Purifier. A Complete Water Care Ecosystem.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/70">
          NeaPure transforms traditional water purifier ownership into a connected
          digital service experience — from purchase to maintenance and replacement.
        </p>
      </section>

      {/* Ecosystem Diagram */}
      <section className="px-6 py-16 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          The NeaPure Ecosystem
        </h2>
        <div className="mx-auto mt-8 max-w-4xl overflow-x-auto rounded-2xl border border-foreground/10 bg-background p-6 shadow-sm">
          <svg
            viewBox="0 0 800 520"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto w-full max-w-2xl"
            aria-label="NeaPure Ecosystem Architecture Diagram"
          >
            {/* Connector lines — drawn first so nodes layer on top */}
            {/* Customer → Channels group */}
            <line x1="400" y1="56" x2="400" y2="78" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Channels group → Smart Care Platform */}
            <line x1="400" y1="178" x2="400" y2="226" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Smart Care Platform → Interfaces group */}
            <line x1="400" y1="284" x2="400" y2="330" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Interfaces group → Genuine Kits & Service */}
            <line x1="400" y1="430" x2="400" y2="464" stroke="#94a3b8" strokeWidth="1.5" />

            {/* Arrowheads */}
            <polygon points="396,80 400,72 404,80" fill="#94a3b8" />
            <polygon points="396,228 400,220 404,228" fill="#94a3b8" />
            <polygon points="396,332 400,324 404,332" fill="#94a3b8" />
            <polygon points="396,466 400,458 404,466" fill="#94a3b8" />

            {/* Group: Channels */}
            <rect x="100" y="78" width="600" height="100" rx="12" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1" />
            <text x="400" y="98" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0284c7" letterSpacing="0.05em">CHANNELS</text>

            {/* Group: Interfaces */}
            <rect x="100" y="330" width="600" height="100" rx="12" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="1" />
            <text x="400" y="350" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0284c7" letterSpacing="0.05em">INTERFACES</text>

            {/* Node: CUSTOMER */}
            <rect x="320" y="16" width="160" height="40" rx="8" fill="#0f172a" />
            <text x="400" y="41" textAnchor="middle" fontSize="13" fontWeight="600" fill="#f8fafc" letterSpacing="0.04em">CUSTOMER</text>

            {/* Channel nodes */}
            <rect x="136" y="110" width="140" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="206" y="137" textAnchor="middle" fontSize="12" fontWeight="500" fill="#334155">Website</text>

            <rect x="330" y="110" width="140" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="400" y="137" textAnchor="middle" fontSize="12" fontWeight="500" fill="#334155">Mobile App</text>

            <rect x="524" y="110" width="140" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="594" y="137" textAnchor="middle" fontSize="12" fontWeight="500" fill="#334155">QR Registration</text>

            {/* Node: Smart Care Platform */}
            <rect x="280" y="226" width="240" height="58" rx="10" fill="#0ea5e9" />
            <text x="400" y="251" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff" letterSpacing="0.03em">Smart Care Platform</text>
            <text x="400" y="268" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.75)">Central Hub</text>

            {/* Interface nodes */}
            <rect x="136" y="362" width="140" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="206" y="389" textAnchor="middle" fontSize="12" fontWeight="500" fill="#334155">Technician</text>

            <rect x="330" y="362" width="140" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="400" y="389" textAnchor="middle" fontSize="12" fontWeight="500" fill="#334155">Admin CRM</text>

            <rect x="524" y="362" width="140" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <text x="594" y="389" textAnchor="middle" fontSize="12" fontWeight="500" fill="#334155">Dealer Portal</text>

            {/* Node: Genuine Kits & Service */}
            <rect x="280" y="464" width="240" height="44" rx="8" fill="#0f172a" />
            <text x="400" y="491" textAnchor="middle" fontSize="13" fontWeight="600" fill="#f8fafc" letterSpacing="0.04em">Genuine Kits &amp; Service</text>
          </svg>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="bg-foreground/[0.03] px-6 py-20 dark:bg-foreground/[0.05]">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-foreground">
            Key Benefits
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="crystal-card rounded-xl border border-foreground/10 bg-background p-6 shadow-sm"
              >
                <span className="text-3xl">{b.icon}</span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">
                  {b.title}
                </h3>
                <p className="mt-1 text-sm text-foreground/60">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
