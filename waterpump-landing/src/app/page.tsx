import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BatteryCharging,
  CheckCircle2,
  Clock,
  Cpu,
  Gauge,
  ShieldCheck,
  Waves,
} from "lucide-react";

const features = [
  {
    title: "Smart Flow Intelligence",
    description:
      "Adaptive algorithms modulate flow rates based on live demand to reduce energy consumption by up to 32%.",
    icon: Gauge,
  },
  {
    title: "Predictive Maintenance",
    description:
      "Edge sensors feed a digital twin that forecasts seal wear, vibration, and cavitation weeks in advance.",
    icon: Activity,
  },
  {
    title: "Remote Command Center",
    description:
      "Encrypted cloud portal delivers real-time diagnostics, alarm routing, and remote start/stop coordination.",
    icon: Cpu,
  },
  {
    title: "Fail-Safe Architecture",
    description:
      "Triple-redundant controls, self-purging valves, and OTA firmware updates keep uptime at 99.98%.",
    icon: ShieldCheck,
  },
];

const specifications = [
  { label: "Max Flow Rate", value: "1,850 GPM" },
  { label: "Operating Pressure", value: "up to 24 bar" },
  { label: "Motor Output", value: "30 – 150 HP VFD" },
  { label: "Material", value: "316L Stainless & Duplex" },
  { label: "Ingress Rating", value: "IP68 / NEMA 6P" },
  { label: "Warranty", value: "5 years comprehensive" },
];

const industries = [
  "Desalination & Water Treatment Plants",
  "Agricultural Irrigation Networks",
  "District Cooling & HVAC Systems",
  "Mining Dewatering Operations",
  "Municipal Wastewater Facilities",
  "Fire Safety & Emergency Backup",
];

const testimonials = [
  {
    quote:
      "We cut unscheduled downtime to zero and trimmed power usage by 28% within the first quarter. The analytics dashboard is a game changer for our field engineers.",
    name: "Priya Raman",
    role: "Director of Operations, HydroCore Utilities",
  },
  {
    quote:
      "AquaPulse Pro’s redundancy and automatic switchover saved us during a major power fluctuation. Support had a firmware patch deployed in under an hour.",
    name: "Miguel Alvarez",
    role: "Plant Manager, Norte Mining Group",
  },
];

const metrics = [
  { value: "99.98%", label: "Uptime Achieved" },
  { value: "28%", label: "Energy Savings" },
  { value: "17 min", label: "Average Alert Response" },
  { value: "56%", label: "Maintenance Reduction" },
];

const faqs = [
  {
    question: "How quickly can AquaPulse Pro be deployed on site?",
    answer:
      "Modular skids ship in 14 days. Our commissioning engineers complete on-site calibration and SCADA integration within 48 hours of delivery.",
  },
  {
    question: "Does the platform integrate with existing SCADA systems?",
    answer:
      "Yes. We support Modbus TCP, OPC UA, BACnet/IP, and custom REST webhooks. A dedicated API gateway lets you stream telemetry into existing dashboards.",
  },
  {
    question: "What cybersecurity protections are in place?",
    answer:
      "TLS 1.3 encrypted tunnels, hardware root of trust, role-based access, and automated credential rotation exceed ISA/IEC 62443 standards.",
  },
  {
    question: "Can pumps run in extreme environments?",
    answer:
      "The AquaShield enclosure is salt-mist certified, vibration dampened, and rated for -20°C to 60°C ambient temperature with optional arctic kits.",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-[#020617] text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-cyan-500/30 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-blue-500/20 blur-[160px]" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-500/10" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-32 px-6 pb-24 pt-12 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-16">
          <nav className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-4 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10">
                <Image
                  src="/logo.svg"
                  alt="AquaPulse Pro logo"
                  fill
                  sizes="40px"
                  priority
                />
              </div>
              <div>
                <p className="text-lg font-semibold tracking-tight">
                  AquaPulse Pro
                </p>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                  Intelligent Pump Systems
                </p>
              </div>
            </div>
            <div className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
              <a href="#features" className="transition hover:text-white">
                Features
              </a>
              <a href="#industries" className="transition hover:text-white">
                Industries
              </a>
              <a href="#specs" className="transition hover:text-white">
                Specs
              </a>
              <a href="#faqs" className="transition hover:text-white">
                FAQ
              </a>
            </div>
            <Link
              href="#demo"
              className="group inline-flex items-center gap-2 rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Request Demo
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </nav>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-8 py-16 backdrop-blur">
            <div className="absolute right-0 top-0 h-full w-[45%]">
              <div className="relative h-full w-full">
                <Image
                  src="/hero-pump.svg"
                  alt="AquaPulse Pro pump assembly"
                  fill
                  className="object-contain object-right"
                  sizes="(min-width: 1024px) 45vw, 60vw"
                  priority
                />
              </div>
            </div>
            <div className="max-w-xl space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
                Next-Gen Hydraulics
              </span>
              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Precision Flow. Predictive Intelligence. Mission-Ready Pumps.
              </h1>
              <p className="text-lg text-slate-300">
                AquaPulse Pro combines industrial-grade pumping hardware with a
                cloud-native control layer, delivering the safest and most
                energy-efficient water management platform ever built.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="#demo"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                >
                  Schedule a consultation
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
                <Link
                  href="#specs"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/60 hover:text-cyan-200"
                >
                  Download spec sheet
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-8 text-sm text-slate-300">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-cyan-300" />
                  ISO 9001 & NSF 61 certified manufacturing
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-cyan-300" />
                  24/7 command center with 17m avg response
                </div>
              </div>
            </div>
          </div>
        </header>

        <section id="features" className="space-y-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
                Intelligent Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">
                Engineered for performance, hardened for reality.
              </h2>
            </div>
            <Link
              href="#demo"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-white"
            >
              Explore pilot program
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-500/10"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl transition group-hover:bg-cyan-300/20" />
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/10">
                  <Icon className="h-6 w-6 text-cyan-300" />
                </div>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="specs" className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
              Unified Monitoring Suite
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Live telemetry, AI-assisted insights, and autonomous control.
            </h2>
            <p className="text-sm text-slate-300">
              The AquaPulse Nexus dashboard centralizes pump status, energy
              usage, site alarms, and maintenance workflows. View live
              performance overlays, dispatch field crews, and push over-the-air
              updates without downtime.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                <BarChart3 className="mt-1 h-5 w-5 text-cyan-300" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Fleet-wide analytics
                  </p>
                  <p className="text-xs text-slate-400">
                    Benchmark efficiency across locations and automate
                    performance reports.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                <BatteryCharging className="mt-1 h-5 w-5 text-cyan-300" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Energy IQ optimizer
                  </p>
                  <p className="text-xs text-slate-400">
                    Machine learning tunes drive speeds to reduce peak demand
                    charges.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4 sm:grid-cols-2">
              {metrics.map(({ value, label }) => (
                <div key={label} className="space-y-1">
                  <p className="text-3xl font-semibold text-white">{value}</p>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
              Technical Specifications
            </p>
            <ul className="space-y-3">
              {specifications.map(({ label, value }) => (
                <li
                  key={label}
                  className="flex items-center justify-between rounded-2xl border border-white/5 bg-slate-900/40 px-4 py-3 text-sm"
                >
                  <span className="text-slate-300">{label}</span>
                  <span className="font-semibold text-white">{value}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3 rounded-2xl border border-cyan-400/40 bg-cyan-500/10 p-4 text-sm text-cyan-100">
              <Waves className="h-5 w-5" />
              Meets NSF 61 potable water standards with corrosion-proof
              AquaShield coating.
            </div>
          </div>
        </section>

        <section id="industries" className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
              Built For Critical Missions
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              One platform, trusted across demanding water infrastructures.
            </h2>
            <p className="text-sm text-slate-300">
              AquaPulse Pro adapts to your environment with modular impellers,
              intelligent drives, and sealed enclosures engineered for any
              installation.
            </p>
            <div className="space-y-4">
              {industries.map((industry) => (
                <div
                  key={industry}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-4 text-sm text-slate-200"
                >
                  <CheckCircle2 className="mt-1 h-5 w-5 text-cyan-300" />
                  <span>{industry}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
              Customer Outcomes
            </p>
            <div className="space-y-6">
              {testimonials.map(({ quote, name, role }) => (
                <div key={name} className="space-y-3 rounded-2xl bg-slate-900/40 p-5">
                  <p className="text-sm leading-relaxed text-slate-200">
                    “{quote}”
                  </p>
                  <div className="text-xs uppercase tracking-[0.24em] text-cyan-200/80">
                    {name} • {role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="faqs"
          className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur lg:grid-cols-[0.9fr,1.1fr]"
        >
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
              Frequently Asked
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Everything you need to deploy AquaPulse Pro with confidence.
            </h2>
            <p className="text-sm text-slate-300">
              From compliance to integration, our solutions engineers guide the
              entire lifecycle — from feasibility study to remote monitoring.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map(({ question, answer }) => (
              <div
                key={question}
                className="rounded-2xl border border-white/10 bg-slate-900/40 p-5"
              >
                <p className="text-sm font-semibold text-white">{question}</p>
                <p className="mt-2 text-sm text-slate-300">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="demo"
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/20 via-cyan-500/10 to-transparent p-8 backdrop-blur"
        >
          <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="absolute -left-12 bottom-0 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">
                Talk to Engineering
              </p>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Schedule a live walkthrough with our reliability experts.
              </h2>
              <p className="text-sm text-slate-200">
                Share your flow requirements, site constraints, and uptime
                targets. We’ll deliver a tailored performance roadmap within 72
                hours.
              </p>
              <div className="flex items-center gap-6 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-cyan-200" />
                  Certified pump engineers
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-cyan-200" />
                  On-site audits in 7 days
                </div>
              </div>
            </div>
            <form className="w-full max-w-md space-y-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  placeholder="Jordan Blake"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Business Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="engineering@company.com"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="flow" className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Target Flow Rate
                </label>
                <input
                  id="flow"
                  name="flow"
                  placeholder="e.g., 1,200 GPM"
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="message" className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Project Overview
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Share installation details, timeline, and current challenges."
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                Submit request
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-[11px] leading-relaxed text-slate-400">
                By submitting, you agree to the AquaPulse service terms and our
                2-hour SLA for enterprise support onboarding.
              </p>
            </form>
          </div>
        </section>

        <footer className="flex flex-col gap-6 border-t border-white/10 pt-10 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9">
              <Image src="/logo.svg" alt="AquaPulse Pro" fill sizes="36px" />
            </div>
            <div>
              <p className="font-semibold text-white">AquaPulse Pro</p>
              <p className="uppercase tracking-[0.24em]">Flow Intelligence™</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-xs">
            <Link href="mailto:sales@aquapulsepro.com" className="hover:text-white">
              sales@aquapulsepro.com
            </Link>
            <span className="hidden text-white/20 sm:inline">|</span>
            <Link href="tel:+18004551234" className="hover:text-white">
              +1 (800) 455-1234
            </Link>
            <span className="hidden text-white/20 sm:inline">|</span>
            <Link href="#specs" className="hover:text-white">
              Compliance Docs
            </Link>
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} AquaPulse Technologies. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
