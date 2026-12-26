// All marketing copy lives here so positioning (corporate -> consumer, etc.) can change in one place.
// NOTE: customer names, stats and prices are PLACEHOLDERS until real data exists.

export const brand = { name: "Versus", tagline: "Corporate gifting, done properly." };

export const nav = [
  { label: "Why Versus", href: "#versus" },
  { label: "Process", href: "#process" },
  { label: "Products", href: "#products" },
  { label: "Platform", href: "#platform" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  eyebrow: "Custom swag & gifting platform",
  headline: "Swag your team\nactually keeps.",
  sub: "Design, pack and ship branded gifts for your team, clients and events. One platform, from first mockup to doorstep.",
};

// Floating hero items. Images are /public/swag/<kind>.png.
// x/y = position in % of the hero, size = width in vw, depth = how far it follows the pointer.
export type SwagItem = {
  name: string; kind: "bottle" | "tote" | "hoodie" | "notebook" | "box" | "cap";
  x: number; y: number; size: number; rotate: number; depth: number;
};

export const swag: SwagItem[] = [
  { name: "Hoodie", kind: "hoodie", x: 5, y: 14, size: 17, rotate: -8, depth: 30 },
  { name: "Bottle", kind: "bottle", x: 18, y: 44, size: 12, rotate: 12, depth: 18 },
  { name: "Notebook", kind: "notebook", x: 6, y: 67, size: 12, rotate: -9, depth: 24 },
  { name: "Cap", kind: "cap", x: 76, y: 13, size: 14, rotate: 10, depth: 24 },
  { name: "Tote", kind: "tote", x: 83, y: 40, size: 14, rotate: -8, depth: 32 },
  { name: "Gift box", kind: "box", x: 73, y: 68, size: 13, rotate: 6, depth: 18 },
];

export const logos = ["Northwind", "Globex", "Initech", "Umbrella", "Hooli", "Stark & Co", "Wayne Ent.", "Acme", "Soylent", "Vandelay", "Pied Piper", "Aperture"];

export const versus = {
  ordinary: {
    label: "Ordinary swag",
    title: "A logo on a mug. Shipped in six weeks. Forgotten in six days.",
    points: ["Weeks of back-and-forth for a mockup", "Minimums that force you to over-order", "Your team packing boxes in a meeting room", "Customs forms and lost parcels"],
  },
  ours: {
    label: "Versus",
    title: "Gifts people actually keep.",
    points: ["Mockups in 48 hours, unlimited edits", "Order 1 pack or 10,000", "We store, pack and ship for you", "Global delivery, customs handled"],
  },
};

export const steps = [
  { n: "01", title: "Get started", body: "Browse the catalog or book a demo. We turn your idea into a brief and a budget, fast." },
  { n: "02", title: "Approve your look", body: "Personalised mockups with unlimited edits until every logo, colour and detail is right." },
  { n: "03", title: "Pack it your way", body: "Bulk items or curated packs. Ship now, automate deliveries, or store it for later." },
  { n: "04", title: "Manage it all", body: "One dashboard: redeem pages, branded shops, HRIS and CRM connections." },
  { n: "05", title: "Ship anywhere", body: "Domestic and international delivery with customs handled and tracking on every box." },
];

export const products = [
  { name: "The Winston Bottle", tag: "Drinkware", kind: "bottle", color: "#ff6a1f" },
  { name: "Natural Canvas Tote", tag: "Bags", kind: "tote", color: "#d9b77e" },
  { name: "Heavyweight Hoodie", tag: "Apparel", kind: "hoodie", color: "#2250ff" },
  { name: "Eco Pocket Journal", tag: "Office", kind: "notebook", color: "#8b55c8" },
  { name: "Custom Mailer Box", tag: "Packaging", kind: "box", color: "#ffc53d" },
  { name: "Classic Dad Hat", tag: "Apparel", kind: "cap", color: "#3f9148" },
] as const;

export const services = [
  { title: "Custom swag design", body: "Not a designer? Our team designs it for you, free. Brand-true mockups in 48 hours.", tag: "Design" },
  { title: "Assembly & packaging", body: "Kitting, inserts, tissue and a mailer that looks like a gift.", tag: "Pack" },
  { title: "Warehouse & inventory", body: "Store leftovers safely and ship on demand.", tag: "Store" },
  { title: "Global shipping", body: "Door-to-door in 100+ countries, customs sorted.", tag: "Ship" },
  { title: "Redeem pages", body: "Recipients choose their gift and size. No addresses needed up front.", tag: "Redeem" },
  { title: "Branded shops", body: "A private store for employees or clients, in your colours.", tag: "Shops" },
];

export const stats = { shipped: 21532873, label: "Items shipped worldwide" };

// Globe on the shipping section: cities shown and the routes drawn between them.
export const cities: { id: string; label: string; location: [number, number] }[] = [
  { id: "blr", label: "Bengaluru", location: [12.97, 77.59] },
  { id: "lon", label: "London", location: [51.51, -0.13] },
  { id: "nyc", label: "New York", location: [40.71, -74.01] },
  { id: "sin", label: "Singapore", location: [1.35, 103.82] },
  { id: "dxb", label: "Dubai", location: [25.2, 55.27] },
  { id: "syd", label: "Sydney", location: [-33.87, 151.21] },
  { id: "sao", label: "São Paulo", location: [-23.55, -46.63] },
  { id: "sfo", label: "San Francisco", location: [37.77, -122.42] },
];

export const routes: { id: string; from: [number, number]; to: [number, number] }[] = [
  { id: "blr-lon", from: [12.97, 77.59], to: [51.51, -0.13] },
  { id: "blr-sin", from: [12.97, 77.59], to: [1.35, 103.82] },
  { id: "sin-syd", from: [1.35, 103.82], to: [-33.87, 151.21] },
  { id: "lon-nyc", from: [51.51, -0.13], to: [40.71, -74.01] },
  { id: "nyc-sao", from: [40.71, -74.01], to: [-23.55, -46.63] },
  { id: "sfo-blr", from: [37.77, -122.42], to: [12.97, 77.59] },
  { id: "dxb-lon", from: [25.2, 55.27], to: [51.51, -0.13] },
];

// SAMPLE stories: replace with real clients, quotes and numbers (with their permission) before launch.
// Photos go in /public/stories/ and are wired up by setting `photo`, e.g. "/stories/events.jpg".
export type Story = {
  category: string; title: string; quote: string; name: string; role: string;
  metric: string; metricLabel: string; art: "bottle" | "tote" | "hoodie" | "notebook" | "box" | "cap"; photo?: string;
};

export const stories: Story[] = [
  { category: "Employee onboarding", title: "Welcome kits that arrive before day one", quote: "New joiners open their kit at home and already feel part of the team.", name: "Client name", role: "Job title, Company", metric: "48h", metricLabel: "kit turnaround", art: "box", photo: "/stories/onboarding.jpg" },
  { category: "Events", title: "Event swag people actually carry home", quote: "Our booth gifts were still being used months after the event.", name: "Client name", role: "Job title, Company", metric: "3x", metricLabel: "more follow-ups", art: "tote", photo: "/stories/events.jpg" },
  { category: "Client gifting", title: "Gifts that start the next conversation", quote: "We sent one link, clients picked their gift, and the replies came in.", name: "Client name", role: "Job title, Company", metric: "92%", metricLabel: "redemption rate", art: "bottle", photo: "/stories/gifting.jpg" },
];

export const faqs = [
  { q: "Is there a fee to store custom swag in your warehouse?", a: "Yes. Storage is billed every six months on what is left in inventory at the start of the period. Packs are a flat rate per pack; bulk items are priced by size: small, medium or large." },
  { q: "How long does it take to order swag?", a: "Custom swag typically takes 3 to 4 weeks to produce. Rush options are available for many products, ask your swag expert." },
  { q: "Do you ship internationally?", a: "Yes. We ship worldwide and handle customs paperwork so recipients are not hit with surprises." },
  { q: "Can I see a mockup before I pay?", a: "Always. We send personalised mockups with unlimited edits until you approve." },
  { q: "Is there a minimum order?", a: "No minimum on packs. Bulk items have per-product minimums that your expert will confirm up front." },
];
