import { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { User, Lock, Bolt, Github, Shield } from "../lib/icons";

const tabs = ["Profile", "Workspace", "API keys", "Integrations", "Security", "Notifications"];

export default function Settings() {
  const [tab, setTab] = useState(tabs[0]);

  return (
    <DashboardLayout title="Settings" subtitle="Manage your account, workspace, and integrations.">
      <div className="grid lg:grid-cols-[200px_1fr] gap-6">
        <nav className="space-y-1">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${
                tab === t ? "bg-white/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              {t}
            </button>
          ))}
        </nav>

        <div className="space-y-6">
          {tab === "Profile" && (
            <Section title="Profile" desc="This information will be visible to your team.">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet to-pink-bright grid place-items-center text-2xl font-semibold text-white">
                  A
                </div>
                <button className="text-sm rounded-lg border border-white/10 px-3 py-1.5 hover:bg-white/5">
                  Change avatar
                </button>
              </div>
              <Grid>
                <Field label="Full name" defaultValue="Alex Morgan" />
                <Field label="Display handle" defaultValue="@alex" />
                <Field label="Email" type="email" defaultValue="alex@nexusai.app" />
                <Field label="Time zone" defaultValue="GMT−5 (New York)" />
              </Grid>
              <Save />
            </Section>
          )}

          {tab === "Workspace" && (
            <Section title="Workspace" desc="Configure your Nexus workspace settings.">
              <Grid>
                <Field label="Workspace name" defaultValue="Acme Studio" />
                <Field label="Subdomain" defaultValue="acme.nexus.app" />
                <Field label="Default deploy region" defaultValue="us-east-1" />
                <Field label="Default stack" defaultValue="Next.js + Postgres" />
              </Grid>
              <div className="mt-6 rounded-xl bg-red-500/10 border border-red-500/20 p-4">
                <div className="text-sm font-semibold text-red-300">Danger zone</div>
                <p className="text-xs text-white/65 mt-1">Permanently delete this workspace and all its data.</p>
                <button className="mt-3 text-xs rounded-md px-3 py-1.5 bg-red-500/20 text-red-200 hover:bg-red-500/30">
                  Delete workspace
                </button>
              </div>
            </Section>
          )}

          {tab === "API keys" && (
            <Section title="API keys" desc="Use these keys to call Nexus from your scripts and CI.">
              <div className="rounded-xl border border-white/10 overflow-hidden">
                {[
                  ["Production", "sk_live_8fa…3c2", "Created Feb 4, 2026"],
                  ["Development", "sk_dev_4a1…9b7", "Created Jan 18, 2026"],
                ].map(([name, key, when]) => (
                  <div key={name} className="flex items-center justify-between p-4 border-b border-white/5 last:border-0">
                    <div>
                      <div className="text-sm text-white">{name}</div>
                      <div className="text-xs font-mono text-white/45">{key}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-xs text-white/45">{when}</div>
                      <button className="text-xs rounded-md px-2.5 py-1 border border-white/10 hover:bg-white/5">Revoke</button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-primary mt-4 text-sm rounded-lg px-3.5 py-2 text-white">Generate new key</button>
            </Section>
          )}

          {tab === "Integrations" && (
            <Section title="Integrations" desc="Connect Nexus with the tools you already use.">
              <div className="grid sm:grid-cols-2 gap-3">
                <Integration name="GitHub" desc="Sync repos, open PRs" connected icon={Github} />
                <Integration name="Vercel" desc="Deploy production builds" connected />
                <Integration name="Stripe" desc="Generate billing flows" connected />
                <Integration name="OpenAI" desc="GPT-5, embeddings" connected />
                <Integration name="Anthropic" desc="Claude 4 sonnet" />
                <Integration name="Linear" desc="Sync issues from prompts" />
              </div>
            </Section>
          )}

          {tab === "Security" && (
            <Section title="Security" desc="Two-factor auth, sessions, and audit log.">
              <div className="rounded-xl bg-white/5 border border-white/10 p-4 flex items-center justify-between">
                <div>
                  <div className="text-sm text-white flex items-center gap-2"><Shield size={14} className="text-violet-bright"/> Two-factor authentication</div>
                  <p className="text-xs text-white/55 mt-1">Add an extra layer of security to your account.</p>
                </div>
                <button className="btn-primary text-sm rounded-lg px-3.5 py-2 text-white">Enable 2FA</button>
              </div>
              <div className="mt-4 rounded-xl bg-white/5 border border-white/10 p-4">
                <div className="text-sm text-white">Active sessions</div>
                <div className="mt-2 space-y-2">
                  {[
                    ["MacBook Pro · Chrome · New York", "current"],
                    ["iPhone 15 · Safari · New York", "3 days ago"],
                  ].map(([s, t]) => (
                    <div key={s} className="flex items-center justify-between text-sm text-white/75 border-b border-white/5 last:border-0 pb-2">
                      <span>{s}</span>
                      <span className="text-xs text-white/45">{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Section>
          )}

          {tab === "Notifications" && (
            <Section title="Notifications" desc="Choose which events you'd like to hear about.">
              <div className="space-y-3">
                {[
                  ["Build succeeded", true],
                  ["Build failed", true],
                  ["New deployment URL", true],
                  ["Security event detected", true],
                  ["Weekly usage summary", false],
                  ["Product updates & tips", false],
                ].map(([label, on]) => (
                  <div key={label as string} className="flex items-center justify-between py-2 border-b border-white/5">
                    <span className="text-sm text-white/85">{label}</span>
                    <Toggle defaultOn={on as boolean} />
                  </div>
                ))}
              </div>
            </Section>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

function Section({ title, desc, children }: any) {
  return (
    <div className="rounded-2xl glass p-6">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <p className="text-sm text-white/55 mt-0.5">{desc}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function Grid({ children }: any) {
  return <div className="grid sm:grid-cols-2 gap-3">{children}</div>;
}

function Field({ label, ...rest }: any) {
  return (
    <label className="block">
      <span className="block text-xs text-white/55 mb-1">{label}</span>
      <input
        {...rest}
        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-violet/50"
      />
    </label>
  );
}

function Save() {
  return (
    <div className="mt-6 flex gap-2">
      <button className="btn-primary text-sm rounded-lg px-4 py-2 text-white">Save changes</button>
      <button className="text-sm rounded-lg px-4 py-2 border border-white/10 hover:bg-white/5 text-white/85">Cancel</button>
    </div>
  );
}

function Integration({ name, desc, connected, icon: Icon }: { name: string; desc: string; connected?: boolean; icon?: any }) {
  return (
    <div className="rounded-xl border border-white/10 p-4 flex items-center justify-between bg-white/2.5">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 grid place-items-center text-white/80">
          {Icon ? <Icon size={16} /> : <Bolt size={16} />}
        </div>
        <div>
          <div className="text-sm text-white">{name}</div>
          <div className="text-xs text-white/55">{desc}</div>
        </div>
      </div>
      {connected ? (
        <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
          Connected
        </span>
      ) : (
        <button className="text-xs rounded-md px-2.5 py-1 border border-white/10 hover:bg-white/5 text-white/85">
          Connect
        </button>
      )}
    </div>
  );
}

function Toggle({ defaultOn }: { defaultOn: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      onClick={() => setOn((v) => !v)}
      className={`w-10 h-6 rounded-full relative transition ${on ? "bg-violet" : "bg-white/10"}`}
    >
      <span
        className={`absolute top-0.5 ${on ? "left-[18px]" : "left-0.5"} w-5 h-5 rounded-full bg-white transition-all`}
      />
    </button>
  );
}

void User;
void Lock;
