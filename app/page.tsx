"use client";

import { useState } from "react";

const serviceModules = [
  {
    id: "overview",
    name: "Dashboard Overview",
    short: "Main command center",
  },
  {
    id: "ai-receptionist",
    name: "AI Receptionist",
    short: "Chats, calls, booking requests",
  },
  {
    id: "appointments",
    name: "Appointments",
    short: "Requests and schedule",
  },
  {
    id: "leads",
    name: "New Clients & Leads",
    short: "Patient growth",
  },
  {
    id: "web-design",
    name: "Web Design",
    short: "Website improvements",
  },
  {
    id: "marketing",
    name: "Digital Marketing",
    short: "Ads, SEO, CRO",
  },
  {
    id: "branding",
    name: "Brand Campaigns",
    short: "Brand voice and campaigns",
  },
  {
    id: "integrations",
    name: "AI Integrations",
    short: "Tools and automation",
  },
  {
    id: "ux",
    name: "UX Strategy",
    short: "Patient experience",
  },
  {
    id: "social",
    name: "Social Media",
    short: "Posts and captions",
  },
  {
    id: "reviews",
    name: "Reviews",
    short: "Reputation management",
  },
];

const topStats = [
  { label: "Appointments made", value: "18", change: "+24%" },
  { label: "New client leads", value: "43", change: "+31%" },
  { label: "AI tasks completed", value: "126", change: "+52%" },
  { label: "Estimated revenue saved", value: "$9.8k", change: "+18%" },
];

const liveUpdates = [
  {
    title: "New appointment request",
    text: "A patient requested a cleaning for Tuesday afternoon.",
    time: "2 min ago",
    tag: "Appointment",
  },
  {
    title: "New client lead captured",
    text: "A website visitor asked about Invisalign pricing.",
    time: "8 min ago",
    tag: "Lead",
  },
  {
    title: "AI answered insurance question",
    text: "The receptionist AI answered a Medicaid and insurance question.",
    time: "14 min ago",
    tag: "AI Reply",
  },
  {
    title: "Marketing post drafted",
    text: "A whitening promotion post is ready for approval.",
    time: "22 min ago",
    tag: "Marketing",
  },
];

const aiActivity = [
  "Checking new patient messages from the website chat.",
  "Creating this week’s Instagram and Google Business posts.",
  "Scanning the dental website for weak booking buttons.",
  "Preparing follow-up reminders for unconfirmed appointments.",
  "Drafting replies for recent patient reviews.",
  "Finding which services are creating the most new leads.",
];

const appointments = [
  {
    time: "9:00 AM",
    patient: "Demo Patient",
    service: "Dental cleaning",
    status: "Confirmed",
  },
  {
    time: "11:30 AM",
    patient: "New Lead",
    service: "Whitening consultation",
    status: "Needs approval",
  },
  {
    time: "1:45 PM",
    patient: "Returning Patient",
    service: "Emergency tooth pain",
    status: "High priority",
  },
  {
    time: "3:15 PM",
    patient: "Demo Patient",
    service: "Invisalign consultation",
    status: "Requested",
  },
];

const leads = [
  {
    name: "New website lead",
    need: "Asked about family dental plans",
    value: "$450 potential value",
  },
  {
    name: "Emergency inquiry",
    need: "Wants earliest available appointment",
    value: "$300 potential value",
  },
  {
    name: "Cosmetic dentistry lead",
    need: "Asked about whitening and veneers",
    value: "$1,200 potential value",
  },
];

const serviceData: Record<
  string,
  {
    title: string;
    subtitle: string;
    whatAiDoes: string[];
    clinicSees: string[];
    nextActions: string[];
  }
> = {
  overview: {
    title: "AI Clinic Command Center",
    subtitle:
      "A professional dashboard where a dental office can see what AmeriUX AI is doing across appointments, patients, marketing, website, branding, and growth.",
    whatAiDoes: [
      "Summarizes daily patient activity.",
      "Shows new appointment requests and new client leads.",
      "Tracks marketing and social media tasks.",
      "Shows what needs staff approval.",
    ],
    clinicSees: [
      "A live update feed.",
      "Daily numbers and growth metrics.",
      "AI tasks that are completed or waiting for review.",
    ],
    nextActions: [
      "Review today’s patient requests.",
      "Approve AI marketing drafts.",
      "Check high priority leads.",
    ],
  },
  "ai-receptionist": {
    title: "AI Receptionist",
    subtitle:
      "The AI receptionist helps answer patient questions, collect appointment requests, and reduce missed calls.",
    whatAiDoes: [
      "Answers common questions about hours, insurance, services, and pricing.",
      "Collects name, phone number, reason for visit, and preferred appointment time.",
      "Flags urgent dental issues for staff review.",
      "Sends follow-up reminders when a patient does not finish booking.",
    ],
    clinicSees: [
      "Recent conversations.",
      "Patient questions that need staff approval.",
      "Appointment requests created by the AI.",
    ],
    nextActions: [
      "Approve appointment request.",
      "Review high priority message.",
      "Update office availability.",
    ],
  },
  appointments: {
    title: "Appointments",
    subtitle:
      "The appointment section organizes confirmed appointments, new requests, and schedule changes.",
    whatAiDoes: [
      "Creates appointment requests from patient chats.",
      "Separates urgent requests from normal requests.",
      "Suggests available time slots based on office rules.",
      "Reminds patients to confirm or reschedule.",
    ],
    clinicSees: [
      "Today’s schedule.",
      "New appointment requests.",
      "Requests that still need approval.",
    ],
    nextActions: [
      "Confirm requested appointment.",
      "Send reminder.",
      "Mark emergency request as priority.",
    ],
  },
  leads: {
    title: "New Clients & Leads",
    subtitle:
      "This section shows people who may become new patients and what they are interested in.",
    whatAiDoes: [
      "Captures leads from website chat, forms, calls, and campaigns.",
      "Labels leads by service interest.",
      "Estimates which leads are high value.",
      "Suggests follow-up messages.",
    ],
    clinicSees: [
      "New patient opportunities.",
      "Lead source and interest.",
      "Estimated revenue opportunity.",
    ],
    nextActions: [
      "Follow up with new client.",
      "Send offer.",
      "Move lead to appointment request.",
    ],
  },
  "web-design": {
    title: "Web Design",
    subtitle:
      "AI reviews the dental website and suggests ways to make visitors trust the clinic and book faster.",
    whatAiDoes: [
      "Checks if the homepage has a strong booking button.",
      "Suggests better service page layouts.",
      "Writes clearer website copy.",
      "Finds confusing sections that may stop patients from booking.",
    ],
    clinicSees: [
      "Website improvement suggestions.",
      "Pages that need updates.",
      "AI-generated copy for service pages.",
    ],
    nextActions: [
      "Approve homepage update.",
      "Create whitening page.",
      "Improve booking button.",
    ],
  },
  marketing: {
    title: "Digital Marketing",
    subtitle:
      "AI creates and organizes campaigns for SEO, ads, promotions, and conversion improvement.",
    whatAiDoes: [
      "Suggests Google ad ideas.",
      "Creates SEO content ideas.",
      "Finds which services are getting the most attention.",
      "Suggests how to turn more visitors into patients.",
    ],
    clinicSees: [
      "Campaign ideas.",
      "Lead numbers.",
      "Conversion improvement tasks.",
    ],
    nextActions: [
      "Approve cleaning campaign.",
      "Launch whitening promotion.",
      "Improve landing page.",
    ],
  },
  branding: {
    title: "Brand Campaigns",
    subtitle:
      "AI helps the clinic sound professional, trustworthy, and consistent across every platform.",
    whatAiDoes: [
      "Creates campaign names and taglines.",
      "Builds a brand voice for the dental office.",
      "Writes captions, ads, and website copy in the same tone.",
      "Suggests monthly campaign themes.",
    ],
    clinicSees: [
      "Brand voice settings.",
      "Campaign ideas.",
      "Ready-to-use captions and slogans.",
    ],
    nextActions: [
      "Approve campaign theme.",
      "Edit brand voice.",
      "Generate new slogan.",
    ],
  },
  integrations: {
    title: "AI Integrations",
    subtitle:
      "This section shows what tools are connected to the AmeriUX dashboard and what automation is active.",
    whatAiDoes: [
      "Connects the website chatbot to the dashboard.",
      "Routes new leads to the clinic team.",
      "Prepares future calendar and SMS automation.",
      "Keeps AI activity organized in one place.",
    ],
    clinicSees: [
      "Connected tools.",
      "Automation rules.",
      "What data is flowing into the dashboard.",
    ],
    nextActions: [
      "Connect calendar.",
      "Connect website chat.",
      "Create follow-up rule.",
    ],
  },
  ux: {
    title: "UX Strategy",
    subtitle:
      "AI studies the patient journey and finds where people get confused before booking.",
    whatAiDoes: [
      "Reviews the website flow from visitor to appointment.",
      "Finds missing trust sections.",
      "Suggests better button placement.",
      "Recommends clearer service information.",
    ],
    clinicSees: [
      "Patient journey notes.",
      "Booking flow problems.",
      "Suggested website fixes.",
    ],
    nextActions: [
      "Fix booking flow.",
      "Add patient reviews section.",
      "Improve service page clarity.",
    ],
  },
  social: {
    title: "Social Media",
    subtitle:
      "AI plans and drafts social media content for Instagram, Facebook, and Google Business.",
    whatAiDoes: [
      "Creates weekly post ideas.",
      "Writes captions for dental tips and promotions.",
      "Builds a content calendar.",
      "Suggests posts based on clinic services.",
    ],
    clinicSees: [
      "Posts ready for approval.",
      "Captions and hashtags.",
      "Weekly content plan.",
    ],
    nextActions: [
      "Approve post.",
      "Generate caption.",
      "Create next week’s calendar.",
    ],
  },
  reviews: {
    title: "Reviews",
    subtitle:
      "AI helps the dental office get more reviews and respond professionally.",
    whatAiDoes: [
      "Creates review request messages.",
      "Drafts replies to positive and negative reviews.",
      "Shows review trends.",
      "Flags reviews that need staff attention.",
    ],
    clinicSees: [
      "Review requests ready to send.",
      "Suggested replies.",
      "Reputation summary.",
    ],
    nextActions: [
      "Send review request.",
      "Approve reply.",
      "Review patient feedback.",
    ],
  },
};

export default function AmeriuxDashboard() {
  const [activeService, setActiveService] = useState("overview");
  const current = serviceData[activeService];

  return (
    <main className="min-h-screen bg-[#070b18] text-white">
      <div className="flex min-h-screen">
        <aside className="hidden w-80 border-r border-white/10 bg-[#08111f] p-6 xl:block">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">
              AmeriUX
            </p>
            <h1 className="mt-3 text-3xl font-black">AI Dashboard</h1>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Connected from the AmeriUX website. No separate login screen in this prototype.
            </p>
          </div>

          <nav className="space-y-2">
            {serviceModules.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveService(item.id)}
                className={`w-full rounded-2xl px-4 py-3 text-left transition ${
                  activeService === item.id
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/20"
                    : "text-slate-300 hover:bg-white/10"
                }`}
              >
                <p className="font-bold">{item.name}</p>
                <p className="mt-1 text-xs opacity-70">{item.short}</p>
              </button>
            ))}
          </nav>
        </aside>

        <section className="flex-1">
          <header className="border-b border-white/10 bg-[#0b1224]/90 px-6 py-5 backdrop-blur lg:px-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold text-blue-300">
                  Bright Smile Dental · Demo Clinic
                </p>
                <h2 className="mt-1 text-3xl font-black">
                  AmeriUX Dental AI Command Center
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <button className="rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-slate-200">
                  Demo Mode
                </button>
                <button className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#08111f]">
                  Generate Today’s AI Plan
                </button>
              </div>
            </div>
          </header>

          <div className="p-6 lg:p-10">
            <section className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-700/40 via-[#101a33] to-purple-700/30 p-8 shadow-2xl">
              <div className="grid gap-8 xl:grid-cols-[1.3fr_0.7fr] xl:items-center">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-200">
                    AI operating system for dental growth
                  </p>
                  <h3 className="mt-4 max-w-4xl text-5xl font-black tracking-tight">
                    One professional dashboard for patients, appointments, marketing, and growth.
                  </h3>
                  <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                    This is the first prototype of the AmeriUX AI dashboard. The clinic enters from the AmeriUX site and lands directly here to see what the AI is doing.
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-[#07111f]/80 p-5">
                  <p className="text-sm font-bold text-blue-300">Mini live dashboard</p>

                  <div className="mt-4 space-y-3">
                    {liveUpdates.slice(0, 3).map((update) => (
                      <div key={update.title} className="rounded-2xl bg-white/5 p-4">
                        <div className="flex items-center justify-between gap-4">
                          <p className="font-bold">{update.title}</p>
                          <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-200">
                            {update.tag}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-slate-400">{update.text}</p>
                        <p className="mt-2 text-xs text-slate-500">{update.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {topStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <p className="text-sm text-slate-400">{stat.label}</p>
                  <div className="mt-3 flex items-end justify-between">
                    <p className="text-3xl font-black">{stat.value}</p>
                    <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                      {stat.change}
                    </span>
                  </div>
                </div>
              ))}
            </section>

            <section className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p className="text-sm font-bold text-blue-300">Selected dashboard section</p>
                    <h3 className="mt-2 text-3xl font-black">{current.title}</h3>
                    <p className="mt-3 max-w-3xl leading-7 text-slate-400">
                      {current.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-3">
                  <div className="rounded-3xl border border-white/10 bg-[#08111f] p-5">
                    <h4 className="text-lg font-black">What AI is doing</h4>
                    <div className="mt-4 space-y-3">
                      {current.whatAiDoes.map((item) => (
                        <p key={item} className="rounded-2xl bg-white/5 p-3 text-sm leading-6 text-slate-300">
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-[#08111f] p-5">
                    <h4 className="text-lg font-black">What clinic sees</h4>
                    <div className="mt-4 space-y-3">
                      {current.clinicSees.map((item) => (
                        <p key={item} className="rounded-2xl bg-white/5 p-3 text-sm leading-6 text-slate-300">
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-[#08111f] p-5">
                    <h4 className="text-lg font-black">Next actions</h4>
                    <div className="mt-4 space-y-3">
                      {current.nextActions.map((item) => (
                        <button
                          key={item}
                          className="w-full rounded-2xl bg-gradient-to-r from-blue-600/80 to-purple-600/80 p-3 text-left text-sm font-bold"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <h3 className="text-2xl font-black">AI Activity Feed</h3>
                <p className="mt-2 text-sm text-slate-400">
                  This shows the clinic what the AI is working on in real time.
                </p>

                <div className="mt-5 space-y-3">
                  {aiActivity.map((task) => (
                    <div key={task} className="flex gap-3 rounded-2xl bg-[#08111f] p-4">
                      <div className="mt-2 h-2.5 w-2.5 rounded-full bg-blue-400" />
                      <p className="text-sm leading-6 text-slate-300">{task}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="mt-6 grid gap-6 xl:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black">Appointments</h3>
                    <p className="mt-2 text-sm text-slate-400">
                      Requests and schedule items created or organized by AI.
                    </p>
                  </div>
                  <span className="rounded-full bg-blue-500/15 px-4 py-2 text-sm font-bold text-blue-300">
                    12 pending
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {appointments.map((appt) => (
                    <div key={`${appt.time}-${appt.service}`} className="rounded-2xl border border-white/10 bg-[#08111f] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-black text-blue-300">{appt.time}</p>
                          <p className="mt-1 font-bold">{appt.service}</p>
                          <p className="text-sm text-slate-400">{appt.patient}</p>
                        </div>
                        <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs font-bold text-purple-200">
                          {appt.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black">New Clients & Leads</h3>
                    <p className="mt-2 text-sm text-slate-400">
                      Patient opportunities captured by the dashboard.
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-bold text-emerald-300">
                    Hot leads
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {leads.map((lead) => (
                    <div key={lead.need} className="rounded-2xl border border-white/10 bg-[#08111f] p-4">
                      <p className="font-black">{lead.name}</p>
                      <p className="mt-2 text-sm text-slate-400">{lead.need}</p>
                      <p className="mt-3 text-sm font-bold text-emerald-300">{lead.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-2xl font-black">All AmeriUX Services Inside One AI Dashboard</h3>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                    The menu is not a login system. It is the clinic’s control center after entering from the AmeriUX website.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {serviceModules.slice(1).map((service) => (
                  <button
                    key={service.id}
                    onClick={() => setActiveService(service.id)}
                    className="rounded-3xl border border-white/10 bg-[#08111f] p-5 text-left transition hover:-translate-y-1 hover:bg-white/10"
                  >
                    <p className="font-black">{service.name}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{service.short}</p>
                    <p className="mt-4 text-sm font-bold text-blue-300">Open module →</p>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}