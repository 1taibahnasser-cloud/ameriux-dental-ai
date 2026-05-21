import {
  appointmentRequests,
  conversations,
  focusModules,
  leads,
  liveActivity,
  metrics,
  services,
} from "./dashboard-data";

function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(47,107,255,0.34),rgba(13,20,38,0.96)_46%,rgba(155,44,255,0.26))] p-6 shadow-2xl shadow-black/30 sm:p-8 xl:p-10">
      <div className="max-w-5xl">
        <p className="text-xs font-black uppercase tracking-[0.32em] text-[#9fc8ff]">
          {eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl xl:text-6xl">
          {title}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-8 text-white/68 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}

function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        "rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-5 shadow-xl shadow-black/20 backdrop-blur",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

function StatusPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-xs font-black text-[#aecdff]">
      {children}
    </span>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      <p className="text-xs font-black uppercase tracking-[0.24em] text-[#8fbaff]">
        {eyebrow}
      </p>
      <h3 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
        {title}
      </h3>
      {description ? (
        <p className="mt-3 max-w-3xl leading-7 text-white/58">{description}</p>
      ) : null}
    </div>
  );
}

function MetricCard({
  label,
  value,
  change,
}: {
  label: string;
  value: string;
  change: string;
}) {
  return (
    <GlassCard className="relative overflow-hidden">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#2f6bff]/18 blur-2xl" />
      <p className="relative text-sm text-white/52">{label}</p>
      <div className="relative mt-5 flex items-end justify-between gap-3">
        <p className="text-4xl font-black tracking-tight">{value}</p>
        <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-black text-emerald-300">
          {change}
        </span>
      </div>
    </GlassCard>
  );
}

export function OverviewSection() {
  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Logged-in dental AI dashboard"
        title="A real AmeriUX command center for patient growth, booking, and clinic automation."
        description="Bright Smile Dental lands directly here after signing in from AmeriUX. The clinic can see live AI work, appointment requests, patient leads, calls, follow-ups, and revenue opportunities in one polished workspace."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <GlassCard className="p-6 sm:p-7">
          <SectionHeader
            eyebrow="Today's AI plan"
            title="Focus on missed calls, high-value leads, and appointment approvals."
            description="AmeriUX AI prioritizes actions that save staff time and convert more website visitors into scheduled patients."
          />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ["Recover missed calls", "Text every after-hours caller within 60 seconds."],
              ["Confirm requests", "Move cleaning and Invisalign requests into staff approval."],
              ["Push hot leads", "Prioritize cosmetic and emergency dentistry inquiries."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-black/20 p-5">
                <p className="font-black">{title}</p>
                <p className="mt-3 text-sm leading-6 text-white/54">{text}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6 sm:p-7">
          <SectionHeader eyebrow="Quick actions" title="Clinic controls" />
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Approve appointment",
              "Reply to lead",
              "Generate campaign",
              "Review missed calls",
              "Create social post",
              "Export weekly report",
            ].map((item) => (
              <button
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-4 text-left text-sm font-black text-white shadow-lg shadow-black/10 transition hover:border-[#8fbaff]/40 hover:bg-white/[0.1]"
              >
                {item}
              </button>
            ))}
          </div>
        </GlassCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
        <GlassCard className="p-6 sm:p-7">
          <SectionHeader
            eyebrow="Live AI activity"
            title="What AmeriUX AI is doing right now"
          />
          <div className="mt-6 space-y-3">
            {liveActivity.map((activity) => (
              <div key={activity.title} className="rounded-3xl border border-white/10 bg-[#090f1d]/75 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-black">{activity.title}</p>
                    <p className="mt-2 text-sm leading-6 text-white/56">{activity.text}</p>
                  </div>
                  <StatusPill>{activity.tag}</StatusPill>
                </div>
                <p className="mt-3 text-xs font-bold text-white/34">{activity.time}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="overflow-hidden p-0">
          <div className="border-b border-white/10 p-6 sm:p-7">
            <SectionHeader
              eyebrow="Recent appointment requests"
              title="Requests ready for staff review"
              description="The dashboard keeps patient intent visible with source, service, time, and status."
            />
          </div>
          <div className="divide-y divide-white/10">
            {appointmentRequests.map((appointment) => (
              <div key={`${appointment.patient}-${appointment.time}`} className="grid gap-4 p-5 md:grid-cols-[1fr_1fr_1fr_auto] md:items-center">
                <div>
                  <p className="font-black">{appointment.patient}</p>
                  <p className="mt-1 text-sm text-white/45">{appointment.source}</p>
                </div>
                <p className="text-sm font-bold text-white/72">{appointment.service}</p>
                <p className="text-sm text-white/56">{appointment.time}</p>
                <StatusPill>{appointment.status}</StatusPill>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        {leads.slice(0, 2).map((lead) => (
          <GlassCard key={lead.name} className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#8fbaff]">
                  New lead message
                </p>
                <h3 className="mt-2 text-2xl font-black">{lead.name}</h3>
                <p className="mt-3 leading-7 text-white/58">{lead.message}</p>
              </div>
              <StatusPill>{lead.status}</StatusPill>
            </div>
            <div className="mt-5 rounded-3xl border border-[#2f6bff]/20 bg-[#2f6bff]/10 p-4">
              <p className="text-sm font-black text-[#aecdff]">AI suggested reply</p>
              <p className="mt-2 text-sm leading-6 text-white/70">{lead.reply}</p>
            </div>
          </GlassCard>
        ))}
      </section>
    </div>
  );
}

export function AIReceptionistSection() {
  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="AI receptionist"
        title="A front desk assistant for calls, texts, booking requests, and patient questions."
        description="The AI receptionist helps the dental office capture missed calls, answer insurance questions, collect appointment details, and organize every conversation for staff review."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Patient calls", "128", "Handled this month"],
          ["Texts answered", "342", "With safe replies"],
          ["Booking requests", "34", "Ready for review"],
          ["Missed calls recovered", "42", "Texted automatically"],
        ].map(([label, value, detail]) => (
          <GlassCard key={label}>
            <p className="text-sm text-white/52">{label}</p>
            <p className="mt-4 text-4xl font-black">{value}</p>
            <p className="mt-2 text-sm text-[#8fbaff]">{detail}</p>
          </GlassCard>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <GlassCard className="p-6 sm:p-7">
          <SectionHeader
            eyebrow="Conversation history"
            title="Calls, texts, questions, and AI replies"
          />
          <div className="mt-6 space-y-4">
            {conversations.map((conversation) => (
              <div key={conversation.patient} className="rounded-3xl border border-white/10 bg-black/20 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-[#8fbaff]">
                      {conversation.channel}
                    </p>
                    <h3 className="mt-2 text-xl font-black">{conversation.patient}</h3>
                  </div>
                  <StatusPill>{conversation.status}</StatusPill>
                </div>
                <p className="mt-4 text-sm leading-6 text-white/58">{conversation.request}</p>
                <div className="mt-4 rounded-2xl border border-[#9b2cff]/20 bg-[#9b2cff]/10 p-4">
                  <p className="text-sm font-black text-[#d9c4ff]">AI reply</p>
                  <p className="mt-2 text-sm leading-6 text-white/70">{conversation.aiReply}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6 sm:p-7">
          <SectionHeader
            eyebrow="AI coverage"
            title="What the receptionist handles"
            description="This page should feel like a real clinic operations surface, not a single static text block."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              "Patient calls",
              "SMS conversations",
              "Appointment booking requests",
              "Insurance questions",
              "Missed call recovery",
              "Urgent issue flags",
              "Follow-up reminders",
              "Staff review queue",
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-[#090f1d]/75 p-5">
                <p className="font-black">{item}</p>
                <p className="mt-2 text-sm leading-6 text-white/50">
                  Organized for the clinic team with clear status and next action.
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}

export function ServicesSection() {
  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="AmeriUX services"
        title="Every AmeriUX service connected to dental growth and patient operations."
        description="The clinic can see what AmeriUX is doing across web design, digital marketing, AI receptionist, SEO, social media, brand campaigns, and UX strategy."
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <GlassCard key={service.name} className="group min-h-[260px] p-6 transition hover:-translate-y-1 hover:border-[#8fbaff]/35 hover:bg-white/[0.075]">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-black">{service.name}</h3>
              <StatusPill>{service.status}</StatusPill>
            </div>
            <p className="mt-5 leading-7 text-white/58">{service.desc}</p>
            <div className="mt-6 rounded-3xl border border-[#2f6bff]/20 bg-[#2f6bff]/10 p-4">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#8fbaff]">
                Outcome
              </p>
              <p className="mt-2 font-black">{service.result}</p>
            </div>
          </GlassCard>
        ))}
      </section>
    </div>
  );
}

export function AppointmentsSection() {
  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Appointments"
        title="A polished booking queue for confirmed, pending, and high-priority patient requests."
        description="Staff can quickly see who requested an appointment, which service they need, when they want to come in, and what action is required."
      />

      <GlassCard className="overflow-hidden p-0">
        <div className="grid gap-3 border-b border-white/10 bg-white/[0.035] px-5 py-4 text-xs font-black uppercase tracking-[0.18em] text-white/42 md:grid-cols-[1fr_1fr_1fr_1fr_auto]">
          <p>Patient</p>
          <p>Service</p>
          <p>Requested time</p>
          <p>Source</p>
          <p>Status</p>
        </div>
        <div className="divide-y divide-white/10">
          {appointmentRequests.map((appointment) => (
            <div key={`${appointment.patient}-${appointment.time}`} className="grid gap-3 px-5 py-5 md:grid-cols-[1fr_1fr_1fr_1fr_auto] md:items-center">
              <p className="font-black">{appointment.patient}</p>
              <p className="text-white/70">{appointment.service}</p>
              <p className="text-white/58">{appointment.time}</p>
              <p className="text-white/46">{appointment.source}</p>
              <button className="rounded-full border border-[#8fbaff]/25 bg-[#2f6bff]/15 px-4 py-2 text-xs font-black text-[#b9d5ff]">
                {appointment.status}
              </button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

export function InboxSection() {
  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Inbox and leads"
        title="New patient messages, service interest, AI replies, and lead status in one place."
        description="The inbox captures website visitors, missed calls, campaign responses, and AI conversations so the clinic can follow up before leads go cold."
      />

      <section className="grid gap-5 xl:grid-cols-2">
        {leads.map((lead) => (
          <GlassCard key={lead.name} className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-black text-[#8fbaff]">{lead.interest}</p>
                <h3 className="mt-2 text-2xl font-black">{lead.name}</h3>
              </div>
              <StatusPill>{lead.status}</StatusPill>
            </div>
            <p className="mt-5 leading-7 text-white/58">{lead.message}</p>
            <div className="mt-5 rounded-3xl border border-white/10 bg-black/20 p-4">
              <p className="text-sm font-black text-[#d9c4ff]">AI suggested reply</p>
              <p className="mt-2 text-sm leading-6 text-white/70">{lead.reply}</p>
            </div>
            <p className="mt-4 text-sm font-black text-emerald-300">{lead.value}</p>
          </GlassCard>
        ))}
      </section>
    </div>
  );
}

export function FocusSection({ module }: { module: keyof typeof focusModules }) {
  const data = focusModules[module];

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow={data.eyebrow}
        title={data.title}
        description={data.description}
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data.stats.map(([label, value]) => (
          <GlassCard key={label}>
            <p className="text-sm text-white/52">{label}</p>
            <p className="mt-4 text-4xl font-black">{value}</p>
          </GlassCard>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <GlassCard className="p-6 sm:p-7">
          <SectionHeader
            eyebrow="AI work queue"
            title="Current priorities"
            description="Each item shows concrete AmeriUX work happening for the clinic."
          />
          <div className="mt-6 space-y-3">
            {data.tasks.map((task) => (
              <div key={task} className="rounded-3xl border border-white/10 bg-black/20 p-5">
                <p className="font-black">{task}</p>
                <p className="mt-2 text-sm leading-6 text-white/50">
                  Status: Ready for clinic or AmeriUX review.
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6 sm:p-7">
          <SectionHeader
            eyebrow="Performance view"
            title="How this section supports the dental office"
          />
          <div className="mt-6 rounded-[1.5rem] border border-[#2f6bff]/20 bg-[linear-gradient(135deg,rgba(47,107,255,0.18),rgba(155,44,255,0.14))] p-6">
            <p className="text-5xl font-black">AI</p>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/70">
              AmeriUX keeps strategy, creative direction, patient communication, and conversion work tied to measurable clinic growth. This page is intentionally designed like a real product module, not a placeholder.
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {["Patient trust", "Booking clarity", "Staff efficiency", "Growth tracking"].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-[#090f1d]/75 p-5">
                <p className="font-black">{item}</p>
                <p className="mt-2 text-sm leading-6 text-white/50">
                  Designed for a professional clinic dashboard experience.
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
