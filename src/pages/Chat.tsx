import { useEffect, useRef, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { Send, Sparkles, Bolt, Code } from "../lib/icons";

type Msg = { role: "user" | "ai"; content: string; ts: string };

const initial: Msg[] = [
  {
    role: "ai",
    content:
      "Hi Alex 👋 I'm Nexus, your full-stack AI builder. Tell me what to build, or ask me to modify your last project (Food Delivery — Mumbai).",
    ts: "now",
  },
];

const responses: Record<string, string> = {
  default: "Got it. I'll spin up a new generation. Want me to use Next.js + Postgres, or a different stack?",
  add: "Sure — I'll add that feature. I'll regenerate the relevant pages, update the schema with a migration, and ship a preview deploy.",
  fix: "Detected 1 error in `app/(routes)/checkout.tsx`: missing `useCart` import. Applying fix and re-running tests… ✅ fixed.",
  deploy: "Deploying to Vercel (region: iad1). Estimated time 38s. I'll ping you with the live URL.",
  mobile: "I'll convert this project into a React Native app with shared API client. APK + QR will be ready in ~90s.",
};

function reply(q: string): string {
  const t = q.toLowerCase();
  if (t.includes("add") || t.includes("feature")) return responses.add;
  if (t.includes("fix") || t.includes("error") || t.includes("bug")) return responses.fix;
  if (t.includes("deploy")) return responses.deploy;
  if (t.includes("mobile") || t.includes("apk") || t.includes("app")) return responses.mobile;
  return responses.default;
}

export default function Chat() {
  const [messages, setMessages] = useState<Msg[]>(initial);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg: Msg = { role: "user", content: input, ts: "now" };
    setMessages((m) => [...m, userMsg]);
    const q = input;
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", content: reply(q), ts: "now" }]);
      setTyping(false);
    }, 900);
  };

  return (
    <DashboardLayout title="AI Chat" subtitle="Talk to your project. Modify, debug, deploy — naturally.">
      <div className="grid lg:grid-cols-[1fr_300px] gap-4 h-[calc(100vh-220px)]">
        <div className="rounded-2xl glass overflow-hidden flex flex-col">
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4"
          >
            {messages.map((m, i) => (
              <Message key={i} msg={m} />
            ))}
            {typing && (
              <div className="flex items-start gap-3 animate-fade-up">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet to-pink-bright grid place-items-center text-white">
                  <Sparkles size={14} />
                </div>
                <div className="rounded-2xl rounded-tl-md bg-white/5 border border-white/10 px-4 py-3">
                  <div className="flex gap-1.5">
                    <Dot delay="0" /><Dot delay=".15s" /><Dot delay=".3s" />
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="border-t border-white/5 p-3">
            <div className="rounded-xl border border-white/10 bg-ink-850 p-2 flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                rows={1}
                placeholder="Ask Nexus to add a feature, fix a bug, or deploy…"
                className="flex-1 bg-transparent outline-none resize-none text-sm text-white placeholder:text-white/40 px-2 py-2 max-h-32"
              />
              <button
                onClick={send}
                disabled={!input.trim()}
                className="btn-primary disabled:opacity-40 rounded-lg p-2.5 text-white"
              >
                <Send size={14} />
              </button>
            </div>
            <div className="mt-2 flex gap-2 flex-wrap">
              {["Add Stripe checkout", "Fix the error in checkout", "Deploy to production", "Generate mobile APK"].map(
                (s) => (
                  <button
                    key={s}
                    onClick={() => setInput(s)}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-white/70 border border-white/10"
                  >
                    {s}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* context panel */}
        <div className="space-y-4">
          <div className="rounded-2xl glass p-5">
            <div className="text-xs uppercase tracking-widest text-white/45 mb-3">Active project</div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet/30 to-cyan-bright/10 border border-white/10 grid place-items-center text-xl">
                🍔
              </div>
              <div>
                <div className="text-sm text-white">Food Delivery — Mumbai</div>
                <div className="text-xs text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Live
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl glass p-5">
            <div className="text-xs uppercase tracking-widest text-white/45 mb-3">Agents online</div>
            {["Planner", "Frontend", "Backend", "Database", "DevOps", "Security"].map((a) => (
              <div key={a} className="flex items-center justify-between text-sm py-1.5">
                <span className="text-white/75 flex items-center gap-2">
                  <Sparkles size={12} className="text-violet-bright" /> {a}
                </span>
                <span className="text-[10px] text-emerald-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> ready
                </span>
              </div>
            ))}
          </div>
          <div className="rounded-2xl glass p-5">
            <div className="text-xs uppercase tracking-widest text-white/45 mb-3">Memory / RAG</div>
            <div className="text-xs text-white/55 leading-relaxed">
              Indexed: 38 files, 12 specs, 240 vectors. Powered by LangChain + pgvector.
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs">
              <Bolt size={12} className="text-violet-bright" />
              <span className="text-white/65">Avg. recall latency: 38ms</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function Message({ msg }: { msg: Msg }) {
  if (msg.role === "user") {
    return (
      <div className="flex items-start gap-3 justify-end animate-fade-up">
        <div className="rounded-2xl rounded-tr-md bg-violet/15 border border-violet/30 text-white px-4 py-2.5 max-w-[78%]">
          {msg.content}
        </div>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet to-pink-bright grid place-items-center text-white text-xs font-semibold">
          A
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-3 animate-fade-up">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet to-pink-bright grid place-items-center text-white shrink-0">
        <Sparkles size={14} />
      </div>
      <div className="rounded-2xl rounded-tl-md bg-white/5 border border-white/10 px-4 py-2.5 max-w-[78%] text-white/90 leading-relaxed">
        {msg.content}
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="w-1.5 h-1.5 rounded-full bg-white/55"
      style={{ animation: "pulse-ring 1.2s ease-in-out infinite", animationDelay: delay }}
    />
  );
}

void Code;
