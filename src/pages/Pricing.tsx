import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Check, Sparkles } from "../lib/icons";
import { useState } from "react";

export default function Pricing() {
  const [yearly, setYearly] = useState(true);
  const plans = [
    {
      name: "Free",
      price: yearly ? 0 : 0,
      tagline: "For exploring ideas",
      features: ["3 projects", "Community AI models", "Vercel deploy", "Source code download", "Community support"],
      cta: "Start free",
    },
    {
      name: "Pro",
      price: yearly ? 23 : 29,
      tagline: "For indie builders & startups",
      features: [
        "Unlimited projects",
        "GPT-5 + Claude 4 + Gemini 2.5",
        "All deployment targets",
        "Mobile APK generation",
        "GitHub sync & PRs",
        "Priority generation queue",
        "Custom domains",
      ],
      cta: "Upgrade to Pro",
      highlight: true,
    },
    {
      name: "Team",
      price: yearly ? 79 : 99,
      tagline: "For teams shipping products",
      features: [
        "Everything in Pro",
        "Unlimited team seats",
        "SSO & RBAC",
        "Private cloud deploy",
        "SLA + dedicated support",
        "Audit logs & analytics",
        "On-prem AI models",
      ],
      cta: "Talk to sales",
    },
  ];

  const compare = [
    ["AI generation credits", "100 / mo", "Unlimited", "Unlimited"],
    ["Projects", "3", "Unlimited", "Unlimited"],
    ["Team members", "1", "3", "Unlimited"],
    ["Mobile app generator", "—", "✓", "✓"],
    ["Custom domain", "—", "✓", "✓"],
    ["GitHub integration", "Read", "Read + Write", "Read + Write"],
    ["Deploy targets", "Vercel", "8 providers", "All + private cloud"],
    ["Security scanner", "Basic", "Advanced", "Advanced + SIEM"],
    ["Support", "Community", "Priority email", "Dedicated CSM"],
    ["SSO / SAML", "—", "—", "✓"],
    ["Audit logs", "—", "—", "✓"],
  ];

  return (
    <div className="bg-aurora min-h-screen text-white">
      <Navbar />
      <section className="pt-32 pb-12">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-white/70">
            <Sparkles size={12} className="text-violet-bright" /> Simple, usage-based pricing
          </div>
          <h1 className="mt-5 text-4xl sm:text-6xl font-semibold tracking-tight">
            Build for free. <span className="text-gradient">Pay when you launch.</span>
          </h1>
          <p className="mt-4 text-white/65 max-w-2xl mx-auto">
            Every plan includes the full agent suite, mobile generation, and one-click deploy. Cancel anytime.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 p-1 rounded-full bg-white/5 border border-white/10 text-sm">
            <button
              onClick={() => setYearly(false)}
              className={`px-4 py-1.5 rounded-full ${!yearly ? "bg-white/10 text-white" : "text-white/60"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`px-4 py-1.5 rounded-full ${yearly ? "bg-white/10 text-white" : "text-white/60"}`}
            >
              Yearly <span className="text-emerald-300 text-xs">−20%</span>
            </button>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-3 gap-5">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl p-7 ${
                p.highlight ? "border-gradient bg-ink-900 shadow-[0_40px_120px_-40px_rgba(139,92,246,0.6)]" : "glass"
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full bg-gradient-to-r from-violet to-pink-bright">
                  Most popular
                </div>
              )}
              <div className="text-white/65 text-sm">{p.name}</div>
              <div className="mt-2 flex items-end gap-1">
                <span className="text-5xl font-semibold text-white">${p.price}</span>
                <span className="text-sm text-white/45 mb-1.5">/mo</span>
              </div>
              <div className="text-sm text-white/55">{p.tagline}</div>
              <button
                className={`mt-6 w-full rounded-xl py-2.5 text-sm font-medium ${
                  p.highlight ? "btn-primary text-white" : "border border-white/10 text-white hover:bg-white/5"
                }`}
              >
                {p.cta}
              </button>
              <div className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <div key={f} className="flex items-start gap-2 text-sm text-white/75">
                    <span className="mt-0.5 text-violet-bright"><Check size={16} /></span>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Compare */}
      <section className="py-16 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Compare plans</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl glass">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-white/55">
                  <th className="px-5 py-4 font-medium">Feature</th>
                  <th className="px-5 py-4 font-medium">Free</th>
                  <th className="px-5 py-4 font-medium text-violet-bright">Pro</th>
                  <th className="px-5 py-4 font-medium">Team</th>
                </tr>
              </thead>
              <tbody className="text-white/85">
                {compare.map((row) => (
                  <tr key={row[0]} className="border-t border-white/5">
                    <td className="px-5 py-3 text-white/70">{row[0]}</td>
                    <td className="px-5 py-3">{row[1]}</td>
                    <td className="px-5 py-3 text-violet-bright">{row[2]}</td>
                    <td className="px-5 py-3">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
