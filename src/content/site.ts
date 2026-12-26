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

export const stats = { shipped: 21532873, label: "Items shipped worldwide", cities: ["Bengaluru", "London", "New York", "Singapore", "Dubai", "Toronto", "Berlin", "Sydney", "São Paulo", "Mumbai"] };

export const stories = [
  { company: "Molis Coaching", title: "How Molis makes events memorable", metric: "3x", metricLabel: "more event follow-ups", color: "#2250ff" },
  { company: "North", title: "How North builds real connections", metric: "92%", metricLabel: "gift redemption rate", color: "#ff5a1f" },
  { company: "NFP", title: "How NFP welcomes new hires", metric: "48h", metricLabel: "onboarding kit turnaround", color: "#101218" },
];

export const faqs = [
  { q: "Is there a fee to store custom swag in your warehouse?", a: "Yes. Storage is billed every six months on what is left in inventory at the start of the period. Packs are a flat rate per pack; bulk items are priced by size: small, medium or large." },
  { q: "How long does it take to order swag?", a: "Custom swag typically takes 3 to 4 weeks to produce. Rush options are available for many products, ask your swag expert." },
  { q: "Do you ship internationally?", a: "Yes. We ship worldwide and handle customs paperwork so recipients are not hit with surprises." },
  { q: "Can I see a mockup before I pay?", a: "Always. We send personalised mockups with unlimited edits until you approve." },
  { q: "Is there a minimum order?", a: "No minimum on packs. Bulk items have per-product minimums that your expert will confirm up front." },
];
