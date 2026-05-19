import { useEffect, useState } from "react";
import { Link, useRouter } from "../lib/router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Sparkles,
  Bolt,
  Brain,
  Code,
  Database,
  Smartphone,
  Globe,
  Lock,
  Layers,
  Shield,
  Rocket,
  Check,
  Arrow,
  Play,
  Terminal,
  Eye,
} from "../lib/icons";

const promptExamples = [
  "Create a food delivery app for my city with live tracking",
  "Build a school management system with attendance and grades",
  "Design a portfolio website for a wedding photographer",
  "Make a SaaS for booking yoga classes with Stripe payments",
  "Launch a marketplace for handmade crafts with seller dashboards",
];

export default function Landing() {
  return (
    <div className="bg-aurora min-h-screen text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <LogoStrip />
      <Features />
      <HowItWorks />
      <ProductShowcase />
      <AgentsSection />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

function Hero() {
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const { navigate } = useRouter();

  useEffect(() => {
    const target = promptExamples[idx];
    let i = 0;
    setTyped("");
    const tick = setInterval(() => {
      i++;
      setTyped(target.slice(0, i));
      if (i >= target.length) {
        clearInterval(tick);
        setTimeout(() => setIdx((p) => (p + 1) % promptExamples.length), 1800);
      }
    }, 26);
    return () => clearInterval(tick);
  }, [idx]);

  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] opacity-60" />
      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-white/70 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Now with autonomous Devin-grade AI agents
          <Arrow size={12} />
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
          One prompt.
          <br />
          A complete <span className="text-gradient">full-stack product.</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-white/65 max-w-2xl mx-auto">
          Nexus AI generates the frontend, backend, database, authentication, mobile app, and
          deploys the live URL — automatically. From idea to launch in minutes.
        </p>

        {/* Prompt mock */}
        <div className="mt-10 max-w-3xl mx-auto">
          <div className="relative rounded-2xl border-gradient bg-ink-900/80 backdrop-blur-xl p-1.5 shadow-[0_30px_80px_-20px_rgba(139,92,246,0.45)]">
            <div className="rounded-xl bg-ink-900 p-4 sm:p-5 text-left">
              <div className="flex items-center gap-2 text-xs text-white/45 mb-3">
                <Sparkles size={14} className="text-violet-bright" />
                Describe your idea — Nexus does the rest
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 text-base sm:text-lg text-white/90 min-h-[28px]">
                  <span className="cursor-blink">{typed}</span>
                </div>
                <button
                  onClick={() => navigate("/generator")}
                  className="btn-primary shrink-0 rounded-lg px-4 py-2.5 text-sm font-medium text-white flex items-center gap-1.5"
                >
                  Generate <Arrow size={14} />
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {["React + Next.js", "Postgres", "Auth", "Stripe", "Mobile app"].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/65"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-3">
            <Link
              to="/generator"
              className="btn-primary rounded-xl px-5 py-3 text-sm font-medium text-white inline-flex items-center gap-2"
            >
              Start building free <Arrow size={16} />
            </Link>
            <a
              href="#how"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("how")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-xl px-5 py-3 text-sm font-medium text-white/80 hover:text-white inline-flex items-center gap-2 border border-white/10 hover:bg-white/5"
            >
              <Play size={14} /> Watch demo
            </a>
          </div>
          <div className="mt-4 text-xs text-white/45">No credit card · 3 free projects · MIT-licensed output</div>
        </div>

        <FloatingPreview />
      </div>
    </section>
  );
}

function FloatingPreview() {
  return (
    <div className="mt-20 relative max-w-5xl mx-auto">
      <div className="absolute -inset-x-10 -top-10 h-80 bg-gradient-to-r from-violet/30 via-cyan-bright/20 to-pink-bright/20 blur-3xl opacity-50 rounded-full" />
      <div className="relative rounded-2xl border border-white/10 bg-ink-900 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.8)] overflow-hidden">
        <div className="h-9 border-b border-white/10 flex items-center gap-2 px-3 bg-ink-850">
          <span className="window-dot bg-red-400/70" />
          <span className="window-dot bg-yellow-400/70" />
          <span className="window-dot bg-emerald-400/70" />
          <div className="mx-auto text-xs text-white/40">studio.nexusai.app/projects/food-delivery</div>
        </div>
        <div className="grid grid-cols-12">
          {/* file tree */}
          <div className="col-span-3 border-r border-white/10 p-3 text-xs text-white/55 bg-ink-900 hidden sm:block">
            <div className="text-white/40 mb-2 px-1">EXPLORER</div>
            {[
              ["📁", "app/"],
              ["  📁", "(routes)"],
              ["    📄", "page.tsx"],
              ["    📄", "menu.tsx"],
              ["    📄", "checkout.tsx"],
              ["  📁", "api/"],
              ["    📄", "orders.ts"],
              ["    📄", "auth.ts"],
              ["📁", "prisma/"],
              ["  📄", "schema.prisma"],
              ["📁", "mobile/"],
              ["  📄", "App.tsx"],
              ["📄", "Dockerfile"],
              ["📄", "README.md"],
            ].map(([i, f], k) => (
              <div key={k} className={`py-0.5 ${f === "page.tsx" ? "text-violet-bright" : ""}`}>
                <span className="opacity-60">{i}</span> {f}
              </div>
            ))}
          </div>
          {/* code */}
          <div className="col-span-12 sm:col-span-5 border-r border-white/10 p-4 font-mono text-[12.5px] leading-relaxed text-white/75 bg-ink-900 min-h-[320px]">
            <pre className="whitespace-pre-wrap">
{`export default function MenuPage() {
  const { data, isLoading } = useMenu();
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">
        Order from local restaurants
      </h1>
      <Filter onChange={setFilter} />
      <Grid>
        {data?.map(r => (
          <RestaurantCard
            key={r.id}
            name={r.name}
            eta={r.eta}
            rating={r.rating}
          />
        ))}
      </Grid>
    </main>
  );
}`}
            </pre>
            <div className="mt-3 h-1.5 w-full rounded-full bg-white/5 relative overflow-hidden indeterminate-bar" />
            <div className="mt-2 text-xs text-white/45">Nexus is generating menu.tsx…</div>
          </div>
          {/* preview */}
          <div className="col-span-12 sm:col-span-4 bg-gradient-to-br from-ink-850 to-ink-900 p-4 min-h-[320px]">
            <div className="rounded-lg bg-white text-slate-900 p-3 shadow-xl">
              <div className="text-[11px] uppercase tracking-wider text-violet-700">Live preview</div>
              <div className="mt-1 font-semibold">Hungry in Brooklyn?</div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {["🍕 Pizzeria", "🍣 Sakura", "🌮 Taqueria", "🍔 Burger Co"].map((n) => (
                  <div key={n} className="rounded-md bg-slate-100 p-2 text-xs">
                    {n}
                    <div className="text-[10px] text-slate-500 mt-1">⭐ 4.8 · 25 min</div>
                  </div>
                ))}
              </div>
              <button className="mt-3 w-full rounded-md bg-violet-600 text-white text-xs py-1.5">
                Order now
              </button>
            </div>
            <div className="mt-3 rounded-lg bg-ink-800 p-3 text-xs text-white/65 border border-white/5">
              <div className="flex items-center gap-2"><Rocket size={14} className="text-emerald-400"/> Deployed to <span className="text-emerald-300">food-delivery.nexus.app</span></div>
              <div className="mt-1 text-white/45">✓ Build passed · ✓ Tests · ✓ Lighthouse 98</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LogoStrip() {
  const logos = ["OpenAI", "Anthropic", "Google AI", "Vercel", "Netlify", "Railway", "AWS", "Supabase", "Postgres", "MongoDB"];
  return (
    <section className="py-10 border-y border-white/5 bg-ink-900/30">
      <div className="text-center text-xs uppercase tracking-widest text-white/40 mb-6">
        Powered by the world's most capable AI & infrastructure
      </div>
      <div className="relative overflow-hidden">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...logos, ...logos].map((l, i) => (
            <span key={i} className="text-xl font-semibold text-white/30">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: Brain, title: "AI Architecture Planner", desc: "Decomposes your idea into pages, components, APIs, and data models — automatically." },
    { icon: Code, title: "Full-Stack Code Generator", desc: "TypeScript + Next.js frontend, Express/Python backend, Prisma schemas, tested and clean." },
    { icon: Database, title: "Database & Auth", desc: "Postgres or MongoDB schemas with relations, JWT, Google OAuth, and email OTP built-in." },
    { icon: Smartphone, title: "Mobile App Generator", desc: "Convert any project into a React Native app. Get an APK + QR install in one click." },
    { icon: Rocket, title: "Auto Deployment", desc: "Push to Vercel, Netlify, Railway, or AWS — Dockerfiles and CI/CD generated for you." },
    { icon: Shield, title: "AI Security Scanner", desc: "OWASP checks, secret scanning, dependency audits, rate limiting — every generation." },
    { icon: Layers, title: "RAG + Vector Memory", desc: "Long-term project memory powered by LangChain and a built-in vector database." },
    { icon: Bolt, title: "Live Preview", desc: "Watch your product render and update in real time as the agent writes code." },
    { icon: Globe, title: "Multi-tenant SaaS", desc: "Each user owns their workspace, projects, billing, and team — enterprise ready." },
  ];
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Everything in the box"
          title={<>Replace your entire dev team <span className="text-gradient">with one prompt.</span></>}
          desc="Frontend, backend, database, auth, mobile, DevOps, security, and deployment — generated and orchestrated by autonomous agents."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl glass p-6 hover:bg-white/5 transition relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-violet/10 blur-3xl opacity-0 group-hover:opacity-100 transition" />
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet/30 to-cyan-bright/10 grid place-items-center text-violet-bright border border-white/10">
                <Icon size={18} />
              </div>
              <h3 className="mt-4 text-white font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm text-white/60 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", t: "Describe", d: "Type your idea in plain English. Nexus asks clarifying questions if needed." },
    { n: "02", t: "Plan", d: "An autonomous planner agent designs the architecture, schema, and routes." },
    { n: "03", t: "Generate", d: "Specialist agents write the frontend, backend, mobile app, and tests in parallel." },
    { n: "04", t: "Ship", d: "DevOps agent builds Docker images and deploys. You get a live URL + QR + GitHub repo." },
  ];
  return (
    <section id="how" className="py-24 sm:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="How it works"
          title={<>From a single sentence to <span className="text-gradient">a live product.</span></>}
          desc="Four steps. Fully autonomous. You stay in control with checkpoints, diffs, and a chat interface."
        />
        <div className="mt-16 grid md:grid-cols-4 gap-5 relative">
          <div className="hidden md:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet/40 to-transparent" />
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <div className="w-12 h-12 rounded-2xl bg-ink-900 border border-white/10 grid place-items-center text-violet-bright font-mono font-semibold relative z-10 animate-pulse-ring">
                {s.n}
              </div>
              <h3 className="mt-4 text-white font-semibold text-lg">{s.t}</h3>
              <p className="mt-1.5 text-sm text-white/55 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductShowcase() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeading
            eyebrow="The Studio"
            title={<>A workspace that <span className="text-gradient">codes with you.</span></>}
            desc="Live preview, file tree, terminal, deployment console, and chat — all in a single beautiful workspace. Inspect the diff before every commit."
            left
          />
          <ul className="mt-8 space-y-3">
            {[
              ["Real-time multi-file streaming", Eye],
              ["Inline AI fixes for any error", Bolt],
              ["Roll back any change with one click", Code],
              ["Branching, PRs, and GitHub sync", Terminal],
              ["Deploy to 8+ providers", Rocket],
            ].map(([t, Icon]: any) => (
              <li key={t} className="flex items-start gap-3 text-white/75 text-sm">
                <span className="mt-0.5 p-1 rounded-md bg-violet/15 text-violet-bright">
                  <Icon size={14} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 text-sm text-white/85 hover:text-white"
            >
              Tour the Studio <Arrow size={14} />
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-2xl border border-white/10 bg-ink-900 overflow-hidden shadow-2xl">
            <div className="h-9 px-3 flex items-center gap-2 border-b border-white/10 bg-ink-850">
              <span className="window-dot bg-red-400/70" />
              <span className="window-dot bg-yellow-400/70" />
              <span className="window-dot bg-emerald-400/70" />
              <div className="ml-3 text-xs text-white/45">Nexus Terminal</div>
            </div>
            <div className="p-4 font-mono text-[12.5px] leading-relaxed text-emerald-300/90 bg-ink-900 min-h-[320px]">
              <Line>$ nexus generate "school management system"</Line>
              <Line muted>↳ Planner: 14 modules, 26 routes, 9 models</Line>
              <Line muted>↳ Frontend: writing 38 components…</Line>
              <Line muted>↳ Backend: scaffolding 12 services…</Line>
              <Line muted>↳ Auth: JWT + Google OAuth ready</Line>
              <Line muted>↳ Tests: 142 passed, 0 failed</Line>
              <Line muted>↳ Docker: image built (218 MB)</Line>
              <Line muted>↳ Security: 0 critical, 0 high</Line>
              <Line>✓ Deployed to https://school.nexus.app</Line>
              <Line>$ <span className="cursor-blink"></span></Line>
            </div>
          </div>
          <div className="absolute -bottom-8 -right-6 w-44 rounded-2xl border border-white/10 bg-ink-900 p-4 shadow-2xl animate-float-slow hidden sm:block">
            <div className="text-xs text-white/45">Mobile build</div>
            <div className="mt-1 text-white font-semibold">school.apk</div>
            <div className="mt-3 h-24 rounded-md bg-gradient-to-br from-violet to-pink-bright grid place-items-center text-2xl">
              📲
            </div>
            <button className="mt-3 w-full text-xs btn-primary rounded-md py-1.5 text-white font-medium">
              Scan QR
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({ children, muted = false }: { children: any; muted?: boolean }) {
  return <div className={muted ? "text-white/55" : ""}>{children}</div>;
}

function AgentsSection() {
  const agents = [
    { n: "Planner", d: "Decomposes ideas into specs", c: "from-violet to-fuchsia-500" },
    { n: "Frontend", d: "Writes UI + design system", c: "from-cyan-400 to-blue-500" },
    { n: "Backend", d: "APIs, services, schemas", c: "from-emerald-400 to-teal-500" },
    { n: "Database", d: "Models, migrations, seeds", c: "from-amber-400 to-orange-500" },
    { n: "Tester", d: "Unit, e2e, integration", c: "from-rose-400 to-pink-500" },
    { n: "DevOps", d: "CI/CD, Docker, K8s", c: "from-sky-400 to-indigo-500" },
    { n: "Security", d: "OWASP, secrets, audits", c: "from-red-400 to-rose-500" },
    { n: "Debugger", d: "Detects & repairs errors", c: "from-lime-400 to-emerald-500" },
  ];
  return (
    <section className="py-24 sm:py-32 border-t border-white/5 relative">
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Autonomous AI Agents"
          title={<>A team of <span className="text-gradient">specialist agents</span>, orchestrated.</>}
          desc="Each agent is a domain expert. They collaborate over LangChain with shared memory, RAG, and vector context."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {agents.map((a) => (
            <div key={a.n} className="rounded-2xl glass p-5 hover:bg-white/5 transition group">
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${a.c} grid place-items-center`}>
                <Sparkles size={16} className="text-white" />
              </div>
              <div className="mt-4 text-white font-semibold">{a.n} Agent</div>
              <div className="text-sm text-white/55 mt-1">{a.d}</div>
              <div className="mt-3 text-[11px] text-emerald-300/80 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> online
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Pricing"
          title={<>Start free. <span className="text-gradient">Scale when you ship.</span></>}
          desc="Every plan includes the full agent suite, mobile generation, and deploy-to-anywhere."
        />
        <div className="mt-14 grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          <PriceCard
            name="Free"
            price="$0"
            tagline="For exploring ideas"
            features={["3 projects", "Community AI models", "Vercel deploy", "Source code download", "Community support"]}
            cta="Start free"
          />
          <PriceCard
            name="Pro"
            price="$29"
            tagline="For indie builders & startups"
            features={["Unlimited projects", "GPT-5 + Claude + Gemini", "All deploy targets", "Mobile APK generation", "GitHub sync & PRs", "Priority queue"]}
            cta="Upgrade to Pro"
            highlight
          />
          <PriceCard
            name="Team"
            price="$99"
            tagline="For teams shipping products"
            features={["Everything in Pro", "Unlimited team seats", "SSO + RBAC", "Private cloud deploy", "SLA + dedicated support", "Audit logs"]}
            cta="Talk to sales"
          />
        </div>
      </div>
    </section>
  );
}

function PriceCard({
  name,
  price,
  tagline,
  features,
  cta,
  highlight,
}: {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`relative rounded-2xl p-6 ${
        highlight
          ? "border-gradient bg-ink-900 shadow-[0_30px_80px_-30px_rgba(139,92,246,0.6)]"
          : "glass"
      }`}
    >
      {highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full bg-gradient-to-r from-violet to-pink-bright text-white">
          Most popular
        </div>
      )}
      <div className="text-white/65 text-sm">{name}</div>
      <div className="mt-2 flex items-end gap-1">
        <span className="text-4xl font-semibold text-white">{price}</span>
        <span className="text-sm text-white/45 mb-1">/mo</span>
      </div>
      <div className="text-sm text-white/55">{tagline}</div>
      <button
        className={`mt-5 w-full rounded-xl py-2.5 text-sm font-medium ${
          highlight ? "btn-primary text-white" : "border border-white/10 text-white hover:bg-white/5"
        }`}
      >
        {cta}
      </button>
      <div className="mt-6 space-y-3">
        {features.map((f) => (
          <div key={f} className="flex items-start gap-2 text-sm text-white/75">
            <span className="mt-0.5 text-violet-bright">
              <Check size={16} />
            </span>
            {f}
          </div>
        ))}
      </div>
    </div>
  );
}

function Testimonials() {
  const items = [
    { q: "Built our entire MVP in one weekend. Nexus is unfair.", a: "Maya Chen", r: "Founder, Stitch.io" },
    { q: "It generated our backend, mobile app, and Stripe flow. We just pressed deploy.", a: "Devon Park", r: "CTO, Lumen" },
    { q: "The agent debugger is sorcery. It fixed a race condition I hadn't even reported.", a: "Priya Raman", r: "Engineer, Vector Labs" },
    { q: "We moved from Lovable + Bolt to Nexus and never looked back. The mobile output is gold.", a: "Marco Silva", r: "Indie hacker" },
    { q: "Replaced 6 weeks of work for our client portal. Production-ready, not toy code.", a: "Sasha Kim", r: "Agency owner" },
    { q: "Security scans + auto-deploy + previews. This is what GitHub Copilot wishes it was.", a: "Theo Adams", r: "Staff Eng, Acme" },
  ];
  return (
    <section className="py-24 sm:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Builders love it"
          title={<>Trusted by <span className="text-gradient">12,400+ builders</span> last month.</>}
          desc=""
        />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((t) => (
            <div key={t.a} className="rounded-2xl glass p-6">
              <div className="text-yellow-400 text-sm">★★★★★</div>
              <p className="mt-3 text-white/85 leading-relaxed">"{t.q}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet to-cyan-bright grid place-items-center text-xs font-semibold text-white">
                  {t.a[0]}
                </div>
                <div>
                  <div className="text-sm text-white">{t.a}</div>
                  <div className="text-xs text-white/50">{t.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    ["Is the generated code mine?", "Yes — 100%. You get a clean MIT-licensed repo, full source, and the right to do anything with it."],
    ["Which AI models power Nexus?", "We orchestrate GPT-5, Claude 4, and Gemini 2.5 across our specialist agents, plus on-prem models for Team plans."],
    ["Where does my app get deployed?", "Vercel, Netlify, Railway, Render, AWS, GCP, or your own Kubernetes cluster — your choice."],
    ["Can I edit the code afterwards?", "Of course. You can edit in our Studio, push to GitHub, or download a ZIP and use any editor."],
    ["How is mobile generated?", "We compile a React Native / Expo project, generate an APK, and give you a QR install code."],
    ["Is my data secure?", "SOC 2 Type II, encryption at rest & in transit, secret vaulting, and an automated security scanner per generation."],
  ];
  return (
    <section className="py-24 sm:py-32 border-t border-white/5">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Questions, <span className="text-gradient">answered.</span></>}
          desc=""
        />
        <div className="mt-12 divide-y divide-white/5 rounded-2xl glass">
          {items.map(([q, a]) => (
            <Faq key={q} q={q} a={a} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((o) => !o)}
      className="w-full text-left px-6 py-5 group"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-white font-medium">{q}</span>
        <span className={`text-white/50 transition ${open ? "rotate-45" : ""}`}>
          <Plus />
        </span>
      </div>
      {open && <p className="mt-3 text-sm text-white/65 leading-relaxed">{a}</p>}
    </button>
  );
}

function Plus() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function CTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-3xl border-gradient bg-ink-900 p-10 sm:p-16 text-center">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute -inset-y-10 left-0 right-0 bg-gradient-to-r from-violet/20 via-cyan-bright/10 to-pink-bright/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Your next product is <span className="text-gradient">one prompt away.</span>
            </h2>
            <p className="mt-4 text-white/65 max-w-xl mx-auto">
              Stop wiring boilerplate. Let autonomous agents build, test, and ship while you focus on the idea.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/generator" className="btn-primary rounded-xl px-5 py-3 text-sm font-medium text-white">
                Start building free
              </Link>
              <Link to="/pricing" className="rounded-xl px-5 py-3 text-sm font-medium border border-white/10 text-white hover:bg-white/5">
                View pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  desc,
  left = false,
}: {
  eyebrow: string;
  title: any;
  desc?: any;
  left?: boolean;
}) {
  return (
    <div className={left ? "" : "text-center max-w-2xl mx-auto"}>
      <div className="text-xs uppercase tracking-widest text-violet-bright/80 mb-3">{eyebrow}</div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
        {title}
      </h2>
      {desc && <p className="mt-4 text-white/60">{desc}</p>}
    </div>
  );
}

// Lock unused import warnings
void Lock;
