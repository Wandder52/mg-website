// Project references for the website.
// "photos: []" means the project shows a "Photo pending" tile until approved photos are added.
// Add photos to /public/images/work and list them here.

export type Market =
  | "Retail"
  | "Auto Dealerships"
  | "Hospitality"
  | "Offices & Commercial"
  | "Fitness"
  | "Restaurants"
  | "Banks"
  | "Residential Clubhouses"
  | "Childcare & Education"
  | "Public & Community";

export const MARKETS: Market[] = [
  "Retail",
  "Auto Dealerships",
  "Hospitality",
  "Offices & Commercial",
  "Fitness",
  "Restaurants",
  "Banks",
  "Residential Clubhouses",
  "Childcare & Education",
  "Public & Community",
];

export type ProjectStatus = "Completed" | "In progress" | "Mixed status";

export interface Project {
  slug: string;
  name: string;
  market: Market;
  status: ProjectStatus;
  location: string;
  states: string[];
  gc?: string;
  locations?: string;
  year?: string;
  featured?: boolean;
  scope?: string;
  /** Technical highlights: systems, special glass, coordination details */
  highlights?: string;
  completion?: string;
  systems?: string;
  glazingArea?: string;
  /** Scope drafted from contract documents, needs confirmation */
  scopeToConfirm?: boolean;
  photos: { src: string; alt: string }[];
}

export const PROJECTS: Project[] = [
  {
    slug: "dfw-hyatt",
    name: "DFW Hyatt",
    market: "Hospitality",
    status: "Completed",
    location: "Dallas, TX",
    states: ["TX"],
    gc: "Remington",
    featured: true,
    photos: [],
  },
  {
    slug: "academy-sports",
    name: "Academy Sports + Outdoors",
    market: "Retail",
    status: "Mixed status",
    location: "Multi-site program",
    states: ["PA", "OH", "VA", "TN", "MO"],
    gc: "Doyle",
    locations: "8 locations",
    featured: true,
    photos: [],
  },
  {
    slug: "tesla",
    name: "Tesla",
    market: "Auto Dealerships",
    status: "Completed",
    location: "Haymarket, VA",
    states: ["VA"],
    gc: "Doyle",
    featured: true,
    scope: "Storefront, glass and glazing, and sliding doors for the Tesla Center.",
    scopeToConfirm: true,
    photos: [],
  },
  {
    slug: "loews-nashville",
    name: "Loews Nashville",
    market: "Hospitality",
    status: "In progress",
    location: "Nashville, TN",
    states: ["TN"],
    gc: "Digney York",
    photos: [],
  },
  {
    slug: "club-studio",
    name: "Club Studio",
    market: "Fitness",
    status: "In progress",
    location: "Garden City Park & Smithtown, NY",
    states: ["NY"],
    gc: "Doyle",
    locations: "2 locations",
    photos: [],
  },
  {
    slug: "pinnacle-towers",
    name: "Pinnacle Towers",
    market: "Offices & Commercial",
    status: "Completed",
    location: "McLean, VA",
    states: ["VA"],
    gc: "TWC",
      scope:
      "Supply and installation of aluminum curtain wall elevations for the tower facade.",
    completion: "2023",
    systems: "Aluminum curtain wall",
    photos: [{ src: "/images/work/pinnacle-towers-1.jpg", alt: "Pinnacle Towers, McLean, VA" }],
  },
  {
    slug: "gdit-innovation-center",
    name: "GDIT Innovation Center",
    market: "Offices & Commercial",
    status: "Completed",
    location: "Springfield, VA",
    states: ["VA"],
    gc: "TWC",
    scope:
      "Frameless CRL doors and interior glass walls, plus glass panels, mirrors and metal panels.",
    systems: "CRL frameless doors, interior glass walls",
    photos: [
      { src: "/images/work/gdit-innovation-1.jpg", alt: "GDIT Innovation Center interior glass" },
      { src: "/images/work/gdit-innovation-2.jpg", alt: "GDIT Innovation Center frameless doors" },
    ],
  },
  {
    slug: "keller-williams-tysons",
    name: "Keller Williams Tysons",
    market: "Offices & Commercial",
    status: "Completed",
    location: "Tysons, VA",
    states: ["VA"],
    gc: "Step 1",
    scope:
      "Dorma sliding doors and office fronts, plus white glass panels for the interior design.",
    systems: "Dorma sliding doors",
    photos: [
      { src: "/images/work/kw-tysons-1.jpg", alt: "Keller Williams Tysons office fronts" },
      { src: "/images/work/kw-tysons-2.jpg", alt: "Keller Williams Tysons sliding doors" },
      { src: "/images/work/kw-tysons-3.jpg", alt: "Keller Williams Tysons glass panels" },
    ],
  },
  {
    slug: "one-life-fitness",
    name: "One Life Fitness",
    market: "Fitness",
    status: "Completed",
    location: "Washington, DC",
    states: ["DC"],
    gc: "Herman Stewart",
    scope:
      "YKK AP aluminum storefronts and glass doors, plus large mirrors throughout the gym.",
    systems: "YKK AP storefronts",
    photos: [{ src: "/images/work/one-life-fitness-1.jpg", alt: "One Life Fitness, Washington, DC" }],
  },
  {
    slug: "shake-shack",
    name: "Shake Shack",
    market: "Restaurants",
    status: "Mixed status",
    location: "Multi-site program",
    states: ["VA", "MD", "DC"],
    gc: "Independence",
    locations: "5 locations",
    scope:
      "Kawneer Trifab storefronts in black anodized finish, exterior doors, vision glass and LED backlit mirrors.",
    systems: "Kawneer Trifab 451T VersaGlaze, black anodized",
    photos: [{ src: "/images/work/shake-shack-1.jpg", alt: "Shake Shack storefront" }],
  },
  {
    slug: "guapos",
    name: "Guapos",
    market: "Restaurants",
    status: "Completed",
    location: "Falls Church, VA",
    states: ["VA"],
    gc: "Maizel",
    scope:
      "YKK AP storefront windows and doors, and a custom backlit Honey Onyx bar wall.",
    systems: "YKK AP storefront; backlit Honey Onyx bar wall",
    photos: [
      { src: "/images/work/guapos-1.jpg", alt: "Guapos restaurant storefront" },
      { src: "/images/work/guapos-2.jpg", alt: "Guapos backlit onyx bar wall" },
      { src: "/images/work/guapos-3.jpg", alt: "Guapos interior" },
    ],
  },
  {
    slug: "jpmorgan-chase",
    name: "JPMorgan Chase",
    market: "Banks",
    status: "Mixed status",
    location: "Multi-site program",
    states: ["VA", "MD"],
    gc: "Morgan-Keller and others",
    locations: "4 locations",
    photos: [],
  },
  {
    slug: "northwest-federal-credit-union",
    name: "Northwest Federal Credit Union",
    market: "Banks",
    status: "Completed",
    location: "McLean & Great Falls, VA",
    states: ["VA"],
    gc: "Morgan-Keller",
    locations: "2 locations",
    photos: [],
  },
  {
    slug: "aldi",
    name: "Aldi",
    market: "Retail",
    status: "Completed",
    location: "Charlotte Hall & Prince Frederick, MD",
    states: ["MD"],
    gc: "TEEL",
    locations: "2 locations",
    photos: [],
  },
  {
    slug: "michaels",
    name: "Michaels",
    market: "Retail",
    status: "Completed",
    location: "Beckley, WV",
    states: ["WV"],
    gc: "Doyle",
    scope: "Glazing and aluminum storefront, including exterior windows.",
    scopeToConfirm: true,
    photos: [],
  },
  {
    slug: "fitzgerald-kia",
    name: "Fitzgerald Kia",
    market: "Auto Dealerships",
    status: "In progress",
    location: "Annapolis, MD",
    states: ["MD"],
    gc: "Chesapeake",
    photos: [],
  },
  {
    slug: "cadillac-chantilly",
    name: "Cadillac Chantilly",
    market: "Auto Dealerships",
    status: "In progress",
    location: "Chantilly, VA",
    states: ["VA"],
    gc: "Chesapeake",
    photos: [],
  },
  {
    slug: "tysons-glen-clubhouse",
    name: "Tysons Glen Clubhouse",
    market: "Residential Clubhouses",
    status: "In progress",
    location: "Falls Church, VA",
    states: ["VA"],
    gc: "LF Jennings",
    photos: [],
  },
  {
    slug: "parkside-village-clubhouse",
    name: "Parkside Village Clubhouse",
    market: "Residential Clubhouses",
    status: "In progress",
    location: "Aldie, VA",
    states: ["VA"],
    gc: "Hubert",
    photos: [],
  },
  {
    slug: "del-webb-heathcote-clubhouse",
    name: "Del Webb Heathcote Clubhouse",
    market: "Residential Clubhouses",
    status: "Completed",
    location: "Haymarket, VA",
    states: ["VA"],
    gc: "Hubert",
    photos: [],
  },
  {
    slug: "goose-creek-apartments",
    name: "Goose Creek Apartments",
    market: "Residential Clubhouses",
    status: "In progress",
    location: "Ashburn, VA",
    states: ["VA"],
    gc: "Morgan-Keller",
    photos: [],
  },
  {
    slug: "lightbridge-academy",
    name: "Lightbridge Academy",
    market: "Childcare & Education",
    status: "In progress",
    location: "Laurel, MD",
    states: ["MD"],
    gc: "Hubert",
    photos: [],
  },
  {
    slug: "faz-daycare",
    name: "FAZ DayCare",
    market: "Childcare & Education",
    status: "Completed",
    location: "",
    states: [],
    gc: "Remington",
    photos: [],
  },
  {
    slug: "university-of-florida",
    name: "University of Florida",
    market: "Childcare & Education",
    status: "Completed",
    location: "Gainesville, FL",
    states: ["FL"],
    gc: "Weitz",
    scope:
      "Interior glass systems and protective glass guardrails for a new undergraduate residential complex.",
    photos: [],
  },
  {
    slug: "3400-connecticut",
    name: "3400 Connecticut",
    market: "Offices & Commercial",
    status: "Completed",
    location: "Washington, DC",
    states: ["DC"],
    gc: "Remington",
    photos: [],
  },
  {
    slug: "the-blairs",
    name: "The Blairs",
    market: "Offices & Commercial",
    status: "In progress",
    location: "Silver Spring, MD",
    states: ["MD"],
    gc: "LF Jennings",
    photos: [],
  },
  {
    slug: "kaplon-building-facade",
    name: "Kaplon Building Facade",
    market: "Offices & Commercial",
    status: "In progress",
    location: "Brunswick, MD",
    states: ["MD"],
    gc: "Morgan-Keller",
    photos: [],
  },
  {
    slug: "willows-road-business-park",
    name: "Willows Road Business Park",
    market: "Offices & Commercial",
    status: "In progress",
    location: "Lexington Park, MD",
    states: ["MD"],
    gc: "Doyle",
    photos: [],
  },
  {
    slug: "st-josephs-house",
    name: "St. Joseph's House",
    market: "Offices & Commercial",
    status: "Completed",
    location: "Emmitsburg, MD",
    states: ["MD"],
    gc: "Morgan-Keller",
      scope: "SAFTI FIRST fire-rated doors for the C-wing renovation.",
    completion: "2023",
    systems: "SAFTI FIRST fire-rated doors",
    photos: [{ src: "/images/work/st-josephs-1.jpg", alt: "St. Joseph's House fire-rated doors" }],
  },
  {
    slug: "silver-diner",
    name: "Silver Diner",
    market: "Restaurants",
    status: "Completed",
    location: "Chantilly, VA",
    states: ["VA"],
    gc: "Uniwest",
      scope:
      "YKK exterior aluminum windows, glass doors and architectural hardware.",
    completion: "2023",
    systems: "YKK exterior aluminum windows and doors",
    photos: [{ src: "/images/work/silver-diner-1.jpg", alt: "Silver Diner, Chantilly, VA" }],
  },
  {
    slug: "pinefield-ems-station",
    name: "Pinefield EMS Station",
    market: "Public & Community",
    status: "In progress",
    location: "Waldorf, MD",
    states: ["MD"],
    gc: "Doyle",
    photos: [],
  },
  {
    slug: "bethlehem-missionary-baptist-church",
    name: "Bethlehem Missionary Baptist Church",
    market: "Public & Community",
    status: "In progress",
    location: "Triangle, VA",
    states: ["VA"],
    gc: "Miller Brothers",
    photos: [],
  },
  {
    slug: "beckwith",
    name: "Beckwith",
    market: "Hospitality",
    status: "In progress",
    location: "Crested Butte, CO",
    states: ["CO"],
    photos: [],
  },
];

// States with project experience (includes references not listed above, e.g. NJ, GA).
export const FOOTPRINT_STATES = [
  "VA", "MD", "DC", "PA", "OH", "TN", "MO", "NY", "NJ", "TX", "GA", "FL", "CO", "WV",
];

export const STATE_NAMES: Record<string, string> = {
  VA: "Virginia", MD: "Maryland", DC: "Washington, DC", PA: "Pennsylvania", OH: "Ohio",
  TN: "Tennessee", MO: "Missouri", NY: "New York", NJ: "New Jersey", TX: "Texas",
  GA: "Georgia", FL: "Florida", CO: "Colorado", WV: "West Virginia",
};

export function projectMeta(p: Project) {
  return [p.location, p.completion, p.gc ? `GC ${p.gc}` : undefined].filter(Boolean).join(" · ");
}
