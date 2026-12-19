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

export type Logo = { name: string; logo: string; ratio: number };

export const KEY_CONTRACTORS: Logo[] = [
  { name: "Remington Construction", logo: "/images/clients/remington.png", ratio: 3.28 },
  { name: "Doyle", logo: "/images/clients/doyle.jpg", ratio: 1.0 },
  { name: "Morgan-Keller", logo: "/images/clients/morgan-keller.png", ratio: 7.89 },
  { name: "Hubert Construction", logo: "/images/clients/hubert.png", ratio: 2.83 },
  { name: "Digney York", logo: "/images/clients/digney-york.png", ratio: 1.75 },
  { name: "LF Jennings", logo: "/images/clients/lf-jennings.png", ratio: 3.85 },
];

export const MORE_CONTRACTOR_LOGOS: Logo[] = [
  { name: "James Barb Construction", logo: "/images/clients/barb.png", ratio: 3.6 },
  { name: "Mazzuca Contracting", logo: "/images/clients/mazzuca.png", ratio: 3.17 },
  { name: "TEEL Construction", logo: "/images/clients/teel.png", ratio: 2.0 },
  { name: "TWC Contracting", logo: "/images/clients/twc.png", ratio: 1.88 },
  { name: "Vericon Construction", logo: "/images/clients/vericon.png", ratio: 1.64 },
  { name: "Weekes Construction", logo: "/images/clients/weekes.png", ratio: 2.71 },
  { name: "The Weitz Company", logo: "/images/clients/weitz.png", ratio: 2.14 },
];

export const BRAND_LOGOS: Logo[] = [
  { name: "Tesla", logo: "/images/brands/tesla.svg", ratio: 9.77 },
  { name: "Marriott", logo: "/images/brands/marriott.png", ratio: 1.33 },
  { name: "Academy Sports + Outdoors", logo: "/images/brands/academy.png", ratio: 1.34 },
  { name: "Hyatt", logo: "/images/brands/hyatt.jpg", ratio: 1.0 },
  { name: "Loews Hotels", logo: "/images/brands/loews.svg", ratio: 3.92 },
  { name: "Shake Shack", logo: "/images/brands/shake-shack.png", ratio: 4.44 },
  { name: "Aldi", logo: "/images/brands/aldi.png", ratio: 0.83 },
  { name: "Wells Fargo", logo: "/images/brands/wells-fargo.jpg", ratio: 0.98 },
  { name: "Chase", logo: "/images/brands/chase.svg", ratio: 5.25 },
  { name: "BMW", logo: "/images/brands/bmw.svg", ratio: 1.0 },
  { name: "Cadillac", logo: "/images/brands/cadillac.svg", ratio: 2.65 },
  { name: "Kia", logo: "/images/brands/kia.svg", ratio: 4.1 },
  { name: "Club Studio", logo: "/images/brands/club-studio.png", ratio: 7.22 },
  { name: "Abercrombie & Fitch", logo: "/images/brands/abercrombie.png", ratio: 1.2 },
  { name: "GAP", logo: "/images/brands/gap.jpg", ratio: 1.0 },
  { name: "Michaels", logo: "/images/brands/michaels.png", ratio: 3.75 },
  { name: "T.J. Maxx", logo: "/images/brands/tj-maxx.png", ratio: 4.17 },
  { name: "Five Below", logo: "/images/brands/five-below.jpg", ratio: 1.0 },
  { name: "Barnes & Noble", logo: "/images/brands/barnes-noble.jpg", ratio: 1.0 },
  { name: "Warby Parker", logo: "/images/brands/warby-parker.jpg", ratio: 1.0 },
  { name: "Sherwin-Williams", logo: "/images/brands/sherwin-williams.jpg", ratio: 1.0 },
  { name: "General Dynamics IT", logo: "/images/brands/gdit.png", ratio: 8.37 },
  { name: "Rheinmetall", logo: "/images/brands/rheinmetall.png", ratio: 3.67 },
  { name: "Silkway West Airlines", logo: "/images/brands/silkway.png", ratio: 2.63 },
  { name: "Northwest Federal Credit Union", logo: "/images/brands/nwfcu.jpg", ratio: 1.0 },
  { name: "Lafayette Federal Credit Union", logo: "/images/brands/lafayette-fcu.png", ratio: 4.56 },
  { name: "Industrial Bank", logo: "/images/brands/industrial-bank.png", ratio: 3.54 },
  { name: "Tanishq", logo: "/images/brands/tanishq.jpg", ratio: 1.13 },
  { name: "AKA", logo: "/images/brands/aka.png", ratio: 0.42 },
  { name: "Hen Quarter", logo: "/images/brands/hen-quarter.png", ratio: 0.91 },
  { name: "Guapos", logo: "/images/brands/guapos.png", ratio: 1.49 },
  { name: "NVERS", logo: "/images/brands/nvers.png", ratio: 5.78 },
];

export const CONTRACTORS = [
  "Independence", "Step 1", "Herman Stewart", "Renovo", "Chesapeake",
  "Southpaw Construction", "Berks Construction Group", "Aspen Group", "MCON Building Services", "Paddox", "Connor Construction", "Miller Brothers",
  "Thirdwall Construction", "Strayer Contracting", "LEVELS", "Corenic", "Maizel Construction", "Jackovic Construction", "CDO Group", "GCS-SIGAL", "Coakley & Williams",
  "Dugan Building Company", "JRM Construction Management", "KasCon",
  "KBR", "JKT Construction", "Planit Construction", "Eastern Contractors",
  "Uniwest", "Silver Line Development", "GLR",
];

