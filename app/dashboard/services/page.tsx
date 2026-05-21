const services = [
  {
    name: "Web Design",
    desc: "AI reviews the website and suggests better sections, calls to action, and patient flow.",
    status: "Active",
  },
  {
    name: "Digital Marketing",
    desc: "AI tracks leads, campaign ideas, and follow-up opportunities for dental growth.",
    status: "Active",
  },
  {
    name: "Brand Campaigns",
    desc: "AI helps create clear messaging for offers like whitening, cleanings, and Invisalign.",
    status: "Planning",
  },
  {
    name: "AI Integrations",
    desc: "AI connects patient questions, booking requests, and office workflows into one system.",
    status: "Active",
  },
  {
    name: "UX Strategy",
    desc: "AI studies where patients get confused and suggests easier steps for booking.",
    status: "Review",
  },
  {
    name: "Social Media",
    desc: "AI suggests posts, captions, and content ideas based on the clinic's services.",
    status: "Active",
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-8">
      <section>
        <p className="text-[#7db7ff] font-black">SERVICES</p>
        <h2 className="mt-3 text-5xl font-black">See what AI is doing for every AmeriUX service.</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-white/60">
          This is not just a list of services. It shows how AI supports each AmeriUX service
          for the dental clinic.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.name}
            className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 hover:bg-white/[0.09] transition"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-black">{service.name}</h3>
              <span className="rounded-full bg-[#2f6bff]/20 px-3 py-1 text-xs font-black text-[#9cc6ff]">
                {service.status}
              </span>
            </div>
            <p className="mt-4 leading-7 text-white/60">{service.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
