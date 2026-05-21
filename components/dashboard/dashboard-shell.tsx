"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "./dashboard-data";

function getActivePath(pathname: string) {
  if (pathname === "/dashboard") return "/";
  return pathname;
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const activePath = getActivePath(pathname);

  return (
    <main className="min-h-screen overflow-hidden bg-[#070b16] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_0%,rgba(47,107,255,0.22),transparent_32%),radial-gradient(circle_at_82%_14%,rgba(155,44,255,0.2),transparent_30%),linear-gradient(135deg,#070b16_0%,#101829_46%,#080b14_100%)]" />
      <div className="fixed inset-0 -z-10 opacity-[0.18] bg-[linear-gradient(135deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="flex min-h-screen">
        <aside className="hidden w-[316px] shrink-0 border-r border-white/10 bg-[#0a1020]/90 px-5 py-6 shadow-2xl shadow-black/30 backdrop-blur-xl lg:block">
          <Link href="/" className="block rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/20">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#2f6bff] to-[#a72cff] text-xl font-black shadow-lg shadow-purple-950/40">
                A
              </div>
              <div>
                <p className="text-2xl font-black tracking-tight">
                  Ameri<span className="text-[#9a7cff]">UX</span>
                </p>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#8fbaff]">
                  Dental AI
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-white/58">
              AI command center for dental clinics using AmeriUX automation.
            </p>
          </Link>

          <nav className="mt-6 space-y-1.5">
            {navItems.map((item) => {
              const active = activePath === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "group flex items-center justify-between rounded-2xl border px-4 py-3 transition",
                    active
                      ? "border-white/16 bg-gradient-to-r from-[#2f6bff] to-[#9b2cff] shadow-xl shadow-[#2f6bff]/20"
                      : "border-transparent text-white/72 hover:border-white/10 hover:bg-white/[0.06] hover:text-white",
                  ].join(" ")}
                >
                  <span>
                    <span className="block text-sm font-black">{item.name}</span>
                    <span className={["mt-0.5 block text-xs", active ? "text-white/78" : "text-white/38"].join(" ")}>
                      {item.label}
                    </span>
                  </span>
                  <span className={["h-2 w-2 rounded-full", active ? "bg-white" : "bg-white/18 group-hover:bg-[#8fbaff]"].join(" ")} />
                </Link>
              );
            })}
          </nav>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0a1020]/78 px-4 py-4 backdrop-blur-xl sm:px-6 xl:px-10">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.28em] text-[#8fbaff]">
                  Bright Smile Dental
                </p>
                <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                  AmeriUX AI Command Center
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3">
                  <p className="text-xs text-white/45">Mode</p>
                  <p className="text-sm font-black text-white">Demo clinic</p>
                </div>
                <button className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-black text-white/82 shadow-lg shadow-black/20 transition hover:bg-white/[0.1]">
                  Export report
                </button>
                <button className="rounded-2xl bg-white px-4 py-3 text-sm font-black text-[#081020] shadow-xl shadow-white/10 transition hover:bg-[#dce8ff]">
                  Generate AI plan
                </button>
              </div>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "shrink-0 rounded-full border px-4 py-2 text-sm font-bold",
                    activePath === item.href
                      ? "border-white/20 bg-white text-[#081020]"
                      : "border-white/10 bg-white/[0.05] text-white/72",
                  ].join(" ")}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </header>

          <div className="px-4 py-5 sm:px-6 sm:py-7 xl:px-10 xl:py-10">
            <div className="mx-auto max-w-[1500px]">{children}</div>
          </div>
        </section>
      </div>
    </main>
  );
}
