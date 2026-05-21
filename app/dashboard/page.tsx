const stats = [
  ["Appointments Booked", "18", "+24%"],
  ["New Patient Leads", "9", "+31%"],
  ["AI Tasks Completed", "126", "+52%"],
  ["Estimated Revenue Saved", "$9.8k", "+18%"],
];

const activity = [
  "AI answered an insurance question about Medicaid coverage.",
  "New cleaning request received for Tuesday afternoon.",
  "Follow-up message sent to Invisalign lead.",
  "Website visitor asked about pricing and availability.",
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#10265f] via-[#101827] to-[#4c1376] p-10 shadow-2xl">
        <div className="max-w-4xl">
          <p className="text-sm font-black tracking-[0.35em] text-[#a8cfff]">
            AI OPERATING SYSTEM FOR DENTAL GROWTH
          </p>
          <h2 className="mt-6 text-5xl font-black leading-tight">
            One professional dashboard for appointments, leads, services, and AI work.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
            This is where the dental office lands after signing in from AmeriUX.
            The clinic can see what the AI is doing, what services are active,
            and what needs attention.
          </p>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, change]) => (
          <div
            key={label}
            className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-xl"
          >
            <p className="text-sm text-white/50">{label}</p>
            <div className="mt-5 flex items-end justify-between">
              <p className="text-4xl font-black">{value}</p>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-black text-emerald-300">
                {change}
              </span>
            </div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7">
          <p className="text-[#7db7ff] font-black">Today&apos;s AI Plan</p>
          <h3 className="mt-3 text-3xl font-black">Focus on missed calls and high-value leads</h3>
          <p className="mt-4 text-white/60 leading-7">
            The AI should prioritize appointment requests, reply to pricing questions,
            and push Invisalign leads into follow-up messages.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {["Reply faster", "Book cleanings", "Follow up leads"].map((item) => (
              <div key={item} className="rounded-2xl bg-black/20 p-4 border border-white/10">
                <p className="font-bold">{item}</p>
                <p className="mt-2 text-sm text-white/45">Active priority</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7">
          <p className="text-[#7db7ff] font-black">Live Activity</p>
          <div className="mt-5 space-y-3">
            {activity.map((item) => (
              <div key={item} className="rounded-2xl bg-black/20 p-4 border border-white/10">
                <p className="text-white/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
