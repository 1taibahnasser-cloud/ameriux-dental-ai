const appointments = [
  ["Amina R.", "Cleaning", "Tuesday, 2:30 PM", "Needs confirmation"],
  ["John D.", "Consultation", "Wednesday, 11:00 AM", "Confirmed"],
  ["Maria S.", "Whitening", "Friday, 4:15 PM", "AI follow-up sent"],
  ["Omar H.", "Invisalign", "Monday, 10:00 AM", "High-value lead"],
];

export default function AppointmentsPage() {
  return (
    <div className="space-y-8">
      <section>
        <p className="text-[#7db7ff] font-black">APPOINTMENTS</p>
        <h2 className="mt-3 text-5xl font-black">Appointments the AI helped capture.</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-white/60">
          This page lets the clinic see booking requests, confirmations, and patients who need follow-up.
        </p>
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/[0.06] overflow-hidden">
        <div className="grid grid-cols-4 gap-4 border-b border-white/10 px-6 py-4 text-sm font-black text-white/50">
          <p>Patient</p>
          <p>Service</p>
          <p>Time</p>
          <p>Status</p>
        </div>

        {appointments.map(([patient, service, time, status]) => (
          <div key={patient} className="grid grid-cols-4 gap-4 px-6 py-5 border-b border-white/10 last:border-b-0">
            <p className="font-bold">{patient}</p>
            <p className="text-white/65">{service}</p>
            <p className="text-white/65">{time}</p>
            <p className="font-bold text-[#9cc6ff]">{status}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
