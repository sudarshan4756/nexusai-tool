import DashboardLayout from "../components/DashboardLayout";
import { Chart, User, Rocket, Sparkles, Shield, Bolt } from "../lib/icons";

const users = [
  { name: "Maya Chen", email: "maya@stitch.io", plan: "Pro", projects: 8, joined: "Feb 2026" },
  { name: "Devon Park", email: "devon@lumen.app", plan: "Team", projects: 24, joined: "Jan 2026" },
  { name: "Priya Raman", email: "priya@vectorlabs.dev", plan: "Pro", projects: 11, joined: "Jan 2026" },
  { name: "Marco Silva", email: "marco@indie.so", plan: "Free", projects: 3, joined: "Feb 2026" },
  { name: "Sasha Kim", email: "sasha@agency.co", plan: "Team", projects: 41, joined: "Dec 2025" },
  { name: "Theo Adams", email: "theo@acme.com", plan: "Pro", projects: 6, joined: "Feb 2026" },
];

export default function Admin() {
  return (
    <DashboardLayout title="Admin & Analytics" subtitle="Workspace health, users, deployments, and AI usage.">
      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={User} label="Active users" value="12,418" delta="+24% MoM" />
        <Stat icon={Rocket} label="Deployments" value="48,210" delta="+12% MoM" />
        <Stat icon={Sparkles} label="AI generations" value="187k" delta="+38% MoM" />
        <Stat icon={Bolt} label="MRR" value="$214k" delta="+18% MoM" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-4 mt-6">
        <div className="lg:col-span-2 rounded-2xl glass p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-medium">Generations over time</h3>
              <p className="text-xs text-white/45 mt-0.5">Last 30 days · all workspaces</p>
            </div>
            <select className="text-xs bg-white/5 border border-white/10 rounded-md px-2 py-1 text-white">
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <FakeChart />
          <div className="grid grid-cols-3 gap-3 mt-4 text-sm">
            <Pill label="Web apps" v="62%" c="bg-violet" />
            <Pill label="Mobile apps" v="28%" c="bg-cyan-bright" />
            <Pill label="APIs" v="10%" c="bg-pink-bright" />
          </div>
        </div>

        <div className="rounded-2xl glass p-6">
          <h3 className="text-white font-medium">System status</h3>
          <p className="text-xs text-white/45 mt-0.5">All regions</p>
          <div className="mt-5 space-y-3">
            {[
              ["AI Gateway", "operational"],
              ["Generator Cluster", "operational"],
              ["Deployment API", "operational"],
              ["Vector Database", "operational"],
              ["Mobile Build Farm", "degraded"],
              ["Stripe", "operational"],
            ].map(([n, s]) => (
              <div key={n} className="flex items-center justify-between text-sm">
                <span className="text-white/80">{n}</span>
                <span
                  className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md border inline-flex items-center gap-1 ${
                    s === "operational"
                      ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-300 border-amber-500/20"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${s === "operational" ? "bg-emerald-400" : "bg-amber-400 animate-pulse"}`} />
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Users table */}
      <div className="mt-6 rounded-2xl glass overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-medium text-white">Users</h3>
          <input
            placeholder="Search users…"
            className="text-sm bg-white/5 border border-white/10 rounded-md px-3 py-1.5 text-white placeholder:text-white/40 outline-none focus:border-violet/50"
          />
        </div>
        <table className="w-full text-sm">
          <thead className="text-left text-white/45 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3 font-medium">User</th>
              <th className="px-5 py-3 font-medium">Plan</th>
              <th className="px-5 py-3 font-medium">Projects</th>
              <th className="px-5 py-3 font-medium">Joined</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="text-white/85">
            {users.map((u) => (
              <tr key={u.email} className="border-t border-white/5">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet to-cyan-bright grid place-items-center text-xs font-semibold text-white">
                      {u.name[0]}
                    </div>
                    <div>
                      <div className="text-white">{u.name}</div>
                      <div className="text-xs text-white/45">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md border ${
                    u.plan === "Team" ? "bg-violet/10 text-violet-bright border-violet/30" :
                    u.plan === "Pro" ? "bg-cyan-bright/10 text-cyan-bright border-cyan-bright/30" :
                    "bg-white/5 text-white/60 border-white/10"
                  }`}>
                    {u.plan}
                  </span>
                </td>
                <td className="px-5 py-3 text-white/70">{u.projects}</td>
                <td className="px-5 py-3 text-white/55 text-xs">{u.joined}</td>
                <td className="px-5 py-3 text-right">
                  <button className="text-xs px-2.5 py-1 rounded-md border border-white/10 hover:bg-white/5 text-white/70">
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <div className="rounded-2xl glass p-6">
          <h3 className="text-white font-medium flex items-center gap-2"><Shield size={16} className="text-violet-bright"/> Security events</h3>
          <div className="mt-4 space-y-2 text-sm">
            {[
              ["Login from new device", "Maya Chen", "5m ago"],
              ["API key rotated", "Devon Park", "1h ago"],
              ["Suspicious request blocked", "—", "3h ago"],
              ["Audit log exported", "Sasha Kim", "1d ago"],
            ].map(([e, w, t]) => (
              <div key={e + t} className="flex items-center justify-between border-b border-white/5 last:border-0 pb-2">
                <div>
                  <div className="text-white/85">{e}</div>
                  <div className="text-xs text-white/45">{w}</div>
                </div>
                <div className="text-xs text-white/45">{t}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl glass p-6">
          <h3 className="text-white font-medium flex items-center gap-2"><Sparkles size={16} className="text-violet-bright"/> Top prompts this week</h3>
          <div className="mt-4 space-y-2 text-sm">
            {[
              ["Build a SaaS landing page", 482],
              ["Create an admin dashboard", 391],
              ["Food delivery app", 278],
              ["Portfolio website", 244],
              ["Marketplace with payments", 188],
            ].map(([p, n]) => (
              <div key={p as string} className="flex items-center gap-3">
                <span className="text-white/75 flex-1 truncate">{p}</span>
                <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet to-cyan-bright" style={{ width: `${(n as number) / 5}%` }} />
                </div>
                <span className="text-xs text-white/55 w-10 text-right">{n}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function Stat({ icon: Icon, label, value, delta }: any) {
  return (
    <div className="rounded-2xl glass p-5">
      <div className="flex items-center gap-2 text-white/55 text-sm">
        <Icon size={14} className="text-violet-bright" /> {label}
      </div>
      <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
      <div className="mt-1 text-xs text-emerald-300">{delta}</div>
    </div>
  );
}

function Pill({ label, v, c }: { label: string; v: string; c: string }) {
  return (
    <div className="rounded-lg bg-white/5 border border-white/5 p-3">
      <div className="flex items-center gap-2 text-xs text-white/55">
        <span className={`w-2 h-2 rounded-full ${c}`} /> {label}
      </div>
      <div className="text-white font-semibold mt-1">{v}</div>
    </div>
  );
}

function FakeChart() {
  // Use deterministic pseudo-data
  const data = Array.from({ length: 30 }, (_, i) => 30 + Math.round(40 * Math.sin(i / 3) + i * 1.5 + (i % 5) * 4));
  const max = Math.max(...data);
  return (
    <div className="mt-6 h-44 relative">
      <svg viewBox="0 0 300 120" className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="grad2" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path
          d={`M0,${120 - (data[0] / max) * 100} ${data
            .map((v, i) => `L${(i / (data.length - 1)) * 300},${120 - (v / max) * 100}`)
            .join(" ")} L300,120 L0,120 Z`}
          fill="url(#grad)"
        />
        <path
          d={`M0,${120 - (data[0] / max) * 100} ${data
            .map((v, i) => `L${(i / (data.length - 1)) * 300},${120 - (v / max) * 100}`)
            .join(" ")}`}
          fill="none"
          stroke="url(#grad2)"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

void Chart;
