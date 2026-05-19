import { useState } from "react";
import { Link, useRouter } from "../lib/router";
import { Logo, Github, Arrow, Sparkles } from "../lib/icons";

export default function Login({ mode = "login" }: { mode?: "login" | "register" }) {
  const { navigate } = useRouter();
  const [tab, setTab] = useState<"login" | "register">(mode);

  return (
    <div className="min-h-screen bg-aurora text-white grid lg:grid-cols-2">
      {/* Left side - form */}
      <div className="flex flex-col p-6 sm:p-10">
        <Link to="/" className="inline-flex items-center gap-2 self-start">
          <Logo size={26} />
          <span className="font-semibold text-white">
            Nexus<span className="text-gradient">AI</span>
          </span>
        </Link>

        <div className="flex-1 grid place-items-center">
          <div className="w-full max-w-sm">
            <h1 className="text-3xl font-semibold tracking-tight">
              {tab === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="mt-2 text-sm text-white/55">
              {tab === "login" ? "Sign in to your Nexus Studio." : "Start generating production apps in seconds."}
            </p>

            <div className="mt-6 flex p-1 rounded-lg bg-white/5 border border-white/10 text-sm">
              <button
                onClick={() => setTab("login")}
                className={`flex-1 py-1.5 rounded-md ${tab === "login" ? "bg-white/10 text-white" : "text-white/55"}`}
              >
                Sign in
              </button>
              <button
                onClick={() => setTab("register")}
                className={`flex-1 py-1.5 rounded-md ${tab === "register" ? "bg-white/10 text-white" : "text-white/55"}`}
              >
                Register
              </button>
            </div>

            <div className="mt-5 space-y-2">
              <button className="w-full rounded-lg border border-white/10 hover:bg-white/5 py-2.5 text-sm flex items-center justify-center gap-2">
                <GoogleIcon /> Continue with Google
              </button>
              <button className="w-full rounded-lg border border-white/10 hover:bg-white/5 py-2.5 text-sm flex items-center justify-center gap-2">
                <Github size={16} /> Continue with GitHub
              </button>
            </div>

            <div className="my-5 flex items-center gap-3 text-xs text-white/40">
              <div className="flex-1 h-px bg-white/10" /> or <div className="flex-1 h-px bg-white/10" />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate("/dashboard");
              }}
              className="space-y-3"
            >
              {tab === "register" && (
                <Field label="Full name" type="text" placeholder="Alex Morgan" />
              )}
              <Field label="Email" type="email" placeholder="you@company.com" />
              <Field label="Password" type="password" placeholder="••••••••" />
              {tab === "login" && (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2 text-white/55">
                    <input type="checkbox" className="accent-violet-bright" /> Remember me
                  </label>
                  <a href="#" className="text-violet-bright hover:underline">Forgot password?</a>
                </div>
              )}
              <button className="btn-primary w-full rounded-lg py-2.5 text-sm font-medium text-white flex items-center justify-center gap-2 mt-2">
                {tab === "login" ? "Sign in" : "Create account"} <Arrow size={14} />
              </button>
            </form>

            <p className="mt-6 text-xs text-white/45 text-center">
              By continuing, you agree to our Terms and acknowledge our Privacy Policy.
            </p>
          </div>
        </div>

        <div className="text-xs text-white/40">© 2026 Nexus AI Labs</div>
      </div>

      {/* Right side - hero */}
      <div className="hidden lg:block relative overflow-hidden bg-ink-900 border-l border-white/5">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-violet/20 via-transparent to-cyan-bright/10" />
        <div className="relative h-full grid place-items-center p-10">
          <div className="max-w-md">
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-white/70">
              <Sparkles size={12} className="text-violet-bright" /> New: Autonomous DevOps agent
            </div>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight leading-tight">
              Ship production apps <span className="text-gradient">at the speed of thought.</span>
            </h2>
            <p className="mt-4 text-white/65">
              Nexus generates frontend, backend, database, mobile, and deploys — from a single prompt.
            </p>
            <div className="mt-8 space-y-3">
              {[
                "12,400+ builders shipped last month",
                "98 avg Lighthouse score",
                "Generated apps live on Vercel, AWS, K8s",
              ].map((s) => (
                <div key={s} className="flex items-center gap-2 text-sm text-white/75">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> {s}
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl border border-white/10 bg-ink-850 p-5">
              <div className="text-yellow-400 text-sm">★★★★★</div>
              <p className="mt-2 text-sm text-white/85">
                "We replaced 6 weeks of work for our client portal. Production-ready, not toy code."
              </p>
              <div className="mt-3 text-xs text-white/55">Sasha Kim · Agency owner</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="block text-xs text-white/55 mb-1">{label}</span>
      <input
        {...rest}
        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/35 outline-none focus:border-violet/50"
      />
    </label>
  );
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.4-.2-2H12v3.8h5.9c-.1.9-.7 2.3-2.2 3.2l3.5 2.7c2.1-1.9 3.3-4.7 3.3-7.7z"/>
      <path fill="#34A853" d="M12 23c3 0 5.5-1 7.2-2.7l-3.5-2.7c-.9.7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5l-3.6 2.8C4 19.9 7.7 23 12 23z"/>
      <path fill="#FBBC04" d="M5.8 14.1c-.2-.7-.4-1.4-.4-2.1s.1-1.5.4-2.1L2.2 7C1.4 8.5 1 10.2 1 12s.4 3.5 1.2 5l3.6-2.9z"/>
      <path fill="#EA4335" d="M12 5.4c1.6 0 2.7.7 3.4 1.3l2.5-2.5C16.5 2.7 14 1.6 12 1.6 7.7 1.6 4 4.7 2.2 7l3.6 2.8C6.7 7.3 9.1 5.4 12 5.4z"/>
    </svg>
  );
}
