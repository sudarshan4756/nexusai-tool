import { Link } from "../lib/router";
import { Logo, Github, Twitter, Discord } from "../lib/icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-14 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <Link to="/" className="flex items-center gap-2">
            <Logo size={26} />
            <span className="font-semibold text-white">
              Nexus<span className="text-gradient">AI</span>
            </span>
          </Link>
          <p className="mt-3 text-sm text-white/55 max-w-sm">
            Generate production-grade websites, mobile apps, and backends from a single prompt. Ship in minutes,
            not months.
          </p>
          <div className="mt-5 flex gap-3 text-white/60">
            <a href="#" className="p-2 rounded-lg hover:bg-white/5 hover:text-white"><Github size={18} /></a>
            <a href="#" className="p-2 rounded-lg hover:bg-white/5 hover:text-white"><Twitter size={18} /></a>
            <a href="#" className="p-2 rounded-lg hover:bg-white/5 hover:text-white"><Discord size={18} /></a>
          </div>
        </div>

        <FooterCol
          title="Product"
          links={[
            ["Studio", "/dashboard"],
            ["Generator", "/generator"],
            ["Pricing", "/pricing"],
            ["Changelog", "/docs"],
          ]}
        />
        <FooterCol
          title="Resources"
          links={[
            ["Documentation", "/docs"],
            ["API Reference", "/docs"],
            ["Templates", "/dashboard"],
            ["Community", "#"],
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            ["About", "#"],
            ["Careers", "#"],
            ["Privacy", "#"],
            ["Terms", "#"],
          ]}
        />
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/40">
          <span>© 2026 Nexus AI Labs, Inc. All rights reserved.</span>
          <span>Built for builders. Deployed on a planet near you.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-white">{title}</h4>
      <ul className="mt-3 space-y-2 text-sm text-white/55">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link to={href} className="hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
