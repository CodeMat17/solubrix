export const faqs = [
  {
    q: "How long does a project take?",
    a: "A management system, AI agent, workflow automation or mobile app project usually takes four to eight weeks, depending on its size. A website on its own is usually live in two to three weeks. You see a working demo every week, so there are no surprises.",
  },
  {
    q: "Can you connect the software we already use?",
    a: "Usually, yes. Workflow automation is a big part of what we do: we link your payments, bank alerts, WhatsApp, email, spreadsheets and accounting software so data moves between them without anyone retyping it. You keep the tools that work and we fill the gaps.",
  },
  {
    q: "Who hosts it, and what does that cost?",
    a: "We host it on fast, reliable cloud servers and handle updates and backups. You can also host it on your own servers. Hosting and renewal terms: [HOSTING_RENEWAL_TERMS].",
  },
  {
    q: "Who owns the code and the data?",
    a: "You do. Your data is yours from day one, and the code, the domain and the content belong to you once the project is paid for. If you ever move on, you take everything with you.",
  },
  {
    q: "What happens after launch?",
    a: "We train your staff, then stay on call. Each plan includes a support period, and you can extend it any time. Small fixes don't wait in a queue for weeks.",
  },
  {
    q: "How do payments work?",
    a: "Prices are fixed and in Naira, agreed before we start. Payment terms: [PAYMENT_TERMS].",
  },
  {
    q: "Does it work when the internet or light goes off?",
    a: "Management systems can keep working offline on the devices that need it, like front desks, score entry and registry, and sync automatically when the connection returns.",
  },
];

export type Faq = (typeof faqs)[number];
