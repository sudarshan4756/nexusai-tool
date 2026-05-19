import { type ReactNode, useState } from "react";
import { Link, useRouter } from "../lib/router";
import {
  Logo,
  Folder,
  Sparkles,
  Rocket,
  Chart,
  Settings,
  CreditCard,
  Shield,
  User,
  Search,
  Plus,
  Menu,
  Close,
  Code,
} from "../lib/icons";

const nav = [
  { label: "Projects", to: "/dashboard", icon: Folder },
  { label: "AI Generator", to: "/generator", icon: Sparkles },
  { label: "AI Chat", to: "/chat", icon: Code },
  { label: "Deployments", to: "/deployments", icon: Rocket },
  { label: "Analytics", to: "/admin", icon: Chart },
  { label: "Billing", to: "/billing", icon: CreditCard },
  { label: "Admin", to: "/admin", icon: Shield },
  { label: "Settings", to: "/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
  title,
  subtitle,
  actions,
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  const { path, navigate } = useRouter();
  const [openSide, setOpenSide] = useState(false);

  return (
    <div className="min-h-screen flex bg-ink-950">
      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 z-40 h-screen w-[260px] shrink-0 border-r border-white/5 bg-ink-900/80 backdrop-blur-xl transition-transform ${
          openSide ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="h-full flex flex-col">
          <div className="px-5 h-16 flex items-center justify-between border-b border-white/5">
            <Link to="/" className="flex items-center gap-2">
              <Logo size={26} />
              <span className="font-semibold text-white">
                Nexus<span className="text-gradient">AI</span>
              </span>
            </Link>
            <button className="lg:hidden text-white/70" onClick={() => setOpenSide(false)}>
              <Close />
            </button>
          </div>

          <div className="px-3 py-4">
            <button
              onClick={() => navigate("/generator")}
              className="btn-primary w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium text-white"
            >
              <Plus size={16} /> New Project
            </button>
          </div>

          <nav className="px-2 flex-1 overflow-y-auto">
            <div className="px-3 text-[11px] uppercase tracking-wider text-white/35 mb-2">Workspace</div>
            {nav.map((n) => {
              const active =
                n.to === path || (n.to !== "/dashboard" && path.startsWith(n.to));
              const Icon = n.icon;
              return (
                <Link
                  key={n.label + n.to}
                  to={n.to}
                  onClick={() => setOpenSide(false)}
                  className={`group flex items-center gap-3 px-3 py-2 rounded-lg my-0.5 text-sm transition ${
                    active
                      ? "bg-white/5 text-white"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span
                    className={`p-1.5 rounded-md ${
                      active ? "bg-violet/20 text-violet-bright" : "text-white/60 group-hover:text-white"
                    }`}
                  >
                    <Icon size={16} />
                  </span>
                  {n.label}
                </Link>
              );
            })}

            <div className="px-3 mt-6 text-[11px] uppercase tracking-wider text-white/35 mb-2">
              Recent
            </div>
            {[
              "Food Delivery — Mumbai",
              "Photographer Portfolio",
              "School Management",
            ].map((p) => (
              <a
                key={p}
                href="#/generator"
                className="block px-3 py-2 text-sm text-white/55 hover:text-white hover:bg-white/5 rounded-lg truncate"
              >
                {p}
              </a>
            ))}
          </nav>

          <div className="m-3 p-3 rounded-xl glass">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet to-pink-bright grid place-items-center text-sm font-semibold text-white">
                A
              </div>
              <div className="min-w-0">
                <div className="text-sm text-white truncate">Alex Morgan</div>
                <div className="text-xs text-white/45 truncate">Pro plan · 240 credits</div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {openSide && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setOpenSide(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-20 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
          <div className="h-16 px-4 sm:px-6 flex items-center gap-3">
            <button
              className="lg:hidden p-2 text-white/70 rounded-lg hover:bg-white/5"
              onClick={() => setOpenSide(true)}
            >
              <Menu />
            </button>
            <div className="hidden md:flex items-center gap-2 px-3 h-9 rounded-lg bg-white/5 border border-white/5 text-sm text-white/50 w-80">
              <Search size={16} />
              <input
                className="bg-transparent outline-none w-full placeholder:text-white/40 text-white/80"
                placeholder="Search projects, files, prompts…"
              />
              <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 border border-white/10">⌘K</kbd>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button className="hidden sm:flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> All systems normal
              </button>
              <button className="p-2 rounded-lg hover:bg-white/5 text-white/70">
                <User size={18} />
              </button>
            </div>
          </div>
          {(title || actions) && (
            <div className="px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/5">
              <div>
                {title && <h1 className="text-2xl font-semibold tracking-tight text-white">{title}</h1>}
                {subtitle && <p className="text-sm text-white/55 mt-1">{subtitle}</p>}
              </div>
              {actions && <div className="flex items-center gap-2">{actions}</div>}
            </div>
          )}
        </header>
        <main className="px-4 sm:px-6 py-6">{children}</main>
      </div>
    </div>
  );
}
