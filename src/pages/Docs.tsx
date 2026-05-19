import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Search, Code, Sparkles, Rocket, Database, Shield, Smartphone, Bolt } from "../lib/icons";

const sections = [
  {
    title: "Getting started",
    icon: Sparkles,
    items: ["Introduction", "Quickstart", "Your first project", "Authentication"],
  },
  {
    title: "AI Generation",
    icon: Bolt,
    items: ["Prompt patterns", "Multi-step prompts", "Streaming output", "Memory & RAG"],
  },
  {
    title: "Backend",
    icon: Database,
    items: ["Schema design", "API generation", "Webhooks", "Migrations"],
  },
  {
    title: "Mobile",
    icon: Smartphone,
    items: ["Expo project", "APK builds", "Push notifications", "OTA updates"],
  },
  {
    title: "Deploy",
    icon: Rocket,
    items: ["Vercel", "Netlify", "Railway", "Docker & Kubernetes"],
  },
  {
    title: "Security",
    icon: Shield,
    items: ["JWT & OAuth", "Rate limiting", "Secret management", "OWASP scanner"],
  },
];

export default function Docs() {
  const [active, setActive] = useState("Quickstart");

  return (
    <div className="bg-aurora min-h-screen text-white">
      <Navbar />
      <div className="pt-28 pb-16">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[260px_1fr] gap-10">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-2 px-3 h-9 rounded-lg bg-white/5 border border-white/10 text-sm text-white/50 mb-4">
              <Search size={14} />
              <input
                className="bg-transparent outline-none w-full placeholder:text-white/40 text-white/85"
                placeholder="Search docs…"
              />
              <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 border border-white/10">/</kbd>
            </div>
            {sections.map((s) => (
              <div key={s.title} className="mb-5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-white/45 mb-2">
                  <s.icon size={12} className="text-violet-bright" /> {s.title}
                </div>
                <ul className="space-y-0.5">
                  {s.items.map((i) => (
                    <li key={i}>
                      <button
                        onClick={() => setActive(i)}
                        className={`w-full text-left text-sm px-2.5 py-1.5 rounded-md ${
                          active === i ? "bg-white/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {i}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>

          <article className="max-w-3xl">
            <div className="text-xs text-violet-bright/80 uppercase tracking-widest">Getting started</div>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight">{active}</h1>
            <p className="mt-3 text-white/65">
              Spin up your first AI-generated full-stack app in under 60 seconds. This guide walks you through
              creating a project, watching agents code in real time, and deploying to a public URL.
            </p>

            <Heading id="install">1. Install the Nexus CLI</Heading>
            <CodeBlock>{`# install
npm i -g @nexusai/cli

# log in
nexus login`}</CodeBlock>

            <Heading id="generate">2. Generate your first project</Heading>
            <CodeBlock>{`nexus new "food delivery app for my city with live tracking"
# → planner picks stack, agents start writing files
# → preview opens at http://localhost:3000`}</CodeBlock>

            <Heading id="deploy">3. Deploy with one command</Heading>
            <CodeBlock>{`nexus deploy --provider vercel
# ✓ Build passed
# ✓ Tests passed (142)
# ✓ Live: https://food-mumbai.nexus.app`}</CodeBlock>

            <Heading id="api">API example</Heading>
            <p className="text-white/65 mt-2">
              Trigger a generation programmatically using our REST API.
            </p>
            <CodeBlock>{`curl -X POST https://api.nexusai.app/v1/generate \\
  -H "Authorization: Bearer $NEXUS_API_KEY" \\
  -d '{
    "prompt": "school management system",
    "stack": "nextjs+postgres",
    "deploy": "vercel"
  }'`}</CodeBlock>

            <div className="mt-10 rounded-2xl border-gradient bg-ink-900 p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-violet/20 grid place-items-center text-violet-bright">
                  <Code size={18} />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Need help?</h3>
                  <p className="text-sm text-white/65 mt-1">
                    Join our Discord community of 12,000+ builders or email support@nexusai.app.
                  </p>
                  <div className="mt-4 flex gap-2">
                    <a href="#" className="btn-primary text-sm rounded-lg px-3.5 py-2 text-white">Join Discord</a>
                    <a href="#" className="text-sm rounded-lg px-3.5 py-2 border border-white/10 text-white/85 hover:bg-white/5">Email support</a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Heading({ children, id }: { children: any; id: string }) {
  return (
    <h2 id={id} className="text-xl font-semibold text-white mt-10 mb-2 scroll-mt-32">
      {children}
    </h2>
  );
}

function CodeBlock({ children }: { children: string }) {
  return (
    <div className="mt-3 rounded-xl border border-white/10 bg-ink-900 overflow-hidden">
      <div className="h-8 flex items-center gap-2 px-3 border-b border-white/10 bg-ink-850 text-xs text-white/45">
        <span className="window-dot bg-red-400/70" />
        <span className="window-dot bg-yellow-400/70" />
        <span className="window-dot bg-emerald-400/70" />
        <span className="ml-2">terminal</span>
      </div>
      <pre className="p-4 font-mono text-[12.5px] leading-relaxed text-emerald-300/90 whitespace-pre-wrap">{children}</pre>
    </div>
  );
}
