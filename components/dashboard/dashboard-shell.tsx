"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, pageTitles } from "./dashboard-data";

function normalizePath(pathname: string) {
  if (pathname === "/dashboard") return "/";
  if (pathname === "/dashboard/inbox") return "/dashboard/leads";
  return pathname;
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const activePath = normalizePath(pathname);
  const page = pageTitles[pathname] ?? pageTitles[activePath] ?? pageTitles["/"];

  return (
    <main className="min-h-screen bg-[#080d18] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(47,107,255,0.16),transparent_34%),radial-gradient(circle_at_top_right,rgba(155,44,255,0.15),transparent_30%),linear-gradient(135deg,#080d18_0%,#101625_48%,#080d18_100%)]" />

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-white/10 bg-[#0b1120]/95 px-4 py-5 shadow-2xl shadow-black/25 backdrop-blur-xl lg:flex lg:flex-col">
        <Link href="/" className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:bg-white/[0.07]">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#2f6bff] to-[#9b2cff] text-lg font-black">
              A
            </div>
            <div>
              <p className="text-xl font-black tracking-tight">
                Ameri<span className="text-[#a58cff]">UX</span>
              </p>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8fbaff]">
                Client Portal
              </p>
            </div>
          </div>
        </Link>

        <nav className="mt-6 flex-1 space-y-1 overflow-y-auto pr-1">
          {navItems.map((item) => {
            const active = activePath === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "group flex items-center justify-between rounded-xl border px-3.5 py-3 transition",
                  active
                    ? "border-[#6f8dff]/35 bg-[#2f6bff]/18 text-white shadow-lg shadow-blue-950/20"
                    : "border-transparent text-white/62 hover:border-white/10 hover:bg-white/[0.055] hover:text-white",
                ].join(" ")}
              >
                <span>
                  <span className="block text-sm font-bold">{item.name}</span>
                  <span className="mt-0.5 block text-xs text-white/36">{item.label}</span>
                </span>
                <span className={["h-2 w-2 rounded-full", active ? "bg-[#8fbaff]" : "bg-white/15"].join(" ")} />
              </Link>
            );
          })}
        </nav>

        <div className="mt-5 rounded-2xl border border-white/10 bg-[#111a2c] p-4">
          <p className="text-xs text-white/42">Clinic</p>
          <p className="mt-1 text-sm font-bold">Bright Smile Dental</p>
          <p className="mt-3 text-xs leading-5 text-white/42">AI receptionist and growth dashboard active.</p>
        </div>
      </aside>

      <section className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080d18]/82 px-4 py-3 backdrop-blur-xl sm:px-6 xl:px-8">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="text-xs font-semibold text-white/42">{page.crumb}</p>
              <h1 className="mt-1 text-2xl font-black tracking-tight">{page.title}</h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.055] px-3 py-2 text-sm text-white/42 sm:min-w-72">
                Search patients, leads, services...
              </label>
              <button className="rounded-xl border border-white/10 bg-white/[0.055] px-3 py-2 text-sm font-bold text-white/72 transition hover:bg-white/[0.09]">
                Notifications
              </button>
              <button className="rounded-xl border border-white/10 bg-white/[0.055] px-3 py-2 text-sm font-bold text-white/72 transition hover:bg-white/[0.09]">
                Bright Smile
              </button>
              <button className="rounded-xl bg-white px-3 py-2 text-sm font-black text-[#0b1120] transition hover:bg-[#dce8ff]">
                TN
              </button>
            </div>
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold",
                  activePath === item.href
                    ? "border-white/20 bg-white text-[#0b1120]"
                    : "border-white/10 bg-white/[0.055] text-white/68",
                ].join(" ")}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </header>

        <div className="px-4 py-6 sm:px-6 xl:px-8">
          <div className="mx-auto max-w-[1440px]">{children}</div>
        </div>
      </section>
    </main>
  );
}
