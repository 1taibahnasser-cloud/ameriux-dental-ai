const messages = [
  {
    title: "New lead asking about Invisalign",
    body: "A website visitor asked for Invisalign pricing and payment options.",
    tag: "Lead",
  },
  {
    title: "Insurance question",
    body: "Patient asked if the office accepts Medicaid and what services are covered.",
    tag: "Question",
  },
  {
    title: "Cleaning appointment request",
    body: "Patient requested an afternoon cleaning appointment next week.",
    tag: "Booking",
  },
  {
    title: "Missed call follow-up",
    body: "AI sent a text after a missed call and asked what service they needed.",
    tag: "Follow-up",
  },
];

export default function InboxPage() {
  return (
    <div className="space-y-8">
      <section>
        <p className="text-[#7db7ff] font-black">INBOX</p>
        <h2 className="mt-3 text-5xl font-black">Leads, questions, and patient messages in one place.</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-white/60">
          The inbox shows what came from the website, AI receptionist, and follow-up messages.
        </p>
      </section>

      <section className="space-y-4">
        {messages.map((msg) => (
          <div key={msg.title} className="rounded-3xl border border-white/10 bg-white/[0.06] p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-black">{msg.title}</h3>
              <span className="rounded-full bg-[#7b35ff]/25 px-3 py-1 text-xs font-black text-[#c7a7ff]">
                {msg.tag}
              </span>
            </div>
            <p className="mt-3 text-white/60 leading-7">{msg.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
