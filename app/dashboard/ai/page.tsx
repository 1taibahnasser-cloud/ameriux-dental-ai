const tasks = [
  ["Missed calls handled", "42"],
  ["Patient questions answered", "88"],
  ["Appointment requests processed", "18"],
  ["Follow-ups sent", "27"],
];

export default function AIReceptionistPage() {
  return (
    <div className="space-y-8">
      <section>
        <p className="text-[#7db7ff] font-black">AI RECEPTIONIST</p>
        <h2 className="mt-3 text-5xl font-black">Your front desk assistant that never misses a lead.</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-white/60">
          This page shows what the AI receptionist is doing for the dental office:
          answering questions, helping book appointments, and following up with patients.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {tasks.map(([label, value]) => (
          <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.06] p-6">
            <p className="text-sm text-white/50">{label}</p>
            <p className="mt-4 text-4xl font-black">{value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-7">
          <h3 className="text-2xl font-black">What the AI handles</h3>
          <div className="mt-5 space-y-4">
            {[
              "Answers common patient questions",
              "Collects appointment details",
              "Checks service interest",
              "Sends follow-up messages",
              "Flags urgent messages for staff",
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-black/20 p-4 border border-white/10">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#10265f] to-[#4c1376] p-7">
          <h3 className="text-2xl font-black">Example AI message</h3>
          <div className="mt-5 rounded-3xl bg-white text-[#111827] p-6">
            <p className="font-bold">Hi Sarah, thanks for reaching out to Bright Smile Dental.</p>
            <p className="mt-3 text-gray-600 leading-7">
              We can help with a cleaning appointment. What day works best for you?
              I can also answer questions about insurance or pricing.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
