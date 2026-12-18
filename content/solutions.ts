import type { PlanId } from "./pricing";

export type ScreenKey =
  | "records-dashboard"
  | "school-results"
  | "patient-record"
  | "case-tracker"
  | "staff-registry"
  | "ai-chat"
  | "website"
  | "members-ledger"
  | "mobile-app";

export type Moment = { time: string; text: string };

export type Solution = {
  slug: string;
  name: string;
  short: string; // nav label
  sector: string;
  outcome: string; // one sentence for cards
  headline: string; // problem-first hero headline
  sub: string;
  primaryScreen: ScreenKey;
  screens: { key: ScreenKey; caption: string; device: "laptop" | "phone" | "browser" }[];
  without: Moment[];
  with: Moment[];
  outcomes: string[];
  plan: PlanId;
  faqs: { q: string; a: string }[];
  keywords: string[];
};

export const solutions: Solution[] = [
  {
    slug: "ai-agents",
    name: "AI agents & assistants",
    short: "AI agents",
    sector: "Any team with customers or paperwork",
    outcome: "AI that answers customers, reads documents and handles the repetitive work, around the clock.",
    headline: "Your best staff member never sleeps, never forgets, never keeps customers waiting.",
    sub: "AI agents trained on your prices, policies and records. They answer customers on WhatsApp and your website, read and file incoming forms and receipts, book appointments and pass hot leads to your team.",
    primaryScreen: "ai-chat",
    screens: [
      { key: "ai-chat", caption: "Answers in your tone, with your real prices.", device: "phone" },
      { key: "records-dashboard", caption: "See every conversation, lead and booking it handled.", device: "laptop" },
    ],
    without: [
      { time: "8am", text: "You wake up to 23 unread WhatsApp messages. Half are asking the same question." },
      { time: "12pm", text: "Staff are copy-pasting the same price list into chats all afternoon." },
      { time: "6pm", text: "You close the shop. Messages keep coming in. Nobody answers." },
      { time: "11pm", text: "A customer ready to pay gives up and buys from whoever replied first." },
    ],
    with: [
      { time: "8am", text: "The overnight questions were already answered. You read a short summary of the leads." },
      { time: "12pm", text: "Common questions are handled instantly, so your team works on the real orders." },
      { time: "6pm", text: "The assistant keeps answering, with your real stock and prices." },
      { time: "11pm", text: "The late customer gets an answer, a payment link and a booking. You get the sale." },
    ],
    outcomes: [
      "Customers answered in seconds, 24/7",
      "Reads forms, receipts and letters, then files the data",
      "Hot leads passed to a human with full context",
      "Bookings and orders captured while you sleep",
      "Learns your prices, policies and tone",
      "You see and control every conversation",
    ],
    plan: "work-247",
    faqs: [
      { q: "Will it say wrong things to my customers?", a: "It only answers from information you approve. When it isn't sure, it hands the chat to a person." },
      { q: "Does it work on my existing WhatsApp number?", a: "It works with the WhatsApp Business platform. We'll help you set up the right number for it." },
      { q: "Can I see what it said?", a: "Yes. Every conversation is saved, and you can take over any chat at any time." },
    ],
    keywords: ["AI WhatsApp assistant for business", "AI agents for business Nigeria", "WhatsApp chatbot Nigeria"],
  },
  {
    slug: "automation",
    name: "Workflow automation & integrations",
    short: "Automation",
    sector: "Growing businesses & institutions",
    outcome: "Connect your payments, bank, WhatsApp and software so the work moves itself.",
    headline: "Your staff shouldn't be the cable between your systems.",
    sub: "We connect the tools you already use (Paystack, Flutterwave, bank alerts, WhatsApp, SMS, email, spreadsheets and accounting software), automate the steps in between and put live dashboards on top.",
    primaryScreen: "records-dashboard",
    screens: [
      { key: "records-dashboard", caption: "Payments, orders and approvals flowing in live, from every channel.", device: "laptop" },
      { key: "ai-chat", caption: "Receipts, reminders and alerts go out on WhatsApp by themselves.", device: "phone" },
    ],
    without: [
      { time: "8am", text: "Someone downloads last night's payments and retypes them into the spreadsheet." },
      { time: "12pm", text: "A customer says they've paid. Three people check three different apps to confirm it." },
      { time: "6pm", text: "Invoices, receipts and reminders go out by hand, whenever someone remembers." },
      { time: "11pm", text: "The owner wants today's numbers. They'll arrive next week, once someone compiles them." },
    ],
    with: [
      { time: "8am", text: "Overnight payments are already matched to customers and recorded. Nobody typed a thing." },
      { time: "12pm", text: "One search confirms the payment. The receipt reached the customer's WhatsApp an hour ago." },
      { time: "6pm", text: "Reminders, invoices and follow-ups go out on schedule, every time." },
      { time: "11pm", text: "Today's figures are on the owner's phone, live, from every channel." },
    ],
    outcomes: [
      "Payments matched and recorded automatically",
      "Your apps share one set of data",
      "Receipts, invoices and reminders sent on schedule",
      "Live dashboards across every channel",
      "Fewer typing errors, fewer disputes",
      "Every automated step logged and auditable",
    ],
    plan: "run-smarter",
    faqs: [
      { q: "What can you connect?", a: "Most tools with an API or a data export: Paystack, Flutterwave, bank alerts, WhatsApp Business, SMS gateways, email, Google Sheets and common accounting software. We check your setup in a free discovery session." },
      { q: "Do we have to replace the software we already use?", a: "No. We connect what you have and only build new pieces where there's a gap." },
      { q: "What if a connected service goes down?", a: "Jobs wait and retry, and your team gets an alert. Nothing is silently lost." },
    ],
    keywords: ["workflow automation Nigeria", "business process automation Nigeria", "Paystack integration Nigeria", "API integration Abuja"],
  },
  {
    slug: "government",
    name: "Government MDA systems",
    short: "Government",
    sector: "MDAs & public agencies",
    outcome: "Every staff file, minute and signature found in seconds and tracked forever.",
    headline: "Every staff file, minute and signature: found in seconds, tracked forever.",
    sub: "Digital staff registry, file movement tracking and approval workflows built for how MDAs actually work, with a full audit trail.",
    primaryScreen: "staff-registry",
    screens: [
      { key: "staff-registry", caption: "Nominal roll, postings and promotions, searchable in seconds.", device: "laptop" },
      { key: "case-tracker", caption: "Track every file: who has it, since when, and what's pending.", device: "laptop" },
      { key: "records-dashboard", caption: "Management sees what's moving and what's stuck.", device: "laptop" },
    ],
    without: [
      { time: "8am", text: "A file was 'sent to the Director' two weeks ago. Nobody can say where it is now." },
      { time: "12pm", text: "Registry staff spend the afternoon searching cabinets for a promotion letter." },
      { time: "6pm", text: "The nominal roll in HR doesn't match the one in Accounts." },
      { time: "11pm", text: "An audit query is due tomorrow. The minute sheet is missing a signature." },
    ],
    with: [
      { time: "8am", text: "Open the file's trail: every desk it reached, every minute, timestamped." },
      { time: "12pm", text: "Search by name or IPPIS number. The letter is on screen in seconds." },
      { time: "6pm", text: "One staff record feeds HR, Accounts and Management. There's one truth." },
      { time: "11pm", text: "The audit report prints itself, with every approval and who gave it." },
    ],
    outcomes: [
      "Any staff file found in seconds",
      "Every file movement tracked, desk to desk",
      "Approvals with a complete audit trail",
      "One nominal roll across departments",
      "Role-based access by grade and unit",
      "Runs on your servers or ours",
    ],
    plan: "run-smarter",
    faqs: [
      { q: "Can it be hosted on government infrastructure?", a: "Yes. We can deploy on your own servers or a Nigerian data centre, and hand over full documentation." },
      { q: "How do you handle the existing paper files?", a: "We plan a digitisation project with your registry: scanning, indexing and checks, in phases." },
      { q: "Do you follow procurement procedures?", a: "Yes. We provide the documentation your procurement process needs. Contact us for the details." },
    ],
    keywords: ["MDA staff registry software", "electronic file management Nigeria"],
  },
  {
    slug: "schools",
    name: "School management",
    short: "Schools",
    sector: "Private schools & training centres",
    outcome: "Compute results, track fees and talk to parents without the end-of-term all-nighters.",
    headline: "Results day shouldn't mean three sleepless nights.",
    sub: "Scores, report cards, fees and parent messages in one system your teachers will actually use, even when the light goes off.",
    primaryScreen: "school-results",
    screens: [
      { key: "school-results", caption: "Scores go in once. Positions, averages and report cards come out.", device: "laptop" },
      { key: "records-dashboard", caption: "Fees collected, owing and overdue: live, by class.", device: "laptop" },
      { key: "ai-chat", caption: "Parents ask about fees or results on WhatsApp and get an answer.", device: "phone" },
    ],
    without: [
      { time: "8am", text: "Three parents are at the gate asking why their child's result isn't ready." },
      { time: "12pm", text: "The bursar is matching bank alerts to a notebook to see who has paid." },
      { time: "6pm", text: "A teacher retypes 40 scores because one column in the spreadsheet shifted." },
      { time: "11pm", text: "The principal is still signing report cards, checking positions by hand." },
    ],
    with: [
      { time: "8am", text: "Parents already have the result on their phone. Nobody is queueing at the gate." },
      { time: "12pm", text: "The bursar opens one screen: who's paid, who's owing, who needs a reminder." },
      { time: "6pm", text: "Teachers enter scores once, from any device. Totals and positions calculate themselves." },
      { time: "11pm", text: "The principal is asleep. Report cards were approved and printed at 4pm." },
    ],
    outcomes: [
      "Report cards in minutes, not nights",
      "Know exactly who has paid fees, today",
      "Parents get results and reminders on their phones",
      "Every student's history in one place, from JSS1 to SS3",
      "Keeps working when the internet or light goes off",
      "Role-based logins for teachers, bursar and principal",
    ],
    plan: "run-smarter",
    faqs: [
      { q: "Can teachers use it without much computer experience?", a: "Yes. Score entry looks like the broadsheet they already use. We train every teacher before the first term." },
      { q: "Can we bring in our old records?", a: "Yes. We import students, classes and past results from your spreadsheets as part of setup." },
      { q: "What if the internet goes off during exams?", a: "Score entry works offline and syncs when the connection returns. Nothing is lost." },
    ],
    keywords: ["school management software Nigeria", "school result software"],
  },
  {
    slug: "clinics",
    name: "Clinic & hospital management",
    short: "Clinics",
    sector: "Private clinics, labs & pharmacies",
    outcome: "Every patient's history on screen in seconds, whoever is on shift.",
    headline: "A patient's history should never depend on who's on shift.",
    sub: "Patient records, appointments, lab results, pharmacy stock and billing in one place, so every nurse and doctor sees the full picture.",
    primaryScreen: "patient-record",
    screens: [
      { key: "patient-record", caption: "Allergies, visits, prescriptions and labs on one screen.", device: "laptop" },
      { key: "records-dashboard", caption: "Daily takings, HMO claims and stock levels at a glance.", device: "laptop" },
      { key: "ai-chat", caption: "Patients book and confirm appointments on WhatsApp.", device: "phone" },
    ],
    without: [
      { time: "8am", text: "A returning patient waits 25 minutes while records staff search for a folder." },
      { time: "12pm", text: "The night nurse's notes are in a book nobody can find." },
      { time: "6pm", text: "Pharmacy runs out of a common drug. Nobody noticed stock was low." },
      { time: "11pm", text: "An HMO disputes a claim. The paperwork is incomplete again." },
    ],
    with: [
      { time: "8am", text: "Type a name or phone number. The full history opens before the patient sits down." },
      { time: "12pm", text: "Every note, vital sign and prescription is on the record, signed and timed." },
      { time: "6pm", text: "Low-stock alerts reach the pharmacist days before anything runs out." },
      { time: "11pm", text: "HMO claims are generated from the visit itself, complete and ready to submit." },
    ],
    outcomes: [
      "Any patient record found in seconds",
      "No lost notes between shifts",
      "Stock alerts before shelves run empty",
      "Cleaner HMO claims and faster payment",
      "Daily takings visible from your phone",
      "Access controls so staff only see what they should",
    ],
    plan: "run-smarter",
    faqs: [
      { q: "Is patient data kept private?", a: "Yes. Every user has their own login and role, every view is logged, and data is encrypted and backed up daily." },
      { q: "Does it work for a small clinic?", a: "Yes. We switch on only what you need: records and billing first, labs and pharmacy when you're ready." },
      { q: "Can we keep using it during network outages?", a: "Yes. Front desk and ward screens keep working offline and sync when the connection returns." },
    ],
    keywords: ["clinic management system Nigeria", "hospital software Nigeria"],
  },
  {
    slug: "law-firms",
    name: "Law firm management",
    short: "Law firms",
    sector: "Law firms & chambers",
    outcome: "Never miss a court date or lose a case file again.",
    headline: "Never miss a court date or lose a case file again.",
    sub: "Case files, court dates, client records, documents and billable time in one secure place your whole chamber can rely on.",
    primaryScreen: "case-tracker",
    screens: [
      { key: "case-tracker", caption: "Every matter, next date and responsible counsel.", device: "laptop" },
      { key: "records-dashboard", caption: "Fees billed, received and outstanding per client.", device: "laptop" },
    ],
    without: [
      { time: "8am", text: "Counsel arrives at court and realises the adjournment notice was in someone else's bag." },
      { time: "12pm", text: "A client calls for an update. Nobody in chambers knows where the file is." },
      { time: "6pm", text: "Billing is a guess because nobody tracked the hours." },
      { time: "11pm", text: "A junior is photocopying exhibits for tomorrow, from three different folders." },
    ],
    with: [
      { time: "8am", text: "Everyone's court diary arrived on their phone last night, with the suit number and court." },
      { time: "12pm", text: "Search the client's name. The file, the last hearing and the next step are right there." },
      { time: "6pm", text: "Time is logged against each matter, so invoices write themselves." },
      { time: "11pm", text: "Exhibits are scanned, tagged and ready. The junior went home at six." },
    ],
    outcomes: [
      "Court dates nobody forgets",
      "Any case file found in seconds",
      "Clients updated without chasing counsel",
      "Accurate bills from tracked time",
      "Documents versioned and tagged by matter",
      "Partner-only views for sensitive matters",
    ],
    plan: "run-smarter",
    faqs: [
      { q: "Is client confidentiality protected?", a: "Yes. Matters can be restricted to named counsel, every access is logged, and data is encrypted at rest." },
      { q: "Can we upload our existing files?", a: "Yes. We help you scan and tag your active matters as part of setup." },
      { q: "Do we get reminders for court dates?", a: "Yes, by email and WhatsApp, to everyone on the matter, the evening before and the morning of." },
    ],
    keywords: ["law firm software Nigeria", "case management software Nigeria"],
  },
  {
    slug: "custom",
    name: "Custom software & platforms",
    short: "Custom software",
    sector: "Cooperatives, associations, logistics & more",
    outcome: "Members, loans, stock or a whole platform: software shaped exactly around how you work.",
    headline: "If it lives in a notebook today, we can build it into a system.",
    sub: "Cooperatives, associations, inventory, logistics, real estate. We build the system, portal or app around how you already work, then make it faster.",
    primaryScreen: "members-ledger",
    screens: [
      { key: "members-ledger", caption: "Members, contributions and loan balances, always up to date.", device: "laptop" },
      { key: "records-dashboard", caption: "Live totals for the executive, without waiting for month-end.", device: "laptop" },
      { key: "ai-chat", caption: "Members check their balance on WhatsApp.", device: "phone" },
    ],
    without: [
      { time: "8am", text: "A member disputes their balance. The treasurer opens three different notebooks." },
      { time: "12pm", text: "Loan repayments are tracked in a spreadsheet only one person understands." },
      { time: "6pm", text: "The AGM is next week. The financial report isn't started." },
      { time: "11pm", text: "Stock counts don't match sales again, and nobody knows why." },
    ],
    with: [
      { time: "8am", text: "The member checks their own statement on their phone. There's nothing to dispute." },
      { time: "12pm", text: "Repayments, interest and guarantors are tracked automatically." },
      { time: "6pm", text: "AGM figures are one click away, already balanced." },
      { time: "11pm", text: "Every sale updates stock in real time. The numbers agree." },
    ],
    outcomes: [
      "Balances members can check themselves",
      "Loans and repayments tracked automatically",
      "Reports ready for meetings and audits",
      "Stock that matches sales",
      "Built around your process, not a template",
      "Grows with you: add modules any time",
    ],
    plan: "run-smarter",
    faqs: [
      { q: "How do you price custom systems?", a: "Most start on Run Smarter. Bigger systems get a fixed quote after a free discovery session." },
      { q: "How long does it take?", a: "Typically 4–8 weeks, with a working demo every week so you see progress." },
      { q: "Can it grow later?", a: "Yes. We build in modules, so you can add payroll, inventory or member apps when you need them." },
    ],
    keywords: ["cooperative management software Nigeria", "custom software Abuja"],
  },
  {
    slug: "mobile-apps",
    name: "Mobile app development",
    short: "Mobile apps",
    sector: "Businesses, platforms & institutions",
    outcome: "Your own app on your customers' and staff's phones, Android and iPhone, wired to your systems.",
    headline: "Your customers live on their phones. Your business should too.",
    sub: "Android and iPhone apps for your customers, members or field staff: ordering, bookings, payments, tracking and self-service, connected to the same systems and AI agents that run your back office.",
    primaryScreen: "mobile-app",
    screens: [
      { key: "mobile-app", caption: "Your brand on their home screen: track, pay and reorder in a few taps.", device: "phone" },
      { key: "records-dashboard", caption: "Every order, payment and sign-up from the app lands in your dashboard, live.", device: "laptop" },
      { key: "ai-chat", caption: "Updates and receipts reach customers by themselves, in the app and on WhatsApp.", device: "phone" },
    ],
    without: [
      { time: "8am", text: "Customers call to ask where their order is. Your staff call the rider, then call them back." },
      { time: "12pm", text: "Field staff send updates as WhatsApp voice notes. Someone types them into a spreadsheet later." },
      { time: "6pm", text: "Your best customers reorder by scrolling back through old chats to find your account number." },
      { time: "11pm", text: "A competitor's app sends a discount at the right moment. Your customer taps it." },
    ],
    with: [
      { time: "8am", text: "Customers open your app and see exactly where their order is. Nobody needs to call." },
      { time: "12pm", text: "Field staff log visits, photos and payments in the app, even offline. The office sees them instantly." },
      { time: "6pm", text: "Reordering is two taps and a saved card. Payment is confirmed before they put the phone down." },
      { time: "11pm", text: "Your app sends the right offer to the right customer, from your own data." },
    ],
    outcomes: [
      "Your brand on the home screen, on Android and iPhone",
      "Orders, bookings and payments in a few taps",
      "Push notifications you control",
      "Field staff apps that work offline and sync later",
      "Connected to your systems, payments and AI agents",
      "Published to the Play Store and App Store for you",
    ],
    plan: "run-smarter",
    faqs: [
      { q: "Do we get both an Android and an iPhone app?", a: "Yes. We build one codebase that ships to both, so you get two apps without paying for two builds." },
      { q: "Do you handle the Play Store and App Store?", a: "Yes. We prepare the listings, screenshots and privacy details and publish the app under your own developer accounts, so you own it." },
      { q: "Will it work on cheaper phones and slow networks?", a: "Yes. We test on everyday Android phones, keep the app small and let key screens work offline, syncing when the connection returns." },
      { q: "How much does a mobile app cost?", a: "Apps get a fixed quote in Naira after a free discovery session. Most start from the Run Smarter plan and grow from there." },
    ],
    keywords: ["mobile app development Nigeria", "mobile app developer Abuja", "Android and iOS app development Nigeria"],
  },
  {
    slug: "websites",
    name: "Premium website development",
    short: "Websites",
    sector: "The front door to your systems",
    outcome: "A fast, premium front door, wired to the systems and AI behind it.",
    headline: "Your website is your first impression. Make it the best one in your industry.",
    sub: "Built with the same engineering as our systems: it loads fast on any phone, ranks when people search, and sends every visitor straight into WhatsApp, payments or your back office.",
    primaryScreen: "website",
    screens: [
      { key: "website", caption: "Designed for your business, not pulled from a template.", device: "browser" },
      { key: "ai-chat", caption: "Every enquiry lands in WhatsApp, already introduced.", device: "phone" },
    ],
    without: [
      { time: "8am", text: "A customer searches your name. Your page takes 14 seconds to load, then shows a 2019 price list." },
      { time: "12pm", text: "They message a competitor whose site looks newer. It doesn't matter that you're better." },
      { time: "6pm", text: "Your nephew who built the site isn't picking up. The contact form still emails an old address." },
      { time: "11pm", text: "Someone wants to pay for a big order. They can't find your account details anywhere." },
    ],
    with: [
      { time: "8am", text: "Your site opens in under two seconds on a basic Android phone, on 3G." },
      { time: "12pm", text: "The visitor sees real work, clear prices and taps 'Chat on WhatsApp'. You get the lead." },
      { time: "6pm", text: "You update a price from your phone. It's live before you've put it down." },
      { time: "11pm", text: "The late visitor finds everything they need and sends a message you answer at breakfast." },
    ],
    outcomes: [
      "People trust you before you've said a word",
      "Loads fast on everyday phones and slow networks",
      "Every visitor is one tap from WhatsApp",
      "Shows up when people search for what you do",
      "You can change text and prices yourself",
      "You own the domain, the site and the content",
    ],
    plan: "get-online",
    faqs: [
      { q: "How long does a website take?", a: "Most business websites are live in two to three weeks, once we have your content and photos." },
      { q: "Can I update it myself?", a: "Yes. We give you a simple editor for text, prices and photos, and show your team how to use it." },
      { q: "Do I own the website?", a: "Yes. The domain, the design and the content are yours. If you ever leave, you take everything with you." },
    ],
    keywords: ["premium website development Abuja", "website design Nigeria"],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
