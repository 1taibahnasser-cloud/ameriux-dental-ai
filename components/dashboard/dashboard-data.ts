export const navItems = [
  { name: "Overview", href: "/", label: "Clinic command" },
  { name: "AI Receptionist", href: "/dashboard/ai", label: "Calls and chats" },
  { name: "Appointments", href: "/dashboard/appointments", label: "Schedule manager" },
  { name: "Leads", href: "/dashboard/leads", label: "CRM inbox" },
  { name: "Services", href: "/dashboard/services", label: "Agency operations" },
  { name: "Analytics", href: "/dashboard/analytics", label: "Growth signals" },
  { name: "Settings", href: "/dashboard/settings", label: "Clinic setup" },
];

export const pageTitles: Record<string, { title: string; crumb: string }> = {
  "/": { title: "Overview", crumb: "Dashboard / Overview" },
  "/dashboard": { title: "Overview", crumb: "Dashboard / Overview" },
  "/dashboard/ai": { title: "AI Receptionist", crumb: "Dashboard / AI Receptionist" },
  "/dashboard/appointments": { title: "Appointments", crumb: "Dashboard / Appointments" },
  "/dashboard/leads": { title: "Leads", crumb: "Dashboard / Leads" },
  "/dashboard/inbox": { title: "Leads", crumb: "Dashboard / Leads" },
  "/dashboard/services": { title: "Services", crumb: "Dashboard / Services" },
  "/dashboard/analytics": { title: "Analytics", crumb: "Dashboard / Analytics" },
  "/dashboard/settings": { title: "Settings", crumb: "Dashboard / Settings" },
};

export const kpis = [
  { label: "Appointments booked", value: "34", change: "+18%", detail: "this month" },
  { label: "New patient leads", value: "76", change: "+32%", detail: "qualified" },
  { label: "Calls handled", value: "128", change: "+24%", detail: "AI assisted" },
  { label: "Follow-ups sent", value: "212", change: "+41%", detail: "automated" },
];

export const activity = [
  { title: "Missed call recovered", text: "AI texted Marcus T. and collected emergency visit details.", tag: "Call", time: "2m" },
  { title: "Lead routed", text: "Invisalign inquiry was marked high value and added to follow-up.", tag: "Lead", time: "9m" },
  { title: "Appointment request", text: "Amina R. requested a cleaning for today at 2:30 PM.", tag: "Booking", time: "14m" },
  { title: "Campaign task ready", text: "Whitening post and Google Business update need approval.", tag: "Service", time: "31m" },
];

export const appointments = [
  { patient: "Amina R.", service: "Dental cleaning", date: "Today", time: "2:30 PM", status: "Needs confirmation", source: "Website chat" },
  { patient: "Marcus T.", service: "Emergency tooth pain", date: "Today", time: "5:10 PM", status: "Urgent", source: "Missed call" },
  { patient: "Sarah K.", service: "Invisalign consult", date: "Tomorrow", time: "11:00 AM", status: "Pending", source: "Google ad" },
  { patient: "Omar H.", service: "Whitening", date: "Friday", time: "4:15 PM", status: "Confirmed", source: "Instagram" },
  { patient: "Nadia P.", service: "New patient exam", date: "Monday", time: "9:00 AM", status: "Follow-up sent", source: "Referral page" },
];

export const leads = [
  {
    name: "Family dentistry inquiry",
    source: "Website form",
    interest: "Family dentistry",
    urgency: "Medium",
    message: "Looking for cleanings for two children and one parent.",
    nextStep: "Send family appointment options",
    status: "New",
  },
  {
    name: "Invisalign pricing lead",
    source: "Google ad",
    interest: "Invisalign",
    urgency: "High",
    message: "Asked about monthly payment options and consultation availability.",
    nextStep: "Offer consultation times",
    status: "Hot",
  },
  {
    name: "Emergency tooth pain",
    source: "Missed call",
    interest: "Emergency care",
    urgency: "Urgent",
    message: "Wants the earliest available appointment today.",
    nextStep: "Call now",
    status: "Priority",
  },
  {
    name: "Cosmetic consult",
    source: "Instagram",
    interest: "Whitening / veneers",
    urgency: "Low",
    message: "Asked which treatment is better for stained teeth.",
    nextStep: "Send cosmetic consult link",
    status: "Nurture",
  },
];

export const callLogs = [
  { patient: "Marcus T.", type: "Missed call", topic: "Emergency pain", status: "Recovered", time: "8:42 AM" },
  { patient: "Sarah K.", type: "Text", topic: "Insurance coverage", status: "Needs review", time: "9:16 AM" },
  { patient: "New visitor", type: "Website chat", topic: "Whitening price", status: "Lead captured", time: "10:05 AM" },
  { patient: "Nadia P.", type: "Call", topic: "New patient exam", status: "Booked", time: "11:20 AM" },
];

export const serviceFilters = ["All", "Web", "Marketing", "AI", "Brand", "Social", "UX"] as const;

export const serviceCards = [
  {
    name: "Website Conversion System",
    category: "Web",
    description: "Homepage, service pages, trust sections, and booking flow improvements.",
    status: "Active",
    progress: 72,
    deliverables: ["Homepage CTA audit", "Invisalign page copy", "Mobile booking notes"],
    action: "Review web plan",
  },
  {
    name: "Digital Marketing Campaigns",
    category: "Marketing",
    description: "Google Business, local SEO, paid offer ideas, and lead conversion tracking.",
    status: "In review",
    progress: 58,
    deliverables: ["Whitening promo", "Emergency ad copy", "SEO topic list"],
    action: "Approve campaign",
  },
  {
    name: "AI Receptionist Automation",
    category: "AI",
    description: "Missed call recovery, chat intake, insurance Q&A, and follow-up routing.",
    status: "Live",
    progress: 86,
    deliverables: ["Call scripts", "Follow-up rules", "Urgent lead routing"],
    action: "Open workflow",
  },
  {
    name: "Brand Campaign System",
    category: "Brand",
    description: "Offer messaging, clinic voice, campaign naming, and patient-facing copy.",
    status: "Planning",
    progress: 44,
    deliverables: ["Brand tone", "Whitening slogans", "Family dentistry messaging"],
    action: "Edit campaign",
  },
  {
    name: "Social Content Engine",
    category: "Social",
    description: "Weekly posts, captions, patient education, and Google Business updates.",
    status: "Active",
    progress: 64,
    deliverables: ["4 Instagram captions", "2 Google posts", "Review request prompt"],
    action: "Review posts",
  },
  {
    name: "Patient Journey UX",
    category: "UX",
    description: "Booking friction, mobile flow, trust placement, and service clarity.",
    status: "Needs input",
    progress: 51,
    deliverables: ["Journey map", "Trust gaps", "Mobile CTA fixes"],
    action: "View UX notes",
  },
  {
    name: "Local SEO Service Pages",
    category: "Marketing",
    description: "Search-focused pages for cleanings, emergency care, Invisalign, and whitening.",
    status: "Drafting",
    progress: 39,
    deliverables: ["Keyword map", "Page outlines", "Meta descriptions"],
    action: "Review drafts",
  },
];

export const analytics = [
  { label: "Lead conversion", value: "18.6%", note: "+3.2% from last month" },
  { label: "Avg response time", value: "42s", note: "AI-assisted" },
  { label: "Booked revenue", value: "$18.4k", note: "estimated" },
  { label: "Missed call recovery", value: "74%", note: "after hours" },
];
