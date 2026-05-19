import DashboardLayout from "../components/DashboardLayout";
import { CreditCard, Check, Download, Sparkles } from "../lib/icons";

const invoices = [
  { id: "INV-00042", date: "Feb 1, 2026", amount: "$29.00", plan: "Pro Monthly", status: "Paid" },
  { id: "INV-00038", date: "Jan 1, 2026", amount: "$29.00", plan: "Pro Monthly", status: "Paid" },
  { id: "INV-00034", date: "Dec 1, 2025", amount: "$29.00", plan: "Pro Monthly", status: "Paid" },
  { id: "INV-00029", date: "Nov 1, 2025", amount: "$29.00", plan: "Pro Monthly", status: "Paid" },
];

export default function Billing() {
  return (
    <DashboardLayout title="Billing & Usage" subtitle="Manage your plan, payment methods, and invoices.">
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl glass p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-violet-bright/80 mb-1">Current plan</div>
              <h2 className="text-2xl font-semibold text-white">Nexus Pro</h2>
              <p className="text-sm text-white/55 mt-1">$29/mo · Renews Mar 1, 2026</p>
            </div>
            <button className="btn-primary rounded-lg px-4 py-2 text-sm font-medium text-white">Upgrade to Team</button>
          </div>

          <div className="mt-6 grid sm:grid-cols-3 gap-3">
            <Usage label="AI credits" used={240} total={500} />
            <Usage label="Projects" used={14} total={9999} unlimited />
            <Usage label="Build minutes" used={482} total={2000} />
          </div>

          <div className="mt-6 rounded-xl bg-violet/5 border border-violet/20 p-4 flex items-start gap-3">
            <Sparkles size={18} className="text-violet-bright mt-0.5" />
            <div>
              <div className="text-sm text-white font-medium">Need more credits?</div>
              <div className="text-xs text-white/60 mt-0.5">
                Top up with 1,000 credits for $19 — perfect for big builds and mobile generation.
              </div>
              <button className="mt-3 text-xs px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-white">
                Add credits
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl glass p-6">
          <div className="text-xs uppercase tracking-widest text-white/45 mb-4">Payment method</div>
          <div className="rounded-xl bg-gradient-to-br from-violet via-violet/80 to-pink-bright p-5 text-white relative overflow-hidden">
            <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
            <div className="relative">
              <CreditCard size={28} />
              <div className="mt-6 text-lg font-mono tracking-widest">•••• •••• •••• 4242</div>
              <div className="mt-3 flex justify-between text-xs">
                <span>Alex Morgan</span>
                <span>12/28</span>
              </div>
            </div>
          </div>
          <button className="mt-4 w-full text-sm rounded-lg border border-white/10 hover:bg-white/5 py-2 text-white/85">
            Update card
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl glass overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-medium text-white">Invoices</h3>
          <button className="text-xs text-white/55 hover:text-white">Export all</button>
        </div>
        <table className="w-full text-sm">
          <thead className="text-left text-white/45 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3 font-medium">Invoice</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Plan</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="text-white/85">
            {invoices.map((i) => (
              <tr key={i.id} className="border-t border-white/5">
                <td className="px-5 py-3 font-mono text-xs text-white">{i.id}</td>
                <td className="px-5 py-3 text-white/70">{i.date}</td>
                <td className="px-5 py-3 text-white/70">{i.plan}</td>
                <td className="px-5 py-3">{i.amount}</td>
                <td className="px-5 py-3">
                  <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-md border bg-emerald-500/10 text-emerald-300 border-emerald-500/20 inline-flex items-center gap-1">
                    <Check size={10} /> {i.status}
                  </span>
                </td>
                <td className="px-5 py-3 text-right">
                  <button className="text-xs text-white/55 hover:text-white inline-flex items-center gap-1">
                    <Download size={12} /> PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

function Usage({ label, used, total, unlimited }: { label: string; used: number; total: number; unlimited?: boolean }) {
  const pct = unlimited ? 8 : Math.min(100, (used / total) * 100);
  return (
    <div className="rounded-xl bg-white/5 border border-white/5 p-4">
      <div className="flex justify-between text-xs">
        <span className="text-white/55">{label}</span>
        <span className="text-white/85">
          {used.toLocaleString()} {unlimited ? "" : `/ ${total.toLocaleString()}`}
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-violet to-cyan-bright" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
