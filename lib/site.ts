export const SITE = {
  name: "Mega Glass LLC",
  tagline: "Commercial glazing",
  phone: "(703) 445-4005",
  phoneHref: "tel:+17034454005",
  address: "8466-A Tyco Rd, Vienna, VA 22182",
  city: "Vienna, VA",
  linkedin: "https://www.linkedin.com/company/mega-glass-llc/",
  logo: "/images/brand/logo-color.png",
  logoHero: "/images/brand/logo-hero.png",
  logoWhite: "/images/brand/logo-white.png",
};

export type NavGroup = { label: string; href: string; items: { label: string; href: string }[] };

export const NAV: NavGroup[] = [
  {
    label: "About Us",
    href: "/about",
    items: [
      { label: "Company Overview", href: "/about" },
      { label: "Our Story", href: "/about#story" },
      { label: "Leadership & Team", href: "/about#team" },
      { label: "Our Values", href: "/about#values" },
      { label: "Safety & Quality", href: "/about#safety" },
      { label: "Company Profile", href: "/company-profile" },
    ],
  },
  {
    label: "Capabilities",
    href: "/#capabilities",
    items: [
      { label: "Design & Engineering", href: "/about#engineering" },
      { label: "Supply", href: "/#capabilities" },
      { label: "Installation", href: "/#capabilities" },
      { label: "Glazing Systems", href: "/#systems" },
      { label: "Technical Expertise", href: "/about#engineering" },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    items: [
      { label: "Featured Projects", href: "/#projects" },
      { label: "All Projects", href: "/projects" },
      { label: "Markets", href: "/#markets" },
      { label: "Interactive Project Map", href: "/#footprint" },
    ],
  },
  {
    label: "Our Customers",
    href: "/customers",
    items: [
      { label: "General Contractors", href: "/customers#contractors" },
      { label: "Brands & Organizations", href: "/customers#brands" },
      { label: "Project Relationships", href: "/customers" },
    ],
  },
];

export const STATS = [
  { value: "2022", label: "U.S. operations established" },
  { value: "150+", label: "Completed projects" },
  { value: "13", label: "States plus Washington, DC with project experience" },
];

export const CAPABILITIES = [
  {
    title: "Design",
    text: "Shop drawings and submittals in-house. Structural calculations and PE stamps through licensed engineering partners (delegated design).",
  },
  { title: "Supply", text: "Glass, aluminum systems and hardware." },
  { title: "Install", text: "Qualified in-house and subcontractor installers." },
];

export const SERVICES = [
  "Storefronts & entrances",
  "Interior glass & partitions",
  "Commercial doors & hardware",
  "Mirrors",
  "Fire-rated & security glazing",
  "Engineering & submittals",
];

export const SYSTEMS = ["YKK AP", "Kawneer", "CRL", "Dorma", "SAFTI FIRST"];

// needsConfirm: shown with a "to confirm" marker on the preview build.
export const TEAM = [
  {
    name: "Ilia Lukoianov",
    role: "Co-Founder & President",
    text: "Leads company operations and development.",
  },
  {
    name: "Alexey Siubaev",
    role: "Co-Founder & Technical Director",
    text: "20+ years in commercial glazing. Leads estimating and engineering. Familiar with European systems such as Schüco.",
  },
  { name: "Maxim", role: "Project Management", needsConfirm: true },
  { name: "Roman", role: "Engineering", needsConfirm: true },
  { name: "Nazar", role: "Field Operations", needsConfirm: true },
];

export const VALUES = [
  { title: "Technical expertise", text: "Understand the system and the scope." },
  { title: "Accountability", text: "Clear communication and ownership." },
  { title: "Long-term partnerships", text: "Build relationships through consistent delivery." },
  { title: "Safety & quality", text: "Care for people and project details." },
];

export const PROCESS = [
  { title: "Scope review", text: "Understand requirements and interfaces." },
  { title: "Engineering", text: "Shop drawings and submittals." },
  { title: "Procurement & installation", text: "Coordinate materials and field work." },
  { title: "Closeout", text: "Review completion and required documentation." },
];

export const KEY_CONTRACTORS: { name: string; logo?: string; ratio?: number }[] = [
  { name: "Doyle", logo: "/images/clients/doyle.svg", ratio: 142 / 48 },
  { name: "Morgan-Keller", logo: "/images/clients/morgan-keller.png", ratio: 449 / 57 },
  { name: "Remington Construction" },
  { name: "Hubert Construction", logo: "/images/clients/hubert.png", ratio: 178 / 63 },
  { name: "Digney York", logo: "/images/clients/digney-york.png", ratio: 107 / 61 },
  { name: "LF Jennings", logo: "/images/clients/lf-jennings.png", ratio: 245 / 64 },
];

export const CONTRACTORS = [
  "Independence", "TWC", "Step 1", "Herman Stewart", "Renovo", "Chesapeake",
  "Southpaw Construction", "Berks Construction Group", "Aspen Group", "Barb Construction",
  "MCON Building Services", "Paddox", "TEEL", "Connor Construction", "Miller Brothers",
  "Thirdwall Construction", "Strayer Contracting", "LEVELS", "Corenic", "The Weitz Company",
  "Maizel Construction", "Jackovic Construction", "CDO Group", "GCS-SIGAL", "Coakley & Williams",
  "Vericon", "Dugan Building Company", "Weekes", "JRM Construction Management", "KasCon",
  "Mazzuca", "KBR", "JKT Construction", "Planit Construction", "Eastern Contractors",
  "Uniwest", "Silver Line Development", "GLR",
];

export const BRANDS = [
  "Tesla", "Academy Sports + Outdoors", "Hyatt", "Chase", "Aldi", "Shake Shack",
  "Loews Hotels", "Club Studio", "Kia", "Cadillac",
];
