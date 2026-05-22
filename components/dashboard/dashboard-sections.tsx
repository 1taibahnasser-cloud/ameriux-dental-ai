"use client";

import { useMemo, useState } from "react";
import {
  activity,
  analytics,
  appointments,
  callLogs,
  kpis,
  leads,
  serviceCards,
  serviceFilters,
} from "./dashboard-data";

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={["rounded-2xl border border-white/10 bg-white/[0.045] shadow-xl shadow-black/10", className].join(" ")}>
      {children}
    </div>
  );
}

function PageIntro({ title, text, action }: { title: string; text: string; action?: string }) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(47,107,255,0.16),rgba(255,255,255,0.045),rgba(155,44,255,0.12))] p-5 shadow-xl shadow-black/10 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-2xl font-black tracking-tight">{title}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-white/56">{text}</p>
      </div>
      {action ? (
        <button className="w-fit rounded-xl bg-white px-4 py-2.5 text-sm font-black text-[#0b1120] transition hover:bg-[#dce8ff]">
          {action}
        </button>
      ) : null}
    </section>
  );
}

function Status({ value }: { value: string }) {
  const urgent = value.toLowerCase().includes("urgent") || value.toLowerCase().includes("hot");
  const done = value.toLowerCase().includes("confirmed") || value.toLowerCase().includes("booked") || value.toLowerCase().includes("live");
  return (
    <span
      className={[
        "inline-flex rounded-full border px-2.5 py-1 text-xs font-bold",
        urgent
          ? "border-rose-300/25 bg-rose-400/12 text-rose-200"
          : done
            ? "border-emerald-300/25 bg-emerald-400/12 text-emerald-200"
            : "border-[#8fbaff]/25 bg-[#2f6bff]/12 text-[#b8d5ff]",
      ].join(" ")}
    >
      {value}
    </span>
  );
}

function Progress({ value }: { value: number }) {
  return (
    <div className="h-2 rounded-full bg-white/10">
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#2f6bff] to-[#9b2cff]"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export function OverviewSection() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Clinic operations at a glance"
        text="Monitor AI receptionist performance, appointment movement, lead quality, and AmeriUX growth work without leaving the client portal."
        action="Create AI task"
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="p-5 transition hover:-translate-y-0.5 hover:bg-white/[0.065]">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm text-white/50">{kpi.label}</p>
              <Status value={kpi.change} />
            </div>
            <p className="mt-4 text-3xl font-black">{kpi.value}</p>
            <p className="mt-1 text-xs text-white/38">{kpi.detail}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_0.9fr_0.8fr]">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black">Recent activity</h3>
            <button className="text-sm font-bold text-[#8fbaff]">View all</button>
          </div>
          <div className="mt-4 space-y-3">
            {activity.map((item) => (
              <button key={item.title} className="w-full rounded-xl border border-white/10 bg-black/15 p-3 text-left transition hover:border-[#8fbaff]/35 hover:bg-white/[0.055]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold">{item.title}</p>
                    <p className="mt-1 text-xs leading-5 text-white/50">{item.text}</p>
                  </div>
                  <span className="text-xs text-white/35">{item.time}</span>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-lg font-black">Upcoming appointments</h3>
          <div className="mt-4 space-y-3">
            {appointments.slice(0, 4).map((appt) => (
              <div key={`${appt.patient}-${appt.time}`} className="flex items-center justify-between gap-3 rounded-xl bg-black/15 p-3">
                <div>
                  <p className="text-sm font-bold">{appt.patient}</p>
                  <p className="mt-1 text-xs text-white/45">{appt.service} · {appt.date}, {appt.time}</p>
                </div>
                <Status value={appt.status} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-lg font-black">AI recommendations</h3>
          <div className="mt-4 space-y-3">
            {[
              "Call urgent emergency lead before noon.",
              "Approve whitening campaign before Friday.",
              "Add insurance FAQ to website booking flow.",
            ].map((rec) => (
              <button key={rec} className="w-full rounded-xl border border-[#2f6bff]/20 bg-[#2f6bff]/10 p-3 text-left text-sm leading-5 text-white/70 transition hover:bg-[#2f6bff]/16">
                {rec}
              </button>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button className="rounded-xl border border-white/10 px-3 py-2 text-sm font-bold hover:bg-white/[0.06]">New note</button>
            <button className="rounded-xl bg-white px-3 py-2 text-sm font-black text-[#0b1120]">Plan</button>
          </div>
        </Card>
      </section>

      <Card className="p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-black">Quick actions</h3>
            <p className="mt-1 text-sm text-white/45">Common staff actions for today.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Review call", "Book appointment", "Send follow-up", "Approve service task"].map((action) => (
              <button key={action} className="rounded-xl border border-white/10 px-3 py-2 text-sm font-bold text-white/72 transition hover:border-[#8fbaff]/35 hover:bg-white/[0.06]">
                {action}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

export function AIReceptionistSection() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="AI receptionist workspace"
        text="Review calls, missed-call recovery, chat messages, appointment requests, and follow-up status from one operational queue."
        action="Tune AI replies"
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Calls handled", "128"],
          ["Missed calls", "42"],
          ["Chats answered", "96"],
          ["Follow-ups due", "18"],
        ].map(([label, value]) => (
          <Card key={label} className="p-5">
            <p className="text-sm text-white/48">{label}</p>
            <p className="mt-3 text-3xl font-black">{value}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_0.85fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-white/10 p-5">
            <h3 className="text-lg font-black">Call and message log</h3>
          </div>
          <div className="divide-y divide-white/10">
            {callLogs.map((log) => (
              <div key={`${log.patient}-${log.time}`} className="grid gap-3 p-4 md:grid-cols-[1fr_1fr_1fr_auto] md:items-center">
                <div>
                  <p className="font-bold">{log.patient}</p>
                  <p className="mt-1 text-xs text-white/40">{log.time}</p>
                </div>
                <p className="text-sm text-white/62">{log.type}</p>
                <p className="text-sm text-white/62">{log.topic}</p>
                <div className="flex items-center gap-2">
                  <Status value={log.status} />
                  <button className="rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-bold hover:bg-white/[0.06]">Review</button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-lg font-black">Conversation preview</h3>
          <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-black/20 p-4">
            <div className="max-w-[86%] rounded-2xl bg-white/[0.08] p-3 text-sm text-white/70">
              Do you have emergency appointments today?
            </div>
            <div className="ml-auto max-w-[88%] rounded-2xl bg-[#2f6bff]/20 p-3 text-sm leading-6 text-white">
              Yes. I can help request the earliest time. What is your pain level and best callback number?
            </div>
            <div className="max-w-[86%] rounded-2xl bg-white/[0.08] p-3 text-sm text-white/70">
              Pain is 8/10. Please call me.
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {["Review call", "Send follow-up", "Book appointment"].map((label) => (
              <button key={label} className="rounded-xl border border-white/10 px-3 py-2 text-sm font-bold transition hover:bg-white/[0.06]">
                {label}
              </button>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}

export function ServicesSection() {
  const [filter, setFilter] = useState<(typeof serviceFilters)[number]>("All");
  const filtered = useMemo(
    () => serviceCards.filter((service) => filter === "All" || service.category === filter),
    [filter],
  );

  return (
    <div className="space-y-5">
      <PageIntro
        title="Agency operations dashboard"
        text="Track active AmeriUX services, deliverables, reviews, and the next growth move without cluttering the main sidebar."
        action="Create service task"
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Active projects", "7"],
          ["Pending reviews", "4"],
          ["Completed tasks", "38"],
          ["Next deadline", "Friday"],
        ].map(([label, value]) => (
          <Card key={label} className="p-5">
            <p className="text-sm text-white/48">{label}</p>
            <p className="mt-3 text-2xl font-black">{value}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {serviceFilters.map((chip) => (
              <button
                key={chip}
                onClick={() => setFilter(chip)}
                className={[
                  "rounded-full border px-4 py-2 text-sm font-bold transition",
                  filter === chip
                    ? "border-white/20 bg-white text-[#0b1120]"
                    : "border-white/10 bg-white/[0.045] text-white/62 hover:bg-white/[0.08]",
                ].join(" ")}
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {filtered.map((service) => (
              <button
                key={service.name}
                className="group flex min-h-[250px] flex-col rounded-2xl border border-white/10 bg-white/[0.045] p-5 text-left shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:border-[#8fbaff]/35 hover:bg-white/[0.07]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-[#8fbaff]">{service.category}</p>
                    <h3 className="mt-2 text-xl font-black">{service.name}</h3>
                  </div>
                  <Status value={service.status} />
                </div>
                <p className="mt-3 text-sm leading-6 text-white/56">{service.description}</p>
                <div className="mt-4">
                  <div className="mb-2 flex justify-between text-xs text-white/42">
                    <span>Progress</span>
                    <span>{service.progress}%</span>
                  </div>
                  <Progress value={service.progress} />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <span key={item} className="rounded-full bg-black/25 px-2.5 py-1 text-xs text-white/58">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-5">
                  <span className="inline-flex rounded-xl bg-white px-3 py-2 text-sm font-black text-[#0b1120] transition group-hover:bg-[#dce8ff]">
                    {service.action}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <Card className="sticky top-28 h-fit p-5">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#8fbaff]">Client Growth Plan</p>
          <h3 className="mt-3 text-xl font-black">Increase booked Invisalign consults</h3>
          <div className="mt-5 space-y-4">
            <div>
              <p className="text-xs text-white/38">Current priority</p>
              <p className="mt-1 text-sm font-bold text-white/78">Improve lead follow-up speed</p>
            </div>
            <div>
              <p className="text-xs text-white/38">Next recommended action</p>
              <p className="mt-1 text-sm leading-6 text-white/68">Approve campaign copy and connect the Invisalign form to the AI receptionist queue.</p>
            </div>
            <div className="rounded-2xl border border-[#9b2cff]/20 bg-[#9b2cff]/10 p-4">
              <p className="text-xs font-black text-[#d8c3ff]">AI suggestion</p>
              <p className="mt-2 text-sm leading-6 text-white/70">Prioritize paid search and add payment option language near the booking CTA.</p>
            </div>
          </div>
          <button className="mt-5 w-full rounded-xl bg-white px-4 py-3 text-sm font-black text-[#0b1120] transition hover:bg-[#dce8ff]">
            Generate updated plan
          </button>
        </Card>
      </section>
    </div>
  );
}

export function AppointmentsSection() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Appointment manager"
        text="Confirm, prioritize, and follow up on appointment requests from the AI receptionist, website, ads, and social channels."
        action="New appointment"
      />

      <Card className="overflow-hidden">
        <div className="grid gap-3 border-b border-white/10 bg-white/[0.035] px-4 py-3 text-xs font-black uppercase tracking-[0.14em] text-white/36 md:grid-cols-[1.1fr_1fr_1fr_0.8fr_auto]">
          <p>Patient</p>
          <p>Service</p>
          <p>Date / Time</p>
          <p>Status</p>
          <p>Actions</p>
        </div>
        <div className="divide-y divide-white/10">
          {appointments.map((appt) => (
            <div key={`${appt.patient}-${appt.time}`} className="grid gap-3 px-4 py-4 md:grid-cols-[1.1fr_1fr_1fr_0.8fr_auto] md:items-center">
              <div>
                <p className="font-bold">{appt.patient}</p>
                <p className="mt-1 text-xs text-white/38">{appt.source}</p>
              </div>
              <p className="text-sm text-white/68">{appt.service}</p>
              <p className="text-sm text-white/58">{appt.date}, {appt.time}</p>
              <Status value={appt.status} />
              <div className="flex gap-2">
                <button className="rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-bold hover:bg-white/[0.06]">Confirm</button>
                <button className="rounded-lg border border-white/10 px-2.5 py-1.5 text-xs font-bold hover:bg-white/[0.06]">Message</button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function LeadsSection() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="CRM inbox"
        text="Prioritize new patient opportunities by source, service interest, urgency, and next step."
        action="Add lead"
      />

      <section className="grid gap-4 xl:grid-cols-2">
        {leads.map((lead) => (
          <Card key={lead.name} className="p-5 transition hover:-translate-y-0.5 hover:border-[#8fbaff]/35 hover:bg-white/[0.06]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#8fbaff]">{lead.source}</p>
                <h3 className="mt-2 text-xl font-black">{lead.name}</h3>
              </div>
              <Status value={lead.status} />
            </div>
            <p className="mt-3 text-sm leading-6 text-white/58">{lead.message}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div>
                <p className="text-xs text-white/36">Interest</p>
                <p className="mt-1 text-sm font-bold">{lead.interest}</p>
              </div>
              <div>
                <p className="text-xs text-white/36">Urgency</p>
                <p className="mt-1 text-sm font-bold">{lead.urgency}</p>
              </div>
              <div>
                <p className="text-xs text-white/36">Next step</p>
                <p className="mt-1 text-sm font-bold">{lead.nextStep}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="rounded-xl bg-white px-3 py-2 text-sm font-black text-[#0b1120]">Reply</button>
              <button className="rounded-xl border border-white/10 px-3 py-2 text-sm font-bold hover:bg-white/[0.06]">Book</button>
              <button className="rounded-xl border border-white/10 px-3 py-2 text-sm font-bold hover:bg-white/[0.06]">Assign</button>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}

export function AnalyticsSection() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Growth analytics"
        text="Track the signals that matter: lead quality, response speed, booked revenue, and missed-call recovery."
        action="Export report"
      />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analytics.map((item) => (
          <Card key={item.label} className="p-5">
            <p className="text-sm text-white/48">{item.label}</p>
            <p className="mt-3 text-3xl font-black">{item.value}</p>
            <p className="mt-2 text-xs text-[#8fbaff]">{item.note}</p>
          </Card>
        ))}
      </section>
      <Card className="p-5">
        <h3 className="text-lg font-black">Channel performance</h3>
        <div className="mt-5 space-y-4">
          {[
            ["Website chat", 82],
            ["Google ads", 68],
            ["Instagram", 44],
            ["Missed call recovery", 74],
          ].map(([label, value]) => (
            <div key={label as string}>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-bold">{label}</span>
                <span className="text-white/45">{value}%</span>
              </div>
              <Progress value={value as number} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function SettingsSection() {
  return (
    <div className="space-y-5">
      <PageIntro
        title="Clinic settings"
        text="Manage clinic profile, AI behavior, notification preferences, integrations, and service priorities."
        action="Save changes"
      />
      <section className="grid gap-5 xl:grid-cols-2">
        {[
          ["Clinic profile", "Bright Smile Dental", "Update office hours, address, and booking preferences."],
          ["AI behavior", "Professional and friendly", "Adjust tone, escalation rules, and approved answers."],
          ["Notifications", "Staff review queue", "Choose which calls, leads, and appointments alert the team."],
          ["Integrations", "Website chat active", "Connect calendar, CRM, forms, and future SMS tools."],
        ].map(([title, value, text]) => (
          <Card key={title} className="p-5">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#8fbaff]">{title}</p>
            <h3 className="mt-2 text-xl font-black">{value}</h3>
            <p className="mt-3 text-sm leading-6 text-white/54">{text}</p>
            <button className="mt-4 rounded-xl border border-white/10 px-3 py-2 text-sm font-bold hover:bg-white/[0.06]">Configure</button>
          </Card>
        ))}
      </section>
    </div>
  );
}

