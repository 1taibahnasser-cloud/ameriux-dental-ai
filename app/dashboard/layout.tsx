"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    name: "Command Center",
    href: "/dashboard",
    desc: "Main dashboard",
  },
  {
    name: "AI Receptionist",
    href: "/dashboard/ai",
    desc: "Calls, texts, booking help",
  },
  {
    name: "Services",
    href: "/dashboard/services",
    desc: "What AI is doing",
  },
  {
    name: "Appointments",
    href: "/dashboard/appointments",
    desc: "Bookings and requests",
  },
  {
    name: "Inbox",
    href: "/dashboard/inbox",
    desc: "Leads and messages",
  },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#1e2333] text-white">
      <div className="fixed inset-0 opacity-40 pointer-events-none bg-[linear-gradient(135deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:44px_44px]" />

      <div className="relative flex min-h-screen">
        <aside className="w-[310px] border-r border-white/10 bg-[#1b2030]/95 px-7 py-8 hidden lg:flex flex-col">
          <div className="mb-12">
            <div className="text-2xl font-black tracking-tight">
              Ameri<span className="text-[#7b35ff]">UX</span>
            </div>
            <div className="mt-2 h-[3px] w-24 rounded-full bg-gradient-to-r from-[#2f6bff] to-[#a72cff]" />
            <p className="mt-5 text-sm leading-6 text-white/60">
              Dental AI dashboard for offices using AmeriUX automation.
            </p>
          </div>

          <nav className="space-y-3">
            {navItems.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "block rounded-2xl px-5 py-4 transition",
                    active
                      ? "bg-gradient-to-r from-[#2864ff] to-[#9b2cff] shadow-xl shadow-purple-950/30"
                      : "hover:bg-white/8 border border-transparent hover:border-white/10",
                  ].join(" ")}
                >
                  <div className="font-bold text-white">{item.name}</div>
                  <div
                    className={[
                      "text-sm mt-1",
                      active ? "text-white/80" : "text-white/45",
                    ].join(" ")}
                  >
                    {item.desc}
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-white/50">Clinic</p>
            <p className="mt-1 font-bold">Bright Smile Dental</p>
            <p className="mt-3 text-xs text-white/40">Demo dashboard mode</p>
          </div>
        </aside>

        <main className="flex-1">
          <header className="border-b border-white/10 bg-[#1b2030]/70 px-6 py-5 lg:px-12 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-[#7db7ff]">
                Bright Smile Dental
              </p>
              <h1 className="text-2xl font-black tracking-tight">
                AmeriUX Dental AI
              </h1>
            </div>

            <div className="flex gap-3">
              <button className="rounded-xl border border-white/15 px-5 py-3 text-sm font-bold text-white/80">
                Demo Mode
              </button>
              <button className="rounded-xl bg-white px-5 py-3 text-sm font-black text-[#111827]">
                Generate AI Plan
              </button>
            </div>
          </header>

          <div className="px-6 py-8 lg:px-12">{children}</div>
        </main>
      </div>
    </div>
  );
}
