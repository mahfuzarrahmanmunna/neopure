import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Smart Care Ecosystem – NeaPure",
  description:
    "The complete ownership journey — from purchase to maintenance, every step digitally tracked by NeaPure.",
};

const timelineSteps = [
  {
    num: "01",
    title: "Buy",
    desc: "Purchase your NeaPure purifier online or through an authorized dealer.",
    accent: "#0ea5e9",
  },
  {
    num: "02",
    title: "Install",
    desc: "A certified technician installs and sets up your purifier at your home.",
    accent: "#38bdf8",
  },
  {
    num: "03",
    title: "Activate",
    desc: "Scan the QR code to activate your warranty and register on the Smart Care Platform.",
    accent: "#7dd3fc",
  },
  {
    num: "04",
    title: "Care Reminder",
    desc: "Receive timely notifications for filter changes, servicing, and maintenance.",
    accent: "#0ea5e9",
  },
  {
    num: "05",
    title: "Book Service",
    desc: "Schedule a service visit directly through the platform with a few taps.",
    accent: "#38bdf8",
  },
  {
    num: "06",
    title: "Technician Visit",
    desc: "Track the technician in real time and get service completion updates instantly.",
    accent: "#7dd3fc",
  },
  {
    num: "07",
    title: "Service History",
    desc: "Access a complete digital record of every service, repair, and replacement.",
    accent: "#0ea5e9",
  },
  {
    num: "08",
    title: "Buy Genuine Kit",
    desc: "Order authentic NeaPure replacement kits delivered right to your doorstep.",
    accent: "#38bdf8",
  },
  {
    num: "09",
    title: "Renew / Upgrade",
    desc: "Renew your warranty or upgrade to a newer model — all managed digitally.",
    accent: "#7dd3fc",
  },
];

const timelineStyles = `
  .eco-timeline {
    position: relative;
    padding: 2rem 0;
  }
  .eco-timeline::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(to bottom, transparent, #cbd5e1 5%, #cbd5e1 95%, transparent);
    transform: translateX(-50%);
  }
  .eco-step {
    position: relative;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
    padding: 1rem 0;
  }
  .eco-step:nth-child(odd) .eco-content { grid-column: 1; text-align: right; }
  .eco-step:nth-child(odd) .eco-spacer  { grid-column: 2; }
  .eco-step:nth-child(even) .eco-spacer  { grid-column: 1; }
  .eco-step:nth-child(even) .eco-content { grid-column: 2; text-align: left; }

  .eco-node {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.625rem;
    font-weight: 700;
    color: #fff;
    z-index: 2;
    box-shadow: 0 0 0 3px #f8fafc, 0 0 0 4px #e2e8f0;
  }
  .eco-num {
    font-size: 1.5rem;
    font-weight: 800;
    line-height: 1;
    opacity: 0.10;
    letter-spacing: -0.02em;
  }
  .eco-title {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--foreground);
    margin-top: 0.25rem;
  }
  .eco-desc {
    font-size: 0.875rem;
    line-height: 1.65;
    color: color-mix(in srgb, var(--foreground) 55%, transparent);
    margin-top: 0.375rem;
  }

  @media (max-width: 768px) {
    .eco-timeline::before { left: 22px; }
    .eco-step {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      padding-left: 48px;
      gap: 0.5rem;
    }
    .eco-step:nth-child(odd) .eco-content,
    .eco-step:nth-child(even) .eco-content {
      text-align: left;
      grid-column: unset;
    }
    .eco-step .eco-spacer { display: none; }
    .eco-node {
      left: 22px;
      top: 1.5rem;
      transform: translate(-50%, 0);
    }
  }
`;

export default function EcosystemPage() {
  return (
    <main className="flex flex-col">
      {/* eslint-disable-next-line react/no-danger */}
      <style dangerouslySetInnerHTML={{ __html: timelineStyles }} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white px-6 py-20 text-center dark:from-blue-950 dark:to-transparent">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Our Smart Care Ecosystem
        </p>
        <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
          The Complete Ownership Journey
        </h1>
      </section>

      {/* Timeline */}
      <section className="px-6 py-12">
        <div className="eco-timeline mx-auto max-w-4xl">
          {timelineSteps.map((step) => (
            <div key={step.num} className="eco-step">
              <div className="eco-content">
                <div className="eco-num" style={{ color: step.accent }}>
                  {step.num}
                </div>
                <h3 className="eco-title">{step.title}</h3>
                <p className="eco-desc">{step.desc}</p>
              </div>
              <div className="eco-spacer" />
              <div
                className="eco-node"
                style={{ background: step.accent }}
              >
                {step.num}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Section */}
      <section className="bg-foreground/[0.03] px-6 py-20 dark:bg-foreground/[0.05]">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/40">
            <svg
              className="h-6 w-6 text-blue-600 dark:text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Digitally Recorded. Transparent by Default.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-foreground/60">
            Every customer interaction is digitally recorded to ensure better
            service, transparency, and long-term trust.
          </p>
          <div className="mx-auto mt-10 grid max-w-lg grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                100%
              </p>
              <p className="mt-1 text-sm text-foreground/50">Digital Trace</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                Real-Time
              </p>
              <p className="mt-1 text-sm text-foreground/50">Service Logs</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                Full
              </p>
              <p className="mt-1 text-sm text-foreground/50">Transparency</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
