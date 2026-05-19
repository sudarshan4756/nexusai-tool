import DashboardLayout from "../components/DashboardLayout";
import { Rocket, Globe, Check, Bolt, Eye, Shield } from "../lib/icons";

const deployments = [
  { project: "Food Delivery — Mumbai", env: "production", status: "success", commit: "9af3c2e — fix: race condition in cart", url: "food-mumbai.nexus.app", region: "iad1", time: "38s", when: "2h ago" },
  { project: "Wedding Photographer", env: "production", status: "success", commit: "b1c0e4d — feat: add gallery filter", url: "lensandlove.nexus.app", region: "fra1", time: "22s", when: "1d ago" },
  { project: "School Management", env: "preview", status: "building", commit: "f2a91c8 — wip: parent dashboard", url: "—", region: "sin1", time: "—", when: "1m ago" },
  { project: "Yoga Booking SaaS", env: "production", status: "success", commit: "0d2e8aa — chore: bump deps", url: "asana.nexus.app", region: "iad1", time: "31s", when: "3d ago" },
  { project: "Crafts Marketplace", env: "preview", status: "failed", commit: "5c11ab9 — feat: seller payouts", url: "—", region: "iad1", time: "12s", when: "5d ago" },
  { project: "Personal Finance Tracker", env: "production", status: "success", commit: "44ee71d — feat: budgets", url: "money.nexus.app", region: "syd1", time: "29s", when: "1w ago" },
];

const providers = [
  { n: "Vercel", e: "▲", c: "from-white/5 to-white/10", count: 9 },
  { n: "Netlify", e: "◆", c: "from-cyan-500/20 to-cyan-500/5", count: 3 },
  { n: "Railway", e: "🚄", c: "from-violet/20 to-violet/5", count: 4 },
  { n: "AWS", e: "☁️", c: "from-orange-500/20 to-orange-500/5", count: 2 },
];

export default function Deployments() {
  return (
    <DashboardLayout title="Deployments" subtitle="All your builds, rollbacks, and live URLs in one place.">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {providers.map((p) => (
          <div key={p.n} className="rounded-2xl glass p-5">
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${p.c} grid place-items-center text-xl border border-white/10`}>
              {p.e}
            </div>
            <div className="mt-3 text-white font-medium">{p.n}</div>
            <div className="text-xs text-white/45">{p.count} deployments</div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl glass overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-medium text-white">Recent deployments</h3>
          <div className="flex gap-2 text-xs">
            <button className="px-3 py-1.5 rounded-md bg-white/10 text-white">All</button>
            <button className="px-3 py-1.5 rounded-md text-white/55 hover:bg-white/5">Production</button>
            <button className="px-3 py-1.5 rounded-md text-white/55 hover:bg-white/5">Preview</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-white/45 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-5 py-3 font-medium">Project</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Commit</th>
                <th className="px-5 py-3 font-medium">URL</th>
                <th className="px-5 py-3 font-medium">Region</th>
                <th className="px-5 py-3 font-medium">Build</th>
                <th className="px-5 py-3 font-medium">When</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="text-white/85">
              {deployments.map((d, i) => (
                <tr key={i} className="border-t border-white/5 hover:bg-white/2.5">
                  <td className="px-5 py-3">
                    <div className="text-white">{d.project}</div>
                    <div className="text-[10px] uppercase tracking-wider text-white/40">{d.env}</div>
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge s={d.status} />
                  </td>
                  <td className="px-5 py-3 text-white/65 font-mono text-xs">{d.commit}</td>
                  <td className="px-5 py-3 text-violet-bright text-xs">{d.url}</td>
                  <td className="px-5 py-3 text-white/55 text-xs">{d.region}</td>
                  <td className="px-5 py-3 text-white/55 text-xs">{d.time}</td>
                  <td className="px-5 py-3 text-white/55 text-xs">{d.when}</td>
                  <td className="px-5 py-3 text-right">
                    <button className="text-xs px-2.5 py-1 rounded-md border border-white/10 hover:bg-white/5 text-white/70">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 grid lg:grid-cols-3 gap-4">
        <Insight icon={Rocket} title="Avg. build time" value="29s" delta="−12% vs last week" />
        <Insight icon={Eye} title="Uptime" value="99.97%" delta="SLA: 99.9%" />
        <Insight icon={Shield} title="Security scans" value="86 / 86 passed" delta="0 critical" />
      </div>
    </DashboardLayout>
  );
}

function StatusBadge({ s }: { s: string }) {
  const map: Record<string, string> = {
    success: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    building: "bg-violet/15 text-violet-bright border-violet/30",
    failed: "bg-red-500/10 text-red-300 border-red-500/20",
  };
  return (
    <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md border inline-flex items-center gap-1 ${map[s]}`}>
      {s === "success" && <Check size={10} />}
      {s === "building" && <span className="w-1.5 h-1.5 rounded-full bg-violet-bright animate-pulse" />}
      {s}
    </span>
  );
}

function Insight({ icon: Icon, title, value, delta }: any) {
  return (
    <div className="rounded-2xl glass p-5">
      <div className="flex items-center gap-2 text-white/55 text-sm">
        <Icon size={14} className="text-violet-bright" /> {title}
      </div>
      <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
      <div className="mt-1 text-xs text-emerald-300">{delta}</div>
    </div>
  );
}

void Globe;
void Bolt;
