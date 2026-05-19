import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { Link } from "../lib/router";
import { Plus, Sparkles, Rocket, Eye, Code, Globe, Smartphone, Chart, Bolt, Folder, Arrow } from "../lib/icons";

type Project = {
  id: string;
  name: string;
  type: "Web" | "Mobile" | "Full-stack";
  status: "Live" | "Building" | "Draft" | "Error";
  url: string;
  updated: string;
  emoji: string;
  stack: string[];
};

const seed: Project[] = [
  { id: "1", name: "Food Delivery — Mumbai", type: "Full-stack", status: "Live", url: "food-mumbai.nexus.app", updated: "2 hours ago", emoji: "🍔", stack: ["Next.js", "Postgres", "Stripe"] },
  { id: "2", name: "Wedding Photographer Portfolio", type: "Web", status: "Live", url: "lensandlove.nexus.app", updated: "Yesterday", emoji: "📷", stack: ["Astro", "Sanity"] },
  { id: "3", name: "School Management System", type: "Full-stack", status: "Building", url: "—", updated: "Just now", emoji: "🎓", stack: ["Next.js", "Postgres", "Auth"] },
  { id: "4", name: "Yoga Class Booking SaaS", type: "Full-stack", status: "Live", url: "asana.nexus.app", updated: "3 days ago", emoji: "🧘", stack: ["Remix", "Mongo", "Stripe"] },
  { id: "5", name: "Crafts Marketplace", type: "Full-stack", status: "Draft", url: "—", updated: "5 days ago", emoji: "🧶", stack: ["Next.js", "Postgres"] },
  { id: "6", name: "Personal Finance Tracker", type: "Mobile", status: "Error", url: "—", updated: "1 week ago", emoji: "💸", stack: ["Expo", "Supabase"] },
];

export default function Dashboard() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"All" | Project["status"]>("All");

  const filtered = seed.filter((p) => {
    const match = p.name.toLowerCase().includes(q.toLowerCase());
    const f = filter === "All" ? true : p.status === filter;
    return match && f;
  });

  return (
    <DashboardLayout
      title="Welcome back, Alex 👋"
      subtitle="Pick up where you left off, or spin up a new product."
      actions={
        <Link to="/generator" className="btn-primary inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white">
          <Plus size={16} /> New Project
        </Link>
      }
    >
      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={Folder} label="Projects" value="14" delta="+3 this week" tone="violet" />
        <Stat icon={Rocket} label="Deployments" value="86" delta="99.97% uptime" tone="cyan" />
        <Stat icon={Eye} label="Total visits" value="248k" delta="+18% MoM" tone="pink" />
        <Stat icon={Bolt} label="AI credits" value="240 / 500" delta="Pro plan" tone="emerald" />
      </div>

      {/* Quick start */}
      <div className="mt-6 rounded-2xl border-gradient bg-ink-900 p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="relative grid lg:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <div className="flex items-center gap-2 text-violet-bright text-sm">
              <Sparkles size={16} /> Quick start
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-white tracking-tight">
              Describe an idea and we'll build it.
            </h2>
            <p className="mt-1 text-white/55 text-sm max-w-xl">
              Try: "A booking site for a barber shop" or "An admin dashboard for inventory tracking".
            </p>
          </div>
          <Link
            to="/generator"
            className="btn-primary rounded-xl px-5 py-3 text-sm font-medium text-white inline-flex items-center gap-2 self-center justify-self-end"
          >
            Open Generator <Arrow size={14} />
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-wrap items-center gap-2 justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          {(["All", "Live", "Building", "Draft", "Error"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs border ${
                filter === s
                  ? "bg-white/10 text-white border-white/20"
                  : "border-white/10 text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search projects…"
          className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/40 w-full sm:w-72 outline-none focus:border-violet/50"
        />
      </div>

      {/* Project grid */}
      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <ProjectCard key={p.id} p={p} />
        ))}
        <Link
          to="/generator"
          className="rounded-2xl border border-dashed border-white/15 hover:border-violet/40 hover:bg-violet/5 p-6 grid place-items-center text-white/55 hover:text-white min-h-[200px] transition group"
        >
          <div className="text-center">
            <div className="w-12 h-12 rounded-xl border border-white/10 grid place-items-center mx-auto group-hover:scale-110 transition">
              <Plus />
            </div>
            <div className="mt-3 text-sm">Create new project</div>
          </div>
        </Link>
      </div>

      {/* Templates */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Start from a template</h3>
          <a href="#" className="text-sm text-white/55 hover:text-white">View all →</a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { t: "SaaS Starter", d: "Auth, billing, dashboard", e: "💼", g: "from-violet to-fuchsia-500" },
            { t: "Marketplace", d: "Sellers, listings, payments", e: "🛍️", g: "from-cyan-400 to-blue-500" },
            { t: "Landing Page", d: "Conversion-optimized", e: "🚀", g: "from-amber-400 to-orange-500" },
            { t: "Mobile App", d: "Expo + auth + API", e: "📱", g: "from-emerald-400 to-teal-500" },
          ].map((t) => (
            <Link
              key={t.t}
              to="/generator"
              className="rounded-2xl glass p-5 hover:bg-white/5 transition group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.g} grid place-items-center text-xl`}>
                {t.e}
              </div>
              <div className="mt-3 text-white font-medium">{t.t}</div>
              <div className="text-xs text-white/55">{t.d}</div>
              <div className="mt-3 text-xs text-violet-bright opacity-0 group-hover:opacity-100 transition">
                Use template →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  delta,
  tone,
}: {
  icon: any;
  label: string;
  value: string;
  delta: string;
  tone: "violet" | "cyan" | "pink" | "emerald";
}) {
  const tones: Record<string, string> = {
    violet: "from-violet/30 to-violet/5 text-violet-bright",
    cyan: "from-cyan-bright/30 to-cyan-bright/5 text-cyan-bright",
    pink: "from-pink-bright/30 to-pink-bright/5 text-pink-bright",
    emerald: "from-emerald-400/30 to-emerald-400/5 text-emerald-300",
  };
  return (
    <div className="rounded-2xl glass p-5 relative overflow-hidden">
      <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full bg-gradient-to-br ${tones[tone]} blur-2xl opacity-50`} />
      <div className="relative flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${tones[tone]} grid place-items-center border border-white/10`}>
          <Icon size={18} />
        </div>
        <div>
          <div className="text-xs text-white/50">{label}</div>
          <div className="text-xl font-semibold text-white">{value}</div>
        </div>
      </div>
      <div className="mt-3 text-xs text-white/45">{delta}</div>
    </div>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const statusColor: Record<Project["status"], string> = {
    Live: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    Building: "bg-violet/15 text-violet-bright border-violet/30",
    Draft: "bg-white/5 text-white/60 border-white/10",
    Error: "bg-red-500/10 text-red-300 border-red-500/20",
  };
  const typeIcon = p.type === "Mobile" ? Smartphone : p.type === "Web" ? Globe : Code;
  const Icon = typeIcon;
  return (
    <Link to="/generator" className="block rounded-2xl glass p-5 hover:bg-white/5 transition group">
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet/30 to-cyan-bright/10 grid place-items-center text-2xl border border-white/10">
          {p.emoji}
        </div>
        <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md border ${statusColor[p.status]}`}>
          {p.status === "Building" && <span className="inline-block w-1.5 h-1.5 rounded-full bg-violet-bright animate-pulse mr-1" />}
          {p.status}
        </span>
      </div>
      <h4 className="mt-4 text-white font-medium truncate">{p.name}</h4>
      <div className="mt-1 flex items-center gap-2 text-xs text-white/45">
        <Icon size={12} /> {p.type} · Updated {p.updated}
      </div>
      <div className="mt-3 flex flex-wrap gap-1">
        {p.stack.map((s) => (
          <span key={s} className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-white/55 border border-white/5">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between text-xs">
        <span className="text-white/45 truncate">{p.url}</span>
        <span className="text-violet-bright opacity-0 group-hover:opacity-100 transition flex items-center gap-1">
          Open <Arrow size={12} />
        </span>
      </div>
    </Link>
  );
}

// avoid unused
void Chart;
