const services = [
  {
    title: "Web Design & Development",
    text: "AI checks the dental website, finds weak pages, and suggests better service pages, booking buttons, and content.",
  },
  {
    title: "Digital Marketing & CRO",
    text: "AI creates campaign ideas, tracks leads, and suggests changes to turn more visitors into booked patients.",
  },
  {
    title: "Brand Identity & Campaigns",
    text: "AI generates dental campaign concepts, captions, taglines, and promo ideas that match the clinic brand.",
  },
  {
    title: "AI Integrations",
    text: "AI connects receptionist chat, appointment requests, follow-ups, reminders, and patient questions in one place.",
  },
  {
    title: "UX Research & Strategy",
    text: "AI reviews the patient journey and shows where people get confused before booking.",
  },
  {
    title: "Social Media Management",
    text: "AI creates weekly post ideas, captions, and content plans for Instagram, Facebook, and Google Business.",
  },
];

const tasks = [
  "3 appointment requests need review",
  "5 follow-up messages ready to send",
  "New dental cleaning campaign generated",
  "Website booking page needs improvement",
];

export default function AmeriuxDentalDashboard() {
  return (
    <main className="min-h-screen bg-[#111827] text-white">
      <section className="mx-auto max-w-7xl px-6 py-8">
        <nav className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black tracking-tight">AmeriUX Dental AI</h1>
            <p className="text-sm text-slate-400">AI dashboard for dental clinics</p>
          </div>

          <button className="rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500">
            Clinic Login
          </button>
        </nav>

        <section className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-r from-blue-700 to-purple-700 p-8 shadow-2xl">
          <p className="text-sm font-semibold text-blue-100">Welcome back</p>
          <h2 className="mt-3 text-5xl font-black">
            Run your dental clinic marketing with AI
          </h2>
          <p className="mt-4 max-w-3xl text-lg text-blue-100">
            This dashboard helps dental offices manage their website, marketing,
            brand, social media, patient questions, and appointment requests from one place.
          </p>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">Appointment requests</p>
            <p className="mt-2 text-3xl font-black">12</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">Leads this week</p>
            <p className="mt-2 text-3xl font-black">34</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">AI tasks completed</p>
            <p className="mt-2 text-3xl font-black">86</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">Revenue opportunity</p>
            <p className="mt-2 text-3xl font-black">$8.4k</p>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 lg:col-span-2">
            <h3 className="text-2xl font-bold">AmeriUX Services Dashboard</h3>
            <p className="mt-2 text-slate-400">
              Each section represents one service the AI helps automate for the dental clinic.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="rounded-2xl border border-white/10 bg-[#0b1628] p-5"
                >
                  <h4 className="font-bold text-blue-300">{service.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {service.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-2xl font-bold">AI Receptionist</h3>
            <p className="mt-2 text-sm text-slate-400">
              Handles common patient questions and helps request appointments based on clinic availability.
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-[#0b1628] p-4">
                <p className="text-sm text-slate-400">Patient asks</p>
                <p className="mt-2 font-semibold">
                  “Do you have cleaning appointments this week?”
                </p>
              </div>

              <div className="rounded-2xl bg-blue-600 p-4">
                <p className="text-sm text-blue-100">AI replies</p>
                <p className="mt-2 font-semibold">
                  “Yes. I can help you request an appointment. What day works best?”
                </p>
              </div>

              <button className="w-full rounded-xl bg-purple-600 px-4 py-3 font-semibold hover:bg-purple-500">
                View Receptionist Inbox
              </button>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-2xl font-bold">AI Task Queue</h3>
          <p className="mt-2 text-slate-400">
            This is where the clinic sees what the AI is doing automatically.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {tasks.map((task) => (
              <div
                key={task}
                className="rounded-2xl border border-white/10 bg-[#0b1628] p-5"
              >
                <p className="font-semibold">{task}</p>
                <p className="mt-2 text-sm text-slate-400">Status: Ready for review</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
