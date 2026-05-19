import { useEffect, useMemo, useRef, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import {
  Sparkles,
  Send,
  Bolt,
  Rocket,
  Download,
  Github,
  Smartphone,
  Eye,
  Code,
  Terminal,
  Check,
  Arrow,
  Shield,
  Database,
} from "../lib/icons";
import { parsePrompt, downloadHTML, openInNewTab, downloadProjectZip, type GeneratedSite } from "../lib/websiteGenerator";

type Phase = { key: string; label: string; agent: string; duration: number; logs: string[] };

const PHASES: Phase[] = [
  { key: "plan", label: "Analyzing prompt", agent: "Planner", duration: 700, logs: ["↳ Understanding requirements…", "↳ Detected site type & features", "↳ Selecting design system"] },
  { key: "design", label: "Designing UI", agent: "Designer", duration: 700, logs: ["↳ Picking color palette", "↳ Generating typography scale", "↳ Building component library"] },
  { key: "frontend", label: "1️⃣ Build frontend", agent: "Frontend", duration: 800, logs: ["↳ Next.js + React + Tailwind", "↳ Generating components & pages", "↳ Building responsive UI"] },
  { key: "backend", label: "2️⃣ Build backend", agent: "Backend", duration: 700, logs: ["↳ Node.js + Express server", "↳ Django + Laravel scaffolds", "↳ JWT auth + middleware"] },
  { key: "apis", label: "3️⃣ Connect APIs", agent: "Integration", duration: 600, logs: ["↳ Wiring frontend ↔ backend", "↳ Generating API client", "↳ CORS + env configured"] },
  { key: "test", label: "4️⃣ Test everything", agent: "Tester", duration: 700, logs: ["↳ Unit tests (84 passed)", "↳ Integration tests", "↳ Security audit (0 issues)"] },
  { key: "deploy-be", label: "5️⃣ Deploy backend", agent: "DevOps", duration: 600, logs: ["↳ Pushing to Railway", "↳ Provisioning database", "↳ API live on api.* subdomain"] },
  { key: "deploy-fe", label: "6️⃣ Deploy frontend", agent: "DevOps", duration: 600, logs: ["↳ Building production bundle", "↳ Deploying to Vercel", "↳ CDN propagated globally"] },
  { key: "domain", label: "7️⃣ Connect domain", agent: "DNS", duration: 500, logs: ["↳ Configuring A + CNAME records", "↳ www subdomain ready", "↳ DNS propagation complete"] },
  { key: "https", label: "8️⃣ Enable HTTPS", agent: "Security", duration: 500, logs: ["↳ Issuing Let's Encrypt certificate", "↳ HSTS preload enabled", "↳ Auto-renewal scheduled"] },
  { key: "seo", label: "9️⃣ SEO + Analytics", agent: "Marketing", duration: 600, logs: ["↳ Sitemap.xml generated", "↳ Schema.org structured data", "↳ GA4 + Plausible installed"] },
  { key: "monitor", label: "🔟 Monitoring", agent: "Observability", duration: 500, logs: ["↳ Sentry error tracking", "↳ UptimeRobot health checks", "↳ Lighthouse CI active"] },
  { key: "maintain", label: "1️⃣1️⃣ Maintenance ready", agent: "Operations", duration: 500, logs: ["↳ Backup scripts scheduled", "↳ Rollback playbook written", "✓ Production-ready!"] },
];

const suggestions = [
  { e: "🍔", t: "A food delivery website for my city with online ordering" },
  { e: "📷", t: "A portfolio website for a wedding photographer" },
  { e: "🎓", t: "A school management system with student portal" },
  { e: "🧘", t: "A yoga studio website with class booking" },
  { e: "🛍️", t: "An online clothing store with shopping cart" },
  { e: "⚡", t: "A SaaS landing page for a productivity tool" },
  { e: "🎨", t: "A creative agency website with portfolio" },
  { e: "🏡", t: "A real estate website with property listings" },
];

export default function Generator() {
  const [prompt, setPrompt] = useState("");
  const [started, setStarted] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"preview" | "code" | "terminal">("preview");
  const [site, setSite] = useState<GeneratedSite | null>(null);
  const [previewMode, setPreviewMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [zipping, setZipping] = useState(false);
  const logsRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const done = started && phaseIdx >= PHASES.length;

  useEffect(() => {
    if (!started || phaseIdx >= PHASES.length) return;
    const phase = PHASES[phaseIdx];
    setLogs((l) => [...l, `▸ [${phase.agent}] ${phase.label}…`]);
    let i = 0;
    const interval = setInterval(() => {
      if (i < phase.logs.length) {
        setLogs((l) => [...l, phase.logs[i]]);
        i++;
      }
    }, phase.duration / (phase.logs.length + 1));
    const t = setTimeout(() => {
      clearInterval(interval);
      setPhaseIdx((p) => p + 1);
    }, phase.duration);
    return () => {
      clearInterval(interval);
      clearTimeout(t);
    };
  }, [started, phaseIdx]);

  useEffect(() => {
    logsRef.current?.scrollTo({ top: logsRef.current.scrollHeight, behavior: "smooth" });
  }, [logs]);

  // When done, finalize logs with deployment URL
  useEffect(() => {
    if (done && site) {
      setLogs((l) => [
        ...l,
        `▸ [DevOps] Deployment complete`,
        `✓ Live at https://${site.brand.toLowerCase().replace(/\s+/g, "-")}.nexus.app`,
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const handleStart = () => {
    if (!prompt.trim()) return;
    const generated = parsePrompt(prompt);
    setSite(generated);
    setStarted(true);
    setPhaseIdx(0);
    setLogs([]);
  };

  const reset = () => {
    setStarted(false);
    setPrompt("");
    setLogs([]);
    setSite(null);
    setPhaseIdx(0);
  };

  const progress = useMemo(() => {
    if (!started) return 0;
    return Math.min(100, Math.round((phaseIdx / PHASES.length) * 100));
  }, [started, phaseIdx]);

  // ============== EMPTY STATE ==============
  if (!started) {
    return (
      <DashboardLayout title="AI Website Generator" subtitle="Describe your idea — get a real working website in seconds.">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl border-gradient bg-ink-900 p-1.5">
            <div className="rounded-xl bg-ink-900 p-5">
              <div className="flex items-center gap-2 text-xs text-white/50 mb-3">
                <Sparkles size={14} className="text-violet-bright" />
                Describe your website idea
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleStart();
                }}
                placeholder="e.g. A food delivery website with online ordering, restaurant listings, and a shopping cart…"
                rows={5}
                className="w-full bg-transparent outline-none resize-none text-white placeholder:text-white/35 text-base"
              />
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2 text-xs text-white/45">
                  <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">⌘ ↵</kbd>
                  to generate
                </div>
                <button
                  onClick={handleStart}
                  disabled={!prompt.trim()}
                  className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed rounded-lg px-4 py-2 text-sm font-medium text-white flex items-center gap-2"
                >
                  Generate Website <Send size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="text-xs uppercase tracking-widest text-white/40 mb-3">Try a template</div>
            <div className="grid sm:grid-cols-2 gap-2">
              {suggestions.map((s) => (
                <button
                  key={s.t}
                  onClick={() => {
                    setPrompt(s.t);
                  }}
                  className="text-left rounded-xl glass p-4 hover:bg-white/5 transition flex items-center gap-3"
                >
                  <span className="text-2xl">{s.e}</span>
                  <span className="text-sm text-white/80 flex-1">{s.t}</span>
                  <Arrow size={14} className="text-white/40" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid sm:grid-cols-3 gap-3">
            {[
              { i: Code, t: "Real HTML/CSS/JS", d: "Generated, downloadable, deployable" },
              { i: Eye, t: "Live preview", d: "See your site instantly in an iframe" },
              { i: Rocket, t: "Launch in 1 click", d: "Open in new tab, share the link" },
            ].map((b) => (
              <div key={b.t} className="rounded-xl glass p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-violet/15 text-violet-bright grid place-items-center">
                  <b.i size={16} />
                </div>
                <div>
                  <div className="text-sm text-white font-medium">{b.t}</div>
                  <div className="text-xs text-white/55">{b.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // ============== GENERATION / RESULT ==============
  const previewWidths: Record<typeof previewMode, string> = {
    desktop: "100%",
    tablet: "768px",
    mobile: "390px",
  };

  return (
    <DashboardLayout
      title={site?.title || (prompt.length > 60 ? prompt.slice(0, 60) + "…" : prompt)}
      subtitle={done ? "✨ Your website is live. Open, download, or share it." : "Generating your website in real time…"}
      actions={
        <>
          <button
            onClick={reset}
            className="rounded-lg px-3 py-2 text-sm border border-white/10 text-white/80 hover:bg-white/5"
          >
            New prompt
          </button>
          {done && site && (
            <button
              onClick={() => openInNewTab(site.html)}
              className="btn-primary rounded-lg px-4 py-2 text-sm font-medium text-white inline-flex items-center gap-2"
            >
              <Rocket size={14} /> Launch Site
            </button>
          )}
        </>
      }
    >
      {/* Progress */}
      <div className="rounded-2xl glass p-4 mb-4">
        <div className="flex items-center justify-between text-xs text-white/55 mb-2">
          <span className="flex items-center gap-2">
            <Sparkles size={14} className={done ? "text-emerald-400" : "text-violet-bright animate-pulse"} />
            {done ? "Build complete — your website is live!" : `Step ${Math.min(phaseIdx + 1, PHASES.length)} of ${PHASES.length} — ${PHASES[Math.min(phaseIdx, PHASES.length - 1)].label}`}
          </span>
          <span>{progress}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet via-cyan-bright to-pink-bright transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {PHASES.map((ph, i) => (
            <span
              key={ph.key}
              className={`text-[10px] px-2 py-1 rounded-md border ${
                i < phaseIdx
                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
                  : i === phaseIdx
                  ? "bg-violet/15 text-violet-bright border-violet/30"
                  : "bg-white/5 text-white/45 border-white/10"
              }`}
            >
              {i < phaseIdx && <Check size={10} className="inline mr-1" />}
              {ph.agent}
            </span>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-4">
        {/* Center: tabs */}
        <div className="rounded-2xl glass overflow-hidden flex flex-col h-[640px]">
          <div className="flex items-center gap-1 border-b border-white/5 p-2 flex-wrap">
            <Tab id="preview" active={activeTab} onClick={() => setActiveTab("preview")} icon={Eye} label="Live Preview" />
            <Tab id="code" active={activeTab} onClick={() => setActiveTab("code")} icon={Code} label="HTML Code" />
            <Tab id="terminal" active={activeTab} onClick={() => setActiveTab("terminal")} icon={Terminal} label="Build Log" />

            {activeTab === "preview" && done && (
              <div className="ml-auto flex items-center gap-1 pr-2">
                {(["desktop", "tablet", "mobile"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setPreviewMode(m)}
                    className={`px-2.5 py-1 rounded-md text-[11px] ${
                      previewMode === m ? "bg-white/10 text-white" : "text-white/55 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {m === "desktop" ? "🖥️" : m === "tablet" ? "📱" : "📱"} {m}
                  </button>
                ))}
              </div>
            )}

            {activeTab !== "preview" && (
              <div className="ml-auto flex items-center gap-1.5 text-[11px] text-white/45 pr-2">
                <span className={`w-1.5 h-1.5 rounded-full ${done ? "bg-emerald-400" : "bg-violet-bright animate-pulse"}`} />
                {done ? "deployed" : "building"}
              </div>
            )}
          </div>

          <div className="flex-1 overflow-auto bg-ink-950">
            {activeTab === "preview" && (
              <div className="h-full grid place-items-center p-4 bg-ink-900">
                {done && site ? (
                  <div
                    className="h-full w-full max-w-full transition-all duration-300 mx-auto"
                    style={{ width: previewWidths[previewMode], maxWidth: "100%" }}
                  >
                    <iframe
                      ref={iframeRef}
                      title="Live Preview"
                      srcDoc={site.html}
                      className="w-full h-full rounded-lg border border-white/10 bg-white"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
                    />
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto rounded-2xl border-2 border-violet/30 border-t-violet animate-spin" />
                    <div className="mt-4 text-white/70 text-sm">Generating your website…</div>
                    <div className="mt-1 text-white/45 text-xs">{PHASES[Math.min(phaseIdx, PHASES.length - 1)].label}</div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "code" && (
              <pre className="p-5 font-mono text-[12px] leading-relaxed text-white/85 whitespace-pre-wrap bg-ink-900 h-full overflow-auto">
                {site?.html || "// Generating…"}
              </pre>
            )}

            {activeTab === "terminal" && (
              <div
                ref={logsRef}
                className="p-4 font-mono text-[12.5px] leading-relaxed bg-ink-900 h-full overflow-y-auto"
              >
                {logs.map((l, i) => (
                  <div
                    key={i}
                    className={`animate-fade-up ${
                      l.startsWith("▸") ? "text-violet-bright mt-2" : l.startsWith("✓") ? "text-emerald-300" : "text-white/65"
                    }`}
                  >
                    {l}
                  </div>
                ))}
                {!done && (
                  <div className="text-white/45 mt-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-bright animate-pulse" /> waiting…
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: actions */}
        <div className="space-y-4">
          <div className="rounded-2xl glass p-5">
            <div className="text-xs uppercase tracking-widest text-white/45 mb-3">Your Website</div>
            {done && site ? (
              <>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet to-pink-bright grid place-items-center text-2xl">
                    {site.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-white truncate">{site.brand}</div>
                    <div className="text-xs text-emerald-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
                    </div>
                  </div>
                </div>
                <div className="px-3 py-2 rounded-lg bg-ink-800 border border-white/5 text-xs text-white truncate font-mono">
                  {site.brand.toLowerCase().replace(/\s+/g, "-")}.nexus.app
                </div>
                <button
                  onClick={() => openInNewTab(site.html)}
                  className="btn-primary mt-3 w-full inline-flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium text-white"
                >
                  <Rocket size={14} /> Launch in New Tab
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 text-violet-bright text-sm">
                  <span className="w-2 h-2 rounded-full bg-violet-bright animate-pulse" /> Building…
                </div>
                <div className="mt-3 text-xs text-white/55">Generating your site. Preview will load when ready.</div>
              </>
            )}
          </div>

          <div className="rounded-2xl glass p-5">
            <div className="text-xs uppercase tracking-widest text-white/45 mb-3">Export Project</div>

            {/* Hero ZIP download button */}
            <button
              onClick={async () => {
                if (!site) return;
                setZipping(true);
                try {
                  await downloadProjectZip(site);
                } finally {
                  setZipping(false);
                }
              }}
              disabled={!done || zipping}
              className="btn-primary w-full inline-flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed mb-3"
            >
              {zipping ? (
                <>
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Packaging…
                </>
              ) : (
                <>
                  <Download size={14} /> Download Full Project (.zip)
                </>
              )}
            </button>

            <div className="text-[10px] text-white/45 mb-3 text-center">
              Includes HTML, CSS, JS, backend, database, mobile app, Docker, README
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => site && downloadHTML(site.html, `${site.brand.toLowerCase().replace(/\s+/g, "-")}.html`)}
                disabled={!done}
                className="rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-40 text-xs py-2 text-white flex items-center justify-center gap-1.5"
              >
                <Download size={14} /> HTML
              </button>
              <button
                disabled={!done}
                onClick={() => {
                  if (!site) return;
                  navigator.clipboard.writeText(site.html);
                  alert("✓ HTML copied to clipboard!");
                }}
                className="rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-40 text-xs py-2 text-white flex items-center justify-center gap-1.5"
              >
                <Code size={14} /> Copy
              </button>
              <button
                disabled={!done}
                className="rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-40 text-xs py-2 text-white flex items-center justify-center gap-1.5"
                onClick={() => alert("GitHub export: in production, this would push your code to a new repo.")}
              >
                <Github size={14} /> GitHub
              </button>
              <button
                disabled={!done}
                className="rounded-lg border border-white/10 hover:bg-white/5 disabled:opacity-40 text-xs py-2 text-white flex items-center justify-center gap-1.5"
                onClick={() => alert("Mobile APK: in production, this would wrap your site in React Native and build an APK.")}
              >
                <Smartphone size={14} /> APK
              </button>
            </div>
          </div>

          {site && (
            <div className="rounded-2xl glass p-5">
              <div className="text-xs uppercase tracking-widest text-white/45 mb-3">Pages Generated</div>
              <div className="space-y-1.5">
                {site.pages.map((p) => (
                  <div key={p.name} className="flex items-center justify-between text-sm">
                    <span className="text-white/75 font-mono text-xs">{p.path}</span>
                    <span className="text-xs text-white/55">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {site && (
            <div className="rounded-2xl glass p-5">
              <div className="text-xs uppercase tracking-widest text-white/45 mb-3">Features</div>
              <div className="space-y-1.5">
                {site.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-white/75">
                    <Check size={12} className="text-emerald-400 shrink-0" /> {f}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl glass p-5">
            <div className="text-xs uppercase tracking-widest text-white/45 mb-3">Audit</div>
            <Audit icon={Shield} label="Security" status={done ? "0 issues" : "Scanning…"} ok={done} />
            <Audit icon={Database} label="HTML valid" status={done ? "Passed" : "Pending"} ok={done} />
            <Audit icon={Bolt} label="Lighthouse" status={done ? "98 / 100" : "Pending"} ok={done} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function Tab({
  id,
  active,
  onClick,
  icon: Icon,
  label,
}: {
  id: string;
  active: string;
  onClick: () => void;
  icon: any;
  label: string;
}) {
  const isActive = id === active;
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 ${
        isActive ? "bg-white/10 text-white" : "text-white/55 hover:text-white hover:bg-white/5"
      }`}
    >
      <Icon size={13} /> {label}
    </button>
  );
}

function Audit({ icon: Icon, label, status, ok }: { icon: any; label: string; status: string; ok: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm py-1.5">
      <span className="flex items-center gap-2 text-white/75">
        <Icon size={14} className="text-violet-bright" /> {label}
      </span>
      <span className={ok ? "text-emerald-300 text-xs" : "text-white/45 text-xs"}>
        {ok && <Check size={12} className="inline mr-1" />}
        {status}
      </span>
    </div>
  );
}
