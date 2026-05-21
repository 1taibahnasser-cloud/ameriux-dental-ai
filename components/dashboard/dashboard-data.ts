export const navItems = [
  { name: "Overview", href: "/", label: "Command center", key: "overview" },
  { name: "AI Receptionist", href: "/dashboard/ai", label: "Calls and chat", key: "ai" },
  { name: "Services", href: "/dashboard/services", label: "AmeriUX work", key: "services" },
  { name: "Appointments", href: "/dashboard/appointments", label: "Requests", key: "appointments" },
  { name: "Inbox / Leads", href: "/dashboard/inbox", label: "New patients", key: "inbox" },
  { name: "Web Design", href: "/dashboard/web-design", label: "Website growth", key: "web-design" },
  { name: "Digital Marketing", href: "/dashboard/marketing", label: "Ads and SEO", key: "marketing" },
  { name: "Brand Campaigns", href: "/dashboard/branding", label: "Clinic voice", key: "branding" },
  { name: "AI Integrations", href: "/dashboard/integrations", label: "Automation", key: "integrations" },
  { name: "UX Strategy", href: "/dashboard/ux", label: "Patient journey", key: "ux" },
  { name: "Social Media", href: "/dashboard/social", label: "Content engine", key: "social" },
];

export const metrics = [
  { label: "Appointments booked", value: "34", change: "+28%" },
  { label: "New patient leads", value: "76", change: "+41%" },
  { label: "Calls handled", value: "128", change: "+36%" },
  { label: "Follow-ups sent", value: "212", change: "+64%" },
  { label: "Revenue saved", value: "$18.4k", change: "+22%" },
];

export const liveActivity = [
  {
    title: "Missed call recovered",
    text: "AI texted a patient who called after hours and collected the service request.",
    tag: "Call",
    time: "2 min ago",
  },
  {
    title: "Insurance question answered",
    text: "A visitor asked about Medicaid and accepted plans. AI drafted a staff-approved reply.",
    tag: "AI Reply",
    time: "8 min ago",
  },
  {
    title: "Cleaning appointment requested",
    text: "New patient requested a Tuesday afternoon cleaning and shared contact details.",
    tag: "Booking",
    time: "14 min ago",
  },
  {
    title: "Whitening campaign drafted",
    text: "AmeriUX AI generated a promotion for Google Business and Instagram.",
    tag: "Marketing",
    time: "24 min ago",
  },
];

export const appointmentRequests = [
  {
    patient: "Amina R.",
    service: "Dental cleaning",
    time: "Today, 2:30 PM",
    status: "Needs confirmation",
    source: "Website chat",
  },
  {
    patient: "Marcus T.",
    service: "Emergency tooth pain",
    time: "Today, 5:10 PM",
    status: "High priority",
    source: "Missed call",
  },
  {
    patient: "Sarah K.",
    service: "Invisalign consult",
    time: "Tomorrow, 11:00 AM",
    status: "Pending",
    source: "Google ad",
  },
  {
    patient: "Omar H.",
    service: "Whitening",
    time: "Friday, 4:15 PM",
    status: "Confirmed",
    source: "Instagram",
  },
];

export const leads = [
  {
    name: "New family dentistry lead",
    message: "Looking for a clinic for two children and a parent cleaning.",
    interest: "Family dentistry",
    reply: "Hi, we can help your family get scheduled together. What day works best?",
    status: "New lead",
    value: "$720 potential",
  },
  {
    name: "Invisalign pricing inquiry",
    message: "Asked about monthly payment options and consultation availability.",
    interest: "Invisalign",
    reply: "We offer consultations and can explain payment options before booking.",
    status: "Hot lead",
    value: "$3,200 potential",
  },
  {
    name: "Emergency appointment",
    message: "Patient has tooth pain and wants the earliest available visit.",
    interest: "Emergency care",
    reply: "I can help request the earliest available emergency appointment.",
    status: "Urgent",
    value: "$450 potential",
  },
  {
    name: "Cosmetic dentistry question",
    message: "Asked whether whitening or veneers are better for stained teeth.",
    interest: "Cosmetic dentistry",
    reply: "A consultation can help compare whitening and veneer options.",
    status: "Follow up",
    value: "$1,600 potential",
  },
];

export const conversations = [
  {
    channel: "Phone",
    patient: "Missed call from new patient",
    request: "Wanted to know if same-day emergency visits are available.",
    aiReply: "AI sent a text asking for pain level, location, and preferred callback time.",
    status: "Recovered",
  },
  {
    channel: "Text",
    patient: "Sarah K.",
    request: "Asked if the clinic accepts her insurance for cleanings.",
    aiReply: "AI explained that staff can verify benefits and collected plan details.",
    status: "Needs staff review",
  },
  {
    channel: "Website chat",
    patient: "New visitor",
    request: "Asked for whitening cost and Saturday availability.",
    aiReply: "AI shared consultation next steps and created a lead card.",
    status: "Lead captured",
  },
];

export const services = [
  {
    name: "Web Design",
    desc: "AmeriUX improves the clinic website structure, service pages, booking flow, and trust sections so patients can request appointments faster.",
    status: "Active",
    result: "Higher booking intent",
  },
  {
    name: "Digital Marketing",
    desc: "Campaigns, SEO ideas, offer testing, and conversion improvements are organized around services like cleanings, Invisalign, and whitening.",
    status: "Active",
    result: "More qualified leads",
  },
  {
    name: "AI Receptionist",
    desc: "AI handles calls, texts, website chat, appointment requests, insurance questions, missed call recovery, and follow-up messages.",
    status: "Live",
    result: "Fewer missed patients",
  },
  {
    name: "SEO",
    desc: "AmeriUX identifies local search opportunities and creates service content that can help the clinic show up for high-intent dental searches.",
    status: "Planning",
    result: "Local visibility",
  },
  {
    name: "Social Media",
    desc: "AI drafts posts, captions, patient education content, and promotion ideas for Instagram, Facebook, and Google Business.",
    status: "Active",
    result: "Consistent content",
  },
  {
    name: "Brand Campaigns",
    desc: "Campaign names, tone, slogans, offer messaging, and visual direction stay consistent with the clinic and AmeriUX style.",
    status: "Review",
    result: "Stronger brand trust",
  },
  {
    name: "UX Strategy",
    desc: "AmeriUX maps the patient journey and finds weak points that stop people from booking, calling, or trusting the office.",
    status: "Active",
    result: "Clearer patient flow",
  },
];

export const focusModules = {
  "web-design": {
    eyebrow: "Website growth system",
    title: "Web Design built for dental patient conversion.",
    description:
      "AmeriUX turns the dental site into a trust-building booking engine with better service pages, stronger calls to action, and clearer patient paths.",
    stats: [
      ["Pages reviewed", "18"],
      ["CTA fixes", "12"],
      ["Copy drafts", "9"],
      ["Booking gaps", "6"],
    ],
    tasks: [
      "Improve homepage appointment section",
      "Create Invisalign service page copy",
      "Add trust signals near booking buttons",
      "Simplify mobile booking flow",
    ],
  },
  marketing: {
    eyebrow: "Growth engine",
    title: "Digital Marketing that turns attention into booked visits.",
    description:
      "Campaigns, SEO ideas, offers, and conversion improvements are tracked in one dashboard so the clinic knows where new patients are coming from.",
    stats: [
      ["Campaigns active", "5"],
      ["Lead sources", "8"],
      ["SEO topics", "24"],
      ["Offers testing", "3"],
    ],
    tasks: [
      "Launch whitening campaign",
      "Draft emergency dentistry ad copy",
      "Review Google Business service posts",
      "Optimize Invisalign lead form",
    ],
  },
  branding: {
    eyebrow: "Brand command",
    title: "Brand Campaigns that make the clinic feel premium and trusted.",
    description:
      "AmeriUX keeps messaging consistent across website pages, social posts, ads, and patient follow-ups.",
    stats: [
      ["Campaign concepts", "11"],
      ["Captions drafted", "36"],
      ["Offer angles", "7"],
      ["Brand checks", "18"],
    ],
    tasks: [
      "Approve monthly campaign theme",
      "Refine friendly professional tone",
      "Draft whitening slogan options",
      "Create family dentistry message set",
    ],
  },
  integrations: {
    eyebrow: "Connected automation",
    title: "AI Integrations that connect every patient touchpoint.",
    description:
      "Website chat, missed calls, appointment requests, lead routing, follow-ups, and future calendar workflows are organized for the clinic team.",
    stats: [
      ["Automations", "14"],
      ["Connected channels", "5"],
      ["Rules active", "21"],
      ["Tasks routed", "94"],
    ],
    tasks: [
      "Connect calendar approval workflow",
      "Route emergency requests to staff",
      "Create review request automation",
      "Sync website lead forms",
    ],
  },
  ux: {
    eyebrow: "Patient journey",
    title: "UX Strategy that removes friction before booking.",
    description:
      "AmeriUX studies where patients hesitate, what information they need, and how the clinic can make each step feel clear and trustworthy.",
    stats: [
      ["Journey steps", "9"],
      ["Friction points", "13"],
      ["Mobile checks", "16"],
      ["Trust gaps", "5"],
    ],
    tasks: [
      "Clarify insurance information path",
      "Move appointment CTA higher on mobile",
      "Add patient review proof near services",
      "Simplify service comparison content",
    ],
  },
  social: {
    eyebrow: "Content engine",
    title: "Social Media content that keeps the clinic visible.",
    description:
      "AI drafts educational posts, service promotions, captions, and weekly calendars that match the AmeriUX and clinic brand voice.",
    stats: [
      ["Posts drafted", "28"],
      ["Platforms", "3"],
      ["Campaign themes", "6"],
      ["Review prompts", "10"],
    ],
    tasks: [
      "Approve this week's Instagram captions",
      "Create cleaning reminder post",
      "Draft Google Business update",
      "Generate patient education carousel",
    ],
  },
} as const;
