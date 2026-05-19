import { useState } from "react";
import { Link, useRouter } from "../lib/router";
import { Logo, Menu, Close } from "../lib/icons";

const links = [
  { label: "Features", to: "/#features" },
  { label: "How it works", to: "/#how" },
  { label: "Pricing", to: "/pricing" },
  { label: "Docs", to: "/docs" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { navigate } = useRouter();

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-3">
        <div className="glass-strong rounded-2xl flex items-center justify-between px-4 py-2.5">
          <Link to="/" className="flex items-center gap-2 group">
            <Logo size={26} />
            <span className="font-semibold tracking-tight text-white">
              Nexus<span className="text-gradient">AI</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm text-white/70">
            {links.map((l) => (
              <a
                key={l.to}
                href={`#${l.to}`}
                className="hover:text-white transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  if (l.to.includes("#")) {
                    const [path, id] = l.to.split("#");
                    navigate(path || "/");
                    setTimeout(() => {
                      const el = document.getElementById(id);
                      el?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }, 80);
                  } else navigate(l.to);
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/login"
              className="text-sm px-3.5 py-2 rounded-lg text-white/80 hover:text-white hover:bg-white/5 transition"
            >
              Sign in
            </Link>
            <Link
              to="/dashboard"
              className="btn-primary text-sm px-4 py-2 rounded-lg text-white font-medium"
            >
              Open Studio
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-white/80"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-2 glass-strong rounded-2xl p-3 animate-fade-up">
            {links.map((l) => (
              <a
                key={l.to}
                href={`#${l.to}`}
                className="block px-3 py-2.5 text-sm text-white/80 hover:bg-white/5 rounded-lg"
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  if (l.to.includes("#")) {
                    const [path, id] = l.to.split("#");
                    navigate(path || "/");
                    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
                  } else navigate(l.to);
                }}
              >
                {l.label}
              </a>
            ))}
            <div className="border-t border-white/10 my-2" />
            <Link to="/login" className="block px-3 py-2.5 text-sm" onClick={() => setOpen(false)}>
              Sign in
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setOpen(false)}
              className="block mt-1 btn-primary text-center text-sm px-4 py-2.5 rounded-lg text-white font-medium"
            >
              Open Studio
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
