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

/** Scope text without the **bold** marks and paragraph breaks, for cards and meta tags. */
export function plainText(t: string): string {
  return t.replace(/\*\*/g, "").replace(/\s*\n+\s*/g, " ").trim();
}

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
  /** New B2B format: 2-3 sentence overview */
  overview?: string;
  /** New B2B format: 3-6 short scope bullets */
  scopeList?: string[];
  /** New B2B format: 1-2 GC-facing highlights, "Lead. Detail." */
  highlightList?: string[];
  /** Extra rows for the Project facts block */
  extraFacts?: { label: string; value: string }[];
  completion?: string;
  systems?: string;
  glazingArea?: string;
  /** Scope drafted from contract documents, needs confirmation */
  scopeToConfirm?: boolean;
  /** Highlights drafted from offers, need confirmation */
  highlightsToConfirm?: boolean;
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
    featured: true,
    systems: "Low-iron glass shower enclosures; frameless glass doors",
    overview:
      "Mega Glass furnished and installed the guest room and public area glazing for the DFW Hyatt in Dallas, TX. The core of the package was one shower enclosure design, produced and installed in every guest room.",
    scope: "Mega Glass furnished and installed the guest room and public area glazing for the DFW Hyatt in Dallas, TX. The core of the package was one shower enclosure design, produced and installed in every guest room.",
    scopeList: [
      "Digitally printed 3/8\" low-iron tempered shower enclosures with polished stainless hardware",
      "Frameless 1/2\" tempered glass doors with panic hardware and electric strikes on the 9th floor",
      "Aluminum pair of doors and a fire-rated door",
      "Mirrors",
    ],
    highlightList: [
      "Room-by-room repeatability. One enclosure detail was carried through all guest rooms, so every floor got the same finish and fit.",
      "Access-control ready. Frameless doors were coordinated with panic hardware and electric strikes for the security integrator.",
    ],
    extraFacts: [{ label: "Key figures", value: "303 guest room shower enclosures" }],
    photos: [
      { src: "/images/work/dfw-hyatt-1.jpg", alt: "Grand Hyatt DFW, Dallas, TX" },
      { src: "/images/work/dfw-hyatt-4.jpg", alt: "Frameless glass doors to a conference room" },
      { src: "/images/work/dfw-hyatt-5.jpg", alt: "Glass doors at a meeting room" },
      { src: "/images/work/dfw-hyatt-2.jpg", alt: "Glass partition with door" },
      { src: "/images/work/dfw-hyatt-3.jpg", alt: "Aluminum doors to the pool terrace" },
    ],
  },
  {
    slug: "academy-sports",
    name: "Academy Sports + Outdoors",
    market: "Retail",
    status: "Completed",
    location: "Multi-site program",
    states: ["PA", "OH", "VA", "TN", "MO"],
    gc: "Doyle",
    locations: "8 locations",
    featured: true,
    systems: "Kawneer 451T, black anodized",
    overview:
      "A multi-store storefront program for Academy Sports + Outdoors under Doyle. Each store received the same Kawneer exterior storefront and vestibule package in the brand's black anodized finish.",
    scope: "A multi-store storefront program for Academy Sports + Outdoors under Doyle. Each store received the same Kawneer exterior storefront and vestibule package in the brand's black anodized finish.",
    scopeList: [
      "Kawneer 451T exterior storefronts and vestibules, black anodized",
      "Spandrel glass and aluminum column wraps",
      "Door lites",
      "Restroom mirrors",
    ],
    highlightList: [
      "One standard across every store. Repeat details and finishes let the GC roll the package from site to site without re-engineering each location.",
      "Exterior and interior glass from one trade. Storefronts, column wraps, door lites and mirrors were carried by a single glazing contractor.",
    ],
    extraFacts: [{ label: "Key figures", value: "8 stores" }],
    photos: [
      { src: "/images/work/academy-1.jpg", alt: "Academy Sports + Outdoors storefront" },
      { src: "/images/work/academy-4.jpg", alt: "Academy Sports + Outdoors storefront glazing" },
      { src: "/images/work/academy-3.jpg", alt: "Academy Sports + Outdoors entrance at night" },
      { src: "/images/work/academy-2.jpg", alt: "Academy Sports + Outdoors store front" },
      { src: "/images/work/academy-5.jpg", alt: "Academy Sports + Outdoors storefront" },
    ],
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
    systems: "Kawneer storefront, clear anodized",
    overview:
      "Mega Glass furnished and installed the exterior storefront and door package for the Tesla facility in Haymarket, VA, under Doyle.",
    scope: "Mega Glass furnished and installed the exterior storefront and door package for the Tesla facility in Haymarket, VA, under Doyle.",
    scopeList: [
      "Kawneer storefronts, clear anodized",
      "1\" insulated glass with Solarban 60 Low-E",
      "Double entry door and aluminum single doors with hardware",
      "Window sill flashings",
    ],
    highlightList: [
      "Complete opening package. Frames, glass, doors, hardware and flashings came from one contractor, giving the GC a single point of responsibility for the storefront openings.",
    ],
    extraFacts: [{ label: "Key figures", value: "1 double + 11 single doors" }],
    photos: [
      { src: "/images/work/tesla-1.jpg", alt: "Tesla, Haymarket, VA" },
      { src: "/images/work/tesla-2.jpg", alt: "Tesla, Haymarket, VA: exterior storefront" },
      { src: "/images/work/tesla-3.jpg", alt: "Tesla service area glass walls" },
    ],
  },
  {
    slug: "loews-nashville",
    name: "Loews Nashville",
    market: "Hospitality",
    status: "Completed",
    location: "Nashville, TN",
    states: ["TN"],
    gc: "Digney York",
    systems: "ACM panels; glass stair railings",
    overview:
      "Architectural metal and interior glass for Loews Hotel in Nashville, TN, under Digney York.",
    scope: "Architectural metal and interior glass for Loews Hotel in Nashville, TN, under Digney York.",
    scopeList: [
      "ACM panel cladding for the entrance canopy",
      "Frameless glass stair railings",
      "Mirror wall at the main stair",
    ],
    highlightList: [
      "Metal panels and glass in one scope. Canopy cladding and interior glass were handled by one trade, reducing hand-offs at the hotel entrance.",
    ],
    photos: [
      { src: "/images/work/loews-1.jpg", alt: "Loews Nashville: hotel entrance canopy" },
      { src: "/images/work/loews-2.jpg", alt: "Loews Nashville: porte-cochere and glass lobby" },
      { src: "/images/work/loews-3.jpg", alt: "Loews Nashville: entrance canopy" },
      { src: "/images/work/loews-4.jpg", alt: "Loews Nashville: glass entrance under the canopy" },
      { src: "/images/work/loews-5.jpg", alt: "Loews Nashville: canopy and storefront" },
      { src: "/images/work/loews-6.jpg", alt: "Loews Nashville: hotel entrance doors" },
    ],
  },
  {
    slug: "club-studio",
    name: "Club Studio",
    market: "Fitness",
    status: "Completed",
    location: "Garden City Park & Smithtown, NY",
    states: ["NY"],
    gc: "Doyle Construction",
    locations: "2 clubs",
    overview:
      "Mega Glass furnished and installed the glazing packages for two Club Studio fitness clubs on Long Island under Doyle Construction. Work at both sites covered the exterior entrances, locker rooms, sauna and recovery areas, and training floors.",
    scopeList: [
      "Storefront entrances and vestibule door packages",
      "Kawneer Trifab 451 interior storefront",
      "Frameless all-glass doors, walls and fluted glass screens",
      "Glass sauna fronts with doors in the men's and women's locker rooms",
      "Frameless shower enclosures, mirror walls and privacy glazing",
    ],
    highlightList: [
      "One partner, two clubs. A single team, consistent details and one point of contact for the GC at both locations.",
      "Wellness zones and storefront in one package. Heat- and moisture-exposed glazing came with the entrance work, leaving the GC fewer trades to coordinate.",
    ],
    extraFacts: [
      { label: "Systems", value: "Kawneer Trifab 451 (Smithtown) · frameless tempered, laminated and fluted glass" },
      { label: "Key figures", value: "4 sauna fronts · 12 shower enclosures (Garden City Park)" },
    ],
    scope: "Glazing packages for two Club Studio premium fitness clubs on Long Island, from the storefront entrance to the locker rooms, wellness suites and training floor.",
    photos: [
      { src: "/images/work/clubstudio-smithtown-facade.jpg", alt: "Club Studio Smithtown, NY: storefront entrance" },
      { src: "/images/work/clubstudio-gcp-showers.jpg", alt: "Club Studio Garden City Park: frameless shower enclosures" },
      { src: "/images/work/clubstudio-smithtown-sauna.jpg", alt: "Club Studio Smithtown: glass sauna front and door" },
      { src: "/images/work/clubstudio-gcp-kalologie.jpg", alt: "Club Studio Garden City Park: all-glass Kalologie treatment room" },
      { src: "/images/work/clubstudio-smithtown-interior-storefront.jpg", alt: "Club Studio Smithtown: interior storefront at the entry corridor" },
      { src: "/images/work/clubstudio-gcp-vestibule.jpg", alt: "Club Studio Garden City Park: entry and vestibule doors" },
      { src: "/images/work/clubstudio-smithtown-sauna-etiquette.jpg", alt: "Club Studio Smithtown: sauna glass elevation with printed graphics" },
      { src: "/images/work/clubstudio-gcp-fluted-glass.jpg", alt: "Club Studio Garden City Park: glass wall with decorative glass screen at the lounge" },
    ],
  },
  {
    slug: "pinnacle-towers",
    name: "Pinnacle Towers",
    market: "Offices & Commercial",
    status: "Completed",
    location: "McLean, VA",
    states: ["VA"],
    gc: "TWC",
    completion: "2023",
    systems: "Aluminum curtain wall",
    overview:
      "Aluminum curtain wall elevations for the tower facade at Pinnacle Towers in McLean, VA, completed in 2023 under TWC.",
    scope: "Aluminum curtain wall elevations for the tower facade at Pinnacle Towers in McLean, VA, completed in 2023 under TWC.",
    scopeList: [
      "Aluminum curtain wall elevations for the tower facade",
    ],
    photos: [
      { src: "/images/work/pinnacle-a2.jpg", alt: "Pinnacle Towers, McLean, VA: ground floor storefront" },
      { src: "/images/work/pinnacle-interior.jpg", alt: "Pinnacle Towers tenant amenity space with glass walls" },
      { src: "/images/work/pinnacle-entrance.jpg", alt: "Pinnacle Towers entrance and storefront" },
      { src: "/images/work/pinnacle-a3.jpg", alt: "Pinnacle Towers: glazed corner" },
    ],
  },
  {
    slug: "gdit-innovation-center",
    name: "GDIT Innovation Center",
    market: "Offices & Commercial",
    status: "Completed",
    location: "Springfield, VA",
    states: ["VA"],
    gc: "TWC",
    systems: "Kawneer 1600 curtain wall; CRL Entice and frameless doors",
    overview:
      "Mega Glass delivered the entry and interior glass package for the GDIT Innovation Center in Springfield, VA, under TWC. The scope paired a curtain wall entrance with a showcase interior of frameless glass.",
    scope: "Mega Glass delivered the entry and interior glass package for the GDIT Innovation Center in Springfield, VA, under TWC. The scope paired a curtain wall entrance with a showcase interior of frameless glass.",
    scopeList: [
      "Kawneer 1600 curtain wall entry with a CRL Entice pair of doors, black anodized",
      "1\" insulated glass and a metal panel portal inside the entry",
      "Frameless CRL glass doors and interior glass walls",
      "Glass panels, mirrors and metal panels",
    ],
    highlightList: [
      "Exterior and interior under one contract. Curtain wall, entrance system and interior frameless glass were coordinated by one team, keeping finishes consistent from the front door inward.",
      "High-visibility entrance. A CRL Entice all-glass entry system for a corporate innovation center.",
    ],
    photos: [
      { src: "/images/work/gdit-a1.jpg", alt: "GDIT Innovation Center: glass lobby" },
      { src: "/images/work/gdit-a2.jpg", alt: "GDIT Innovation Center reception" },
      { src: "/images/work/gdit-a3.jpg", alt: "GDIT Innovation Center: glass hall" },
      { src: "/images/work/gdit-a4.jpg", alt: "General Dynamics IT building" },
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
    systems: "DormaKaba MUTO sliding doors; patch-pivot glass doors",
    overview:
      "Interior glass office fit-out for Keller Williams in Tysons, VA, under Step 1.",
    scope: "Interior glass office fit-out for Keller Williams in Tysons, VA, under Step 1.",
    scopeList: [
      "1/2\" clear tempered glass office fronts with patch-pivot doors",
      "DormaKaba MUTO sliding doors",
      "Back-painted white glass feature wall, 13'-10\" x 8'-7\"",
    ],
    highlightList: [
      "One detail across the floor. Every office and conference room front was built to the same detail, so the space reads as a single design.",
    ],
    extraFacts: [{ label: "Key figures", value: "19 offices · 3 conference rooms" }],
    photos: [
      { src: "/images/work/kw-a1.jpg", alt: "Keller Williams Tysons: glass office fronts" },
      { src: "/images/work/kw-a2.jpg", alt: "Keller Williams Tysons: waiting area" },
      { src: "/images/work/kw-a3.jpg", alt: "Upton Place, Tysons, VA" },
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
    systems: "YKK AP storefronts",
    overview:
      "Storefront and interior glazing for One Life Fitness in Washington, DC, under Herman Stewart.",
    scope: "Storefront and interior glazing for One Life Fitness in Washington, DC, under Herman Stewart.",
    scopeList: [
      "YKK AP aluminum storefronts and glass doors",
      "Large-format mirrors throughout the gym",
    ],
    highlightList: [
      "Front of house and fitness floor in one package, from a single glazing contractor.",
    ],
    photos: [
      { src: "/images/work/onelife-studio.jpg", alt: "One Life Fitness: glass storefront and studio mirror wall" },
      { src: "/images/work/onelife-a1.jpg", alt: "One Life Fitness reception" },
    ],
  },
  {
    slug: "shake-shack",
    name: "Shake Shack",
    market: "Restaurants",
    status: "Completed",
    location: "Multi-site program",
    states: ["VA", "MD", "DC"],
    gc: "Independence",
    locations: "5 locations",
    systems: "Kawneer Trifab 451T VersaGlaze, black anodized",
    overview:
      "A repeat storefront program for Shake Shack under Independence. Each restaurant received the same thermally broken Kawneer storefront in black anodized finish.",
    scope: "A repeat storefront program for Shake Shack under Independence. Each restaurant received the same thermally broken Kawneer storefront in black anodized finish.",
    scopeList: [
      "Kawneer Trifab 451T VersaGlaze storefronts with Insulpour exterior doors",
      "Vision glass with one-way film at the manager's office",
      "Bobrick LED backlit restroom mirrors",
    ],
    highlightList: [
      "Brand standard at every site. The same system, finish and details were repeated from restaurant to restaurant.",
      "Interior specialties included. Backlit mirrors and one-way film came with the storefront package, so the GC did not need a separate trade.",
    ],
    extraFacts: [{ label: "Key figures", value: "5 restaurants" }],
    photos: [
      { src: "/images/work/shake-a1.jpg", alt: "Shake Shack, Gainesville, VA: storefront" },
      { src: "/images/work/shake-a2.jpg", alt: "Shake Shack, Bethesda, MD: entrance" },
    ],
  },
  {
    slug: "hen-quarter",
    name: "Hen Quarter",
    market: "Restaurants",
    status: "Completed",
    location: "River Point, Washington, DC",
    states: ["DC"],
    gc: "Herman-Stewart",
    systems: "Kawneer 1600 curtain wall, dark bronze anodized; Kawneer OptiQ AA 5450 windows",
    overview:
      "Mega Glass furnished and installed the exterior and interior glazing for Hen Quarter, a full-service restaurant at the River Point development in Washington, DC, under Herman-Stewart.",
    scope: "Mega Glass furnished and installed the exterior and interior glazing for Hen Quarter, a full-service restaurant at the River Point development in Washington, DC, under Herman-Stewart.",
    scopeList: [
      "Kawneer 1600 curtain wall vestibules in dark bronze anodized finish with integrated double and single doors",
      "Kawneer OptiQ AA 5450 windows with integrated vents",
      "1/2\" clear tempered glass doors with sidelites at the private dining room",
      "Low-iron glass at the back-bar divider wall",
      "Automatic door operators at the main entries",
    ],
    highlightList: [
      "Envelope and interior in one package. Curtain wall vestibules, operable windows and interior frameless glass came from a single glazing contractor.",
      "Built for guest traffic. Two entrance vestibules with automatic operators serve a busy corner restaurant.",
    ],
    extraFacts: [{ label: "Key figures", value: "2 entrance vestibules" }],
    photos: [
      { src: "/images/work/henquarter-exterior.jpg", alt: "Hen Quarter at River Point, Washington, DC: curtain wall storefront" },
      { src: "/images/work/henquarter-entrance.jpg", alt: "Hen Quarter: dark bronze curtain wall entrance with double doors" },
    ],
  },
  {
    slug: "guapos",
    name: "Guapos",
    market: "Restaurants",
    status: "Completed",
    location: "Falls Church, VA",
    states: ["VA"],
    gc: "Maizel",
    systems: "YKK AP storefront; backlit Honey Onyx bar wall",
    overview:
      "Storefront and feature glass for Guapos restaurant in Falls Church, VA, under Maizel. A dark bronze storefront is paired with custom interior pieces that define the dining room.",
    scope: "Storefront and feature glass for Guapos restaurant in Falls Church, VA, under Maizel. A dark bronze storefront is paired with custom interior pieces that define the dining room.",
    scopeList: [
      "YKK AP YES 45 TU storefront windows and doors, dark bronze anodized",
      "Two NanaWall bi-folding glass partitions",
      "Custom backlit Honey Onyx bar wall",
      "Frameless arched window and arched mirrors",
    ],
    highlightList: [
      "Custom work beyond storefront. Backlit stone and arched glass were installed by the same team as the storefront, so the GC managed one specialty trade.",
    ],
    photos: [
      { src: "/images/work/guapos-a1.jpg", alt: "Guapos: entrance and storefront" },
      { src: "/images/work/guapos-a2.jpg", alt: "Guapos: bar with backlit onyx panels" },
      { src: "/images/work/guapos-a3.jpg", alt: "Guapos: backlit onyx panels" },
    ],
  },
  {
    slug: "bank-of-america-canton",
    name: "Bank of America Canton",
    market: "Banks",
    status: "In progress",
    location: "Baltimore, MD",
    states: ["MD"],
    gc: "Morgan-Keller",
    systems: "YKK AP YES 45 TU, clear anodized",
    overview:
      "Mega Glass is furnishing and installing the storefront package for a Bank of America branch in the Canton neighborhood of Baltimore, MD, under Morgan-Keller.",
    scope: "Mega Glass is furnishing and installing the storefront package for a Bank of America branch in the Canton neighborhood of Baltimore, MD, under Morgan-Keller.",
    scopeList: [
      "YKK AP YES 45 TU thermally broken storefronts, clear anodized",
      "Aluminum entrance doors with hardware",
      "1\" insulated Low-E exterior glazing and tempered vestibule glazing",
    ],
    highlightList: [
      "Thermal performance built in. Thermally broken frames with insulated Low-E glass at the exterior and tempered glass at the vestibule.",
    ],
    photos: [
      { src: "/images/work/bofa-canton-sketch.jpg", alt: "Bank of America Canton, Baltimore, MD (architectural illustration)" },
    ],
  },
  {
    slug: "citizens-bank",
    name: "Citizens Bank",
    market: "Banks",
    status: "Completed",
    location: "Reston, VA",
    states: ["VA"],
    gc: "TWC",
    locations: "2 branches",
    systems: "YKK AP storefront",
    overview:
      "Vestibule storefront work for Citizens Bank branch fit-outs in Reston, VA, under TWC.",
    scope: "Vestibule storefront work for Citizens Bank branch fit-outs in Reston, VA, under TWC.",
    scopeList: [
      "YKK AP vestibule storefront with 1/4\" clear tempered glass",
      "Medium stile entrance door with hardware",
      "Double entrance door at a second branch",
    ],
    highlightList: [
      "Repeat work for the same GC: two branch fit-outs delivered with TWC.",
    ],
    extraFacts: [{ label: "Key figures", value: "2 branches" }],
    photos: [
      { src: "/images/work/citizens-interior.jpg", alt: "Citizens Bank branch interior with glass vestibule" },
      { src: "/images/work/citizens-entrance.jpg", alt: "Citizens Bank: aluminum storefront entrance with double doors" },
    ],
  },
  {
    slug: "jpmorgan-chase",
    name: "JPMorgan Chase",
    market: "Banks",
    status: "Completed",
    location: "Multi-site program",
    states: ["VA", "MD"],
    gc: "Morgan-Keller and others",
    locations: "4 locations",
    systems: "Kawneer Trifab 451T",
    overview:
      "A storefront replacement program for JPMorgan Chase branches, delivered for Morgan-Keller and other general contractors.",
    scope: "A storefront replacement program for JPMorgan Chase branches, delivered for Morgan-Keller and other general contractors.",
    scopeList: [
      "Removal of the existing storefronts",
      "Kawneer Trifab 451T exterior and interior vestibule storefronts",
      "Wide stile double doors",
      "Installation of Pella windows",
    ],
    highlightList: [
      "Demolition through new install. Mega Glass removed the old storefronts and installed the new systems, so the GC had one trade for the full opening.",
    ],
    extraFacts: [{ label: "Key figures", value: "4 branches" }],
    photos: [
      { src: "/images/work/chase-1.jpg", alt: "Chase bank branch: storefront and entrance" },
      { src: "/images/work/chase-2.jpg", alt: "Chase bank branch exterior" },
      { src: "/images/work/chase-3.jpg", alt: "Chase bank branch exterior" },
      { src: "/images/work/chase-4.jpg", alt: "Chase bank branch with ATM vestibule" },
      { src: "/images/work/chase-5.jpg", alt: "Chase bank branch entrance" },
      { src: "/images/work/chase-6.jpg", alt: "Chase bank branch: interior glass offices" },
      { src: "/images/work/chase-7.jpg", alt: "Chase bank branch: aluminum entrance doors" },
    ],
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
    systems: "YKK AP; 1/2\" tempered all-glass fronts; 9/16\" laminated glass guardrail",
    overview:
      "Branch glazing for Northwest Federal Credit Union at two locations in McLean and Great Falls, VA, under Morgan-Keller.",
    scope: "Branch glazing for Northwest Federal Credit Union at two locations in McLean and Great Falls, VA, under Morgan-Keller.",
    scopeList: [
      "YKK AP aluminum entrance doors, including a double door in NWFCU brand color",
      "1/2\" tempered all-glass fronts with glass doors for the lobby and offices",
      "9/16\" laminated glass guardrail",
      "New entrance door matched to the existing storefront at Great Falls",
    ],
    highlightList: [
      "Custom color and existing-condition matching. New work matched the brand color in McLean and the existing storefront in Great Falls.",
    ],
    extraFacts: [{ label: "Key figures", value: "2 branches" }],
    photos: [
      { src: "/images/work/nwfcu-2.jpg", alt: "Northwest FCU McLean: all-glass office fronts and glass guardrail" },
      { src: "/images/work/nwfcu-1.jpg", alt: "Northwest FCU McLean: storefront entrance door" },
      { src: "/images/work/nwfcu-3.jpg", alt: "Northwest FCU Great Falls: branch interior" },
    ],
  },
  {
    slug: "dicks-sporting-goods-towson",
    name: "Dick's Sporting Goods",
    market: "Retail",
    status: "Completed",
    location: "Towson, MD",
    states: ["MD"],
    gc: "GLR",
    systems: "Kawneer 1600 curtain wall",
    overview:
      "Curtain wall storefronts for Dick's Sporting Goods in Towson, MD, under GLR.",
    scope: "Curtain wall storefronts for Dick's Sporting Goods in Towson, MD, under GLR.",
    scopeList: [
      "Kawneer 1600 curtain wall storefronts, Hartford Green exterior and clear anodized interior",
      "Operable GlassVent door",
      "Aluminum column wraps and flashings",
    ],
    highlightList: [
      "Two finishes on one system. A painted exterior color and an anodized interior were delivered on the same curtain wall.",
    ],
    photos: [
      { src: "/images/work/dicks-1.jpg", alt: "DICK'S Sporting Goods storefront, Towson, MD (illustration)" },
    ],
  },
  {
    slug: "publix-ashland-square",
    name: "Publix Ashland Square",
    market: "Retail",
    status: "In progress",
    location: "Manassas, VA",
    states: ["VA"],
    gc: "Doyle",
    systems: "Kawneer Trifab 451T",
    overview:
      "Mega Glass is furnishing and installing all aluminum entrances, storefronts and glazing for a new Publix supermarket and two retail buildings at Ashland Square in Manassas, VA, under Doyle.",
    scope: "Mega Glass is furnishing and installing all aluminum entrances, storefronts and glazing for a new Publix supermarket and two retail buildings at Ashland Square in Manassas, VA, under Doyle.",
    scopeList: [
      "Kawneer Trifab 451T thermally broken exterior and interior storefronts",
      "Curtain wall",
      "1\" insulated tempered, 1/4\" tempered and spandrel glass",
      "Door hardware, glass film and frosted glass",
      "Brake metal trims and flashings",
    ],
    highlightList: [
      "One package across three buildings. Supermarket and retail glazing are carried by a single contractor, which simplifies coordination on a multi-building site.",
    ],
    extraFacts: [{ label: "Key figures", value: "3 buildings" }],
    photos: [
      { src: "/images/work/publix-ashland-sketch.jpg", alt: "Publix at Ashland Square, Manassas, VA (architectural illustration)" },
    ],
  },
  {
    slug: "publix-winchester",
    name: "Publix Winchester",
    market: "Retail",
    status: "In progress",
    location: "Winchester, VA",
    states: ["VA"],
    gc: "Chesapeake",
    systems: "Kawneer Trifab 451T, clear anodized; Kawneer veneer system",
    overview:
      "Mega Glass is furnishing and installing storefronts and doors for Publix #2124 at Cedar Valley Square in Winchester, VA, under Chesapeake.",
    scope: "Mega Glass is furnishing and installing storefronts and doors for Publix #2124 at Cedar Valley Square in Winchester, VA, under Chesapeake.",
    scopeList: [
      "Kawneer Trifab 451T storefront, clear anodized, with a medium stile double door",
      "Kawneer veneer system with spandrel glazing",
      "Exterior and interior windows, a sliding window and door lites",
      "Installation of the pharmacy drive-thru window",
    ],
    highlightList: [
      "Repeat Publix experience. Our second active Publix store, using the same Kawneer system family as Ashland Square.",
    ],
    photos: [
      { src: "/images/work/publix-winchester-sketch.jpg", alt: "Publix, Winchester, VA (architectural illustration)" },
    ],
  },
  {
    slug: "walmart-middle-river",
    name: "Walmart Middle River",
    market: "Retail",
    status: "In progress",
    location: "Middle River, MD",
    states: ["MD"],
    gc: "Doyle",
    systems: "Kawneer Trifab 451T VG, clear anodized",
    overview:
      "Mega Glass is furnishing and installing storefronts for Walmart Store #3941 in Middle River, MD, under Doyle.",
    scope: "Mega Glass is furnishing and installing storefronts for Walmart Store #3941 in Middle River, MD, under Doyle.",
    scopeList: [
      "Kawneer Trifab 451T VG exterior windows, clear anodized",
      "Vestibule window with a single door",
      "Two interior storefront doors",
      "Tempered vision panels for interior doors and brake metal sill flashings",
    ],
    highlightList: [
      "Repeat GC relationship. One of several retail projects Mega Glass is delivering with Doyle.",
    ],
    photos: [
      { src: "/images/work/walmart-sketch.jpg", alt: "Walmart storefront, Middle River, MD (architectural illustration)" },
    ],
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
    systems: "YKK AP storefront, clear anodized",
    overview:
      "Storefront packages for two Aldi stores in Charlotte Hall and Prince Frederick, MD, under TEEL.",
    scope: "Storefront packages for two Aldi stores in Charlotte Hall and Prince Frederick, MD, under TEEL.",
    scopeList: [
      "YKK AP exterior and interior vestibule storefronts, clear anodized",
      "Transoms over the sliding entrance doors",
      "Mirropane one-way glass for the office window",
    ],
    highlightList: [
      "Same package, two stores. One scope repeated at both locations for consistent results.",
    ],
    extraFacts: [{ label: "Key figures", value: "2 stores" }],
    photos: [
      { src: "/images/work/aldi-1.jpg", alt: "ALDI Charlotte Hall, MD: storefronts" },
      { src: "/images/work/aldi-2.jpg", alt: "ALDI Prince Frederick, MD: storefronts and entrance" },
      { src: "/images/work/aldi-3.jpg", alt: "ALDI Prince Frederick, MD: store interior" },
    ],
  },
  {
    slug: "michaels",
    name: "Michaels",
    market: "Retail",
    status: "Completed",
    location: "Beckley, WV",
    states: ["WV"],
    gc: "Doyle",
    systems: "YKK AP, clear anodized",
    overview:
      "Storefront work for Michaels in Beckley, WV, under Doyle.",
    scope: "Storefront work for Michaels in Beckley, WV, under Doyle.",
    scopeList: [
      "YKK AP exterior transom window, clear anodized",
      "Interior vestibule storefront",
      "1\" Low-E insulated glass",
    ],
    photos: [
      { src: "/images/work/michaels-1.jpg", alt: "Michaels Beckley, WV: storefront entrance and transom" },
      { src: "/images/work/michaels-2.jpg", alt: "Michaels Beckley, WV: interior entrance vestibule" },
    ],
  },
  {
    slug: "bmw-fairfax",
    name: "BMW of Fairfax",
    market: "Auto Dealerships",
    status: "In progress",
    location: "Fairfax, VA",
    states: ["VA"],
    gc: "Doyle",
    systems: "Kawneer 1600 curtain wall, Kawneer Trifab 451T",
    overview:
      "Mega Glass is furnishing and installing the curtain wall, storefront and interior glass package for BMW of Fairfax, VA, under Doyle.",
    scope: "Mega Glass is furnishing and installing the curtain wall, storefront and interior glass package for BMW of Fairfax, VA, under Doyle.",
    scopeList: [
      "Kawneer 1600 curtain wall and Trifab 451T windows",
      "1\" insulated glass with Solarban 70 Low-E and gray spandrel glass",
      "Narrow stile and bi-fold aluminum entrance doors",
      "Frameless glass office fronts and doors with frosted film",
      "Curtain wall brackets for dealership signage",
    ],
    highlightList: [
      "Engineered submittals. PE-stamped shop drawings for the curtain wall support permitting and approvals.",
      "Showroom to offices in one scope. Exterior envelope and interior frameless glass are carried by one contractor.",
    ],
    photos: [
      { src: "/images/work/bmw-fairfax-sketch.jpg", alt: "BMW of Fairfax new storefront (architectural illustration)" },
    ],
  },
  {
    slug: "fitzgerald-kia",
    name: "Fitzgerald Kia",
    market: "Auto Dealerships",
    status: "In progress",
    location: "Annapolis, MD",
    states: ["MD"],
    gc: "Chesapeake",
    overview:
      "A targeted entrance upgrade for Fitzgerald Kia in Annapolis, MD, under Chesapeake.",
    scope: "A targeted entrance upgrade for Fitzgerald Kia in Annapolis, MD, under Chesapeake.",
    scopeList: [
      "Aluminum storefront entrance door with hardware",
    ],
    photos: [
      { src: "/images/work/kia-annapolis-sketch.jpg", alt: "Fitzgerald Kia Annapolis storefront (architectural illustration)" },
    ],
  },
  {
    slug: "cadillac-chantilly",
    name: "Cadillac Chantilly",
    market: "Auto Dealerships",
    status: "Completed",
    location: "Chantilly, VA",
    states: ["VA"],
    gc: "Chesapeake",
    systems: "Kawneer Trifab 450; 1/2\" tempered glass sliding doors",
    overview:
      "Showroom storefront and interior glass for Cadillac Chantilly, VA, under Chesapeake.",
    scope: "Showroom storefront and interior glass for Cadillac Chantilly, VA, under Chesapeake.",
    scopeList: [
      "Kawneer Trifab 450 storefront with entrance doors",
      "Interior glass walls in the sales manager area",
      "1/2\" tempered glass sliding doors",
      "Custom mirrors and glass safety markings",
    ],
    highlightList: [
      "Open, transparent offices. Sliding doors and glass walls keep the sales area visible from the showroom floor.",
    ],
    extraFacts: [{ label: "Key figures", value: "3 entrance doors · 5 sliding doors" }],
    photos: [
      { src: "/images/work/cadillac-1.jpg", alt: "Cadillac Chantilly: dealership exterior" },
      { src: "/images/work/cadillac-2.jpg", alt: "Cadillac Chantilly: showroom curtain wall" },
      { src: "/images/work/cadillac-3.jpg", alt: "Cadillac Chantilly: frameless glass entrance" },
      { src: "/images/work/cadillac-4.jpg", alt: "Cadillac Chantilly: glass conference room" },
      { src: "/images/work/cadillac-5.jpg", alt: "Cadillac Chantilly: aluminum storefront corridor" },
      { src: "/images/work/cadillac-6.jpg", alt: "Cadillac Chantilly: frameless glass offices" },
    ],
  },
  {
    slug: "tysons-glen-clubhouse",
    name: "Tysons Glen Clubhouse",
    market: "Residential Clubhouses",
    status: "Completed",
    location: "Falls Church, VA",
    states: ["VA"],
    gc: "LF Jennings",
    systems: "YKK AP YES 60 TU, YES 40 FS",
    overview:
      "Exterior and interior storefronts for the Tysons Glen clubhouse in Falls Church, VA, under LF Jennings.",
    scope: "Exterior and interior storefronts for the Tysons Glen clubhouse in Falls Church, VA, under LF Jennings.",
    scopeList: [
      "YKK AP YES 60 TU exterior storefronts with 1\" insulated Low-E tempered glass",
      "YKK AP YES 40 FS interior storefronts with 1/4\" tempered glass",
      "Black anodized finish throughout",
      "Fitness mirrors and brake metal sill flashings",
    ],
    highlightList: [
      "Matched exterior and interior. One finish across two YKK AP systems keeps the clubhouse consistent inside and out.",
    ],
    extraFacts: [{ label: "Key figures", value: "5 exterior · 10 interior doors" }],
    photos: [
      { src: "/images/work/tysons-glen-1.jpg", alt: "Tysons Glen Clubhouse: main entrance" },
      { src: "/images/work/tysons-glen-2.jpg", alt: "Tysons Glen Clubhouse exterior" },
      { src: "/images/work/tysons-glen-3.jpg", alt: "Tysons Glen Clubhouse: interior storefront doors" },
      { src: "/images/work/tysons-glen-4.jpg", alt: "Tysons Glen Clubhouse: lounge with glass walls" },
      { src: "/images/work/tysons-glen-5.jpg", alt: "Tysons Glen Clubhouse: fitness room" },
    ],
  },
  {
    slug: "parkside-village-clubhouse",
    name: "Parkside Village Clubhouse",
    market: "Residential Clubhouses",
    status: "In progress",
    location: "Aldie, VA",
    states: ["VA"],
    gc: "Hubert",
    systems: "Kawneer Trifab 450 and 451T",
    overview:
      "Mega Glass is furnishing and installing storefronts for the Parkside Village clubhouse in Aldie, VA, under Hubert.",
    scope: "Mega Glass is furnishing and installing storefronts for the Parkside Village clubhouse in Aldie, VA, under Hubert.",
    scopeList: [
      "Kawneer Trifab 450 and 451T interior and exterior storefronts, dark bronze anodized",
      "Thermally broken narrow stile exterior doors",
      "1\" insulated glass with Solarban 60 Low-E",
      "Fitness mirrors, sill and head flashings",
    ],
    highlightList: [
      "Safety glazing throughout. Every lite is tempered, a fit for a busy residential amenity space.",
    ],
    extraFacts: [{ label: "Key figures", value: "9 doors" }],
    photos: [
      { src: "/images/work/parkside-sketch.jpg", alt: "Parkside Village Clubhouse, Aldie, VA (architectural illustration)" },
    ],
  },
  {
    slug: "del-webb-heathcote-clubhouse",
    name: "Del Webb Heathcote Clubhouse",
    market: "Residential Clubhouses",
    status: "Completed",
    location: "Haymarket, VA",
    states: ["VA"],
    gc: "Hubert",
    systems: "Kawneer thermally broken doors, Classic Bronze",
    overview:
      "Entrances and fitness glass for the Del Webb Heathcote clubhouse in Haymarket, VA, under Hubert.",
    scope: "Entrances and fitness glass for the Del Webb Heathcote clubhouse in Haymarket, VA, under Hubert.",
    scopeList: [
      "Kawneer thermally broken aluminum doors with sidelites and transoms, Classic Bronze",
      "Glass vision panels for interior doors",
      "Mirrors in the fitness and movement studio",
    ],
    highlightList: [
      "Hardware supplied with the doors. Falcon panic devices and operators, Norton closers and Schlage ALX locksets came as part of our package.",
    ],
    photos: [
      { src: "/images/work/delwebb-cottage.jpg", alt: "Del Webb Heathcote Village: The Cottage clubhouse, front entrance" },
      { src: "/images/work/delwebb-2.jpg", alt: "Del Webb Heathcote Village: The Cottage clubhouse and pool, aerial view" },
      { src: "/images/work/delwebb-1.jpg", alt: "Del Webb Heathcote Village: clubhouse and amenities, aerial view" },
    ],
  },
  {
    slug: "goose-creek-apartments",
    name: "Goose Creek Apartments",
    market: "Residential Clubhouses",
    status: "In progress",
    location: "Ashburn, VA",
    states: ["VA"],
    gc: "Morgan-Keller",
    systems: "YKK AP YES 45 TU, YES 45 FS",
    overview:
      "Mega Glass is furnishing and installing the storefront package for Goose Creek Apartments in Ashburn, VA, under Morgan-Keller.",
    scope: "Mega Glass is furnishing and installing the storefront package for Goose Creek Apartments in Ashburn, VA, under Morgan-Keller.",
    scopeList: [
      "YKK AP YES 45 TU thermally broken exterior storefronts",
      "YKK AP YES 45 FS interior storefronts",
      "Dark bronze anodized doors and glass vision panels",
      "1\" Low-E insulated glass with grids",
    ],
    highlightList: [
      "Energy targets in the specification. The package is selected to meet the project values of U-factor 0.36 and SHGC 0.36.",
    ],
    photos: [
      { src: "/images/work/goose-creek-sketch.jpg", alt: "Goose Creek Apartments, Ashburn, VA (architectural illustration)" },
    ],
  },
  {
    slug: "university-of-florida",
    name: "University of Florida",
    market: "Childcare & Education",
    status: "Completed",
    location: "Gainesville, FL",
    states: ["FL"],
    gc: "Weitz",
    systems: "Frameless glass balustrades",
    overview:
      "Interior glass systems and frameless glass guardrails for a new undergraduate residential complex at the University of Florida in Gainesville, FL, under Weitz.",
    scope: "Interior glass systems and frameless glass guardrails for a new undergraduate residential complex at the University of Florida in Gainesville, FL, under Weitz.",
    scopeList: [
      "Frameless guardrails in 9/16\" clear tempered laminated glass with SGP structural interlayer",
      "Floor-mounted clamps and a brushed stainless cap rail, 3'-6\" high",
      "Interior glass systems",
    ],
    highlightList: [
      "Life-safety glazing. The SGP laminated build-up keeps the guardrail in place even if a lite breaks.",
      "Out-of-state delivery. A Florida project for a national general contractor.",
    ],
    photos: [
      { src: "/images/work/uf-1.jpg", alt: "University of Florida Honors Village exterior" },
      { src: "/images/work/uf-2.jpg", alt: "University of Florida Honors Village: lounge with glass walls" },
      { src: "/images/work/uf-3.jpg", alt: "University of Florida: interior glass partitions" },
      { src: "/images/work/uf-4.jpg", alt: "University of Florida Honors Village: glazing at dusk" },
      { src: "/images/work/uf-5.jpg", alt: "University of Florida: study room glazing" },
    ],
  },
  {
    slug: "st-josephs-house",
    name: "St. Joseph's House",
    market: "Childcare & Education",
    status: "Completed",
    location: "Emmitsburg, MD",
    states: ["MD"],
    gc: "Morgan-Keller",
    completion: "2023",
    systems: "SAFTI FIRST fire-rated doors",
    overview:
      "Fire-rated glass doors for the C-wing renovation at St. Joseph's House in Emmitsburg, MD, completed in 2023 under Morgan-Keller.",
    scope: "Fire-rated glass doors for the C-wing renovation at St. Joseph's House in Emmitsburg, MD, completed in 2023 under Morgan-Keller.",
    scopeList: [
      "SAFTI FIRST fire-rated door assemblies",
    ],
    photos: [{ src: "/images/work/st-josephs-main.jpg", alt: "St. Joseph's House, Emmitsburg, MD" }],
  },
  {
    slug: "kiddie-academy-gambrills",
    name: "Kiddie Academy",
    market: "Childcare & Education",
    status: "In progress",
    location: "Gambrills, MD",
    states: ["MD"],
    gc: "KasCon",
    systems: "Kawneer Trifab 451T, Trifab 451",
    overview:
      "Mega Glass is furnishing and installing storefronts, windows and doors for a new Kiddie Academy in Gambrills, MD, under KasCon.",
    scope: "Mega Glass is furnishing and installing storefronts, windows and doors for a new Kiddie Academy in Gambrills, MD, under KasCon.",
    scopeList: [
      "Kawneer Trifab 451T and 451 storefronts and windows",
      "Aluminum doors with hardware",
      "Insulated tempered glass with decorative grids",
      "Tempered safety glass for interior windows",
    ],
    highlightList: [
      "Child-safe glazing. Tempered glass at exterior and interior openings, as a childcare building requires.",
    ],
    extraFacts: [{ label: "Key figures", value: "21 doors" }],
    photos: [
      { src: "/images/work/kiddie-academy-sketch.jpg", alt: "Kiddie Academy, Gambrills, MD (architectural illustration)" },
    ],
  },
  {
    slug: "lightbridge-academy",
    name: "Lightbridge Academy",
    market: "Childcare & Education",
    status: "In progress",
    location: "Laurel, MD",
    states: ["MD"],
    gc: "Hubert",
    systems: "Kawneer Trifab 451T, black anodized",
    overview:
      "Mega Glass is furnishing and installing storefronts and windows for Lightbridge Academy in Laurel, MD, under Hubert.",
    scope: "Mega Glass is furnishing and installing storefronts and windows for Lightbridge Academy in Laurel, MD, under Hubert.",
    scopeList: [
      "Kawneer storefronts, black anodized",
      "Aluminum doors",
      "Operable windows",
      "Door vision panels and column covers",
    ],
    highlightList: [
      "Fresh air for classrooms. A large count of operable windows, all in one finish with the storefront.",
    ],
    extraFacts: [{ label: "Key figures", value: "7 doors · 40 operable windows" }],
    photos: [
      { src: "/images/work/lightbridge-sketch.jpg", alt: "Lightbridge Academy, Laurel, MD (architectural illustration)" },
    ],
  },
  {
    slug: "faz-daycare",
    name: "FAZ DayCare",
    market: "Childcare & Education",
    status: "Completed",
    location: "McLean, VA",
    states: ["VA"],
    systems: "YKK AP YES 45 TU, YOW 225 TU, 35D door",
    overview:
      "Storefront windows and entrance for FAZ DayCare in McLean, VA.",
    scope: "Storefront windows and entrance for FAZ DayCare in McLean, VA.",
    scopeList: [
      "YKK AP YES 45 TU thermally broken storefront windows, including clerestories",
      "YKK AP YOW 225 TU awning window and operable vents",
      "35D double entry door",
      "1\" tempered Low-E glass in a Bone White painted finish",
    ],
    highlightList: [
      "Daylight and ventilation. Clerestory windows and operable vents bring light and air into the classrooms.",
    ],
    extraFacts: [{ label: "Key figures", value: "39 window units" }],
    photos: [
      { src: "/images/work/faz-1.jpg", alt: "FAZ Creative Education Learning Center, McLean, VA" },
    ],
  },
  {
    slug: "3408-connecticut",
    name: "3408 Connecticut",
    market: "Offices & Commercial",
    status: "Completed",
    location: "Washington, DC",
    states: ["DC"],
    systems: "Aluminum storefront",
    overview:
      "Ground-floor storefront replacement at 3408 Connecticut Avenue in Washington, DC.",
    scope: "Ground-floor storefront replacement at 3408 Connecticut Avenue in Washington, DC.",
    scopeList: [
      "Aluminum storefronts and doors across the entire ground floor",
      "Selected windows on the upper floors",
    ],
    photos: [
      { src: "/images/work/cp3400-1.jpg", alt: "Connecticut Avenue, Washington, DC" },
    ],
  },
  {
    slug: "the-blairs",
    name: "The Blairs Pad Building",
    market: "Retail",
    status: "Completed",
    completion: "2026",
    location: "Silver Spring, MD",
    states: ["MD"],
    gc: "LF Jennings",
    systems: "Kawneer Trifab 451T, PVDF Kynar finish",
    overview:
      "Mega Glass delivered the exterior glazing package for The Blairs pad building, a new retail building at 1294 East West Highway in Silver Spring, MD, under LF Jennings.",
    scope: "Mega Glass delivered the exterior glazing package for The Blairs pad building, a new retail building at 1294 East West Highway in Silver Spring, MD, under LF Jennings.",
    scopeList: [
      "Kawneer Trifab 451T aluminum storefronts",
      "Single and pair entrance doors with hardware",
      "Insulated glass units",
      "Brake metal trims at columns and corners",
      "Shop drawings, field measurements, supply and installation",
    ],
    highlightList: [
      "One package, one sub. Storefronts, doors and metal trims furnished and installed by one team, from shop drawings to closeout.",
    ],
    extraFacts: [{ label: "Architect", value: "BCT Design Group" }],
    photos: [
      { src: "/images/work/blairs-1.jpg", alt: "The Blairs Pad Building, Silver Spring, MD (architectural illustration)" },
    ],
  },
  {
    slug: "life-time-potomac",
    name: "Life Time Fitness",
    market: "Fitness",
    status: "Completed",
    completion: "2025",
    location: "Potomac, MD",
    states: ["MD"],
    gc: "Doyle",
    overview:
      "Mega Glass furnished and installed glass and mirror work at the Life Time athletic club in Potomac, MD, under Doyle.",
    scope: "Mega Glass furnished and installed glass and mirror work at the Life Time athletic club in Potomac, MD, under Doyle.",
    scopeList: [
      "Glass and mirror work",
    ],
    photos: [
      { src: "/images/work/lifetime-potomac-1.jpg", alt: "Life Time Fitness, Potomac, MD: mirror wall (illustration)" },
      { src: "/images/work/lifetime-potomac-2.jpg", alt: "Life Time Fitness, Potomac, MD: studio mirrors (illustration)" },
    ],
  },
  {
    slug: "kaplon-building-facade",
    name: "Kaplon Building Facade",
    market: "Offices & Commercial",
    status: "Completed",
    location: "Brunswick, MD",
    states: ["MD"],
    gc: "Morgan-Keller",
    systems: "YKK AP YES 45 TU, 35D doors; NanaWall NW Aluminum 640",
    overview:
      "A new storefront facade for a historic downtown building at 102 W Potomac Street in Brunswick, MD, under Morgan-Keller.",
    scope: "A new storefront facade for a historic downtown building at 102 W Potomac Street in Brunswick, MD, under Morgan-Keller.",
    scopeList: [
      "YKK AP YES 45 TU thermally broken storefronts and an exterior double door, black",
      "NanaWall NW Aluminum 640 folding glass walls in Signal Black",
      "1\" insulated tempered glass with Guardian SN 68 Low-E",
      "Brake metal wraps at the structural steel columns and beams",
    ],
    highlightList: [
      "A street front that opens. Folding glass walls let the ground floor open fully to the sidewalk.",
      "New performance in a historic shell. Thermally broken framing and Low-E glass fitted to the existing structure.",
    ],
    photos: [
      { src: "/images/work/kaplon-real-1.jpg", alt: "Kaplon Building, 102 W Potomac Street: new arched storefronts" },
      { src: "/images/work/kaplon-real-2.jpg", alt: "Kaplon Building: black arched storefronts and entrances, close-up" },
    ],
  },
  {
    slug: "willows-road-business-park",
    name: "Willows Road Business Park",
    market: "Offices & Commercial",
    status: "Completed",
    location: "Lexington Park, MD",
    states: ["MD"],
    gc: "Doyle",
    systems: "YKK AP YES 45 TU, 35T doors",
    overview:
      "Storefronts for Willows Road Business Park in Lexington Park, MD, under Doyle.",
    scope: "Storefronts for Willows Road Business Park in Lexington Park, MD, under Doyle.",
    scopeList: [
      "YKK AP YES 45 TU thermally broken storefronts",
      "35T medium stile doors",
      "Black anodized finish",
    ],
    photos: [
      { src: "/images/work/willows-1.jpg", alt: "Willows Road Business Park, Building B (illustration)" },
    ],
  },
  {
    slug: "silver-diner",
    name: "Silver Diner",
    market: "Restaurants",
    status: "Completed",
    location: "Chantilly, VA",
    states: ["VA"],
    gc: "Uniwest",
    completion: "2023",
    systems: "YKK exterior aluminum windows and doors",
    overview:
      "Exterior aluminum windows and doors for Silver Diner in Chantilly, VA, completed in 2023 under Uniwest.",
    scope: "Exterior aluminum windows and doors for Silver Diner in Chantilly, VA, completed in 2023 under Uniwest.",
    scopeList: [
      "YKK exterior aluminum windows",
      "Exterior glass doors with architectural hardware",
    ],
    photos: [{ src: "/images/work/silver-diner-1.jpg", alt: "Silver Diner, Chantilly, VA" }],
  },
  {
    slug: "philomont-fire-rescue-station",
    name: "Philomont Fire & Rescue Station",
    market: "Public & Community",
    status: "In progress",
    location: "Philomont, VA",
    states: ["VA"],
    gc: "Coakley & Williams",
    systems: "YKK AP",
    overview:
      "Mega Glass is furnishing and installing the aluminum storefronts, curtain wall, doors and glazing for the new Philomont Fire & Rescue Station in Loudoun County, VA, under Coakley & Williams.",
    scope: "Mega Glass is furnishing and installing the aluminum storefronts, curtain wall, doors and glazing for the new Philomont Fire & Rescue Station in Loudoun County, VA, under Coakley & Williams.",
    scopeList: [
      "YKK AP storefronts and curtain wall",
      "Aluminum doors and glazing",
    ],
    highlightList: [
      "Public-sector delivery. Work on a new county emergency services facility.",
    ],
    photos: [
      { src: "/images/work/philomont-sketch.jpg", alt: "Philomont Fire and Rescue Station #8 (architectural illustration)" },
    ],
  },
  {
    slug: "pinefield-ems-station",
    name: "Pinefield EMS Station",
    market: "Public & Community",
    status: "In progress",
    location: "Waldorf, MD",
    states: ["MD"],
    gc: "Doyle",
    systems: "Kawneer 1600 curtain wall, 451T storefront",
    overview:
      "Mega Glass is furnishing and installing curtain wall, storefront and specialty glass for the Pinefield EMS Station in Waldorf, MD, under Doyle.",
    scope: "Mega Glass is furnishing and installing curtain wall, storefront and specialty glass for the Pinefield EMS Station in Waldorf, MD, under Doyle.",
    scopeList: [
      "Kawneer 1600 curtain wall and 451T storefront, clear anodized",
      "Insulated Low-E, spandrel and shadow box glass",
      "Aluminum doors and glass for hollow metal doors, including fire-protective glass",
      "Transaction windows and privacy film",
      "Welded aluminum box frames with custom powder coat",
    ],
    highlightList: [
      "Envelope and life-safety glass together. Curtain wall and fire-protective glass in hollow metal doors are carried by one contractor.",
      "Custom fabrication. Welded aluminum box frames in a custom powder coat.",
    ],
    extraFacts: [{ label: "Key figures", value: "4 aluminum doors · 2 transaction windows" }],
    photos: [
      { src: "/images/work/pinefield-sketch.jpg", alt: "Pinefield Fire and EMS Station, Waldorf, MD (architectural illustration)" },
    ],
  },
  {
    slug: "bethlehem-missionary-baptist-church",
    name: "Star of Bethlehem Missionary Baptist Church",
    market: "Public & Community",
    status: "Completed",
    location: "Triangle, VA",
    states: ["VA"],
    gc: "Miller Brothers",
    systems: "YKK AP YES 45 TU",
    overview:
      "Storefronts and entrances for Star of Bethlehem Missionary Baptist Church in Triangle, VA, under Miller Brothers.",
    scope: "Storefronts and entrances for Star of Bethlehem Missionary Baptist Church in Triangle, VA, under Miller Brothers.",
    scopeList: [
      "YKK AP YES 45 TU thermally broken storefronts, including a shaped elevation",
      "Double doors with automatic door operators",
      "Pass-through window",
    ],
    highlightList: [
      "Accessible entrances. Every double door was fitted with an automatic operator.",
    ],
    extraFacts: [{ label: "Key figures", value: "4 double doors" }],
    photos: [
      { src: "/images/work/bethlehem-1.jpg", alt: "Star of Bethlehem Missionary Baptist Church, Triangle, VA (illustration)" },
      { src: "/images/work/bethlehem-2.jpg", alt: "Custom round stained-glass window (illustration)" },
    ],
  },
  {
    slug: "beckwith",
    name: "The Beckwith Hotel",
    market: "Hospitality",
    status: "In progress",
    location: "Crested Butte, CO",
    states: ["CO"],
    gc: "Digney York",
    systems: "YKK AP doors and windows, dark bronze anodized",
    overview:
      "Mega Glass is furnishing and installing doors, windows and storefronts for the renovation of the former Elevation Hotel & Spa at the base of Mt. Crested Butte, CO, into The Beckwith hotel and residences, under Digney York.",
    scope: "Mega Glass is furnishing and installing doors, windows and storefronts for the renovation of the former Elevation Hotel & Spa at the base of Mt. Crested Butte, CO, into The Beckwith hotel and residences, under Digney York.",
    scopeList: [
      "YKK AP balcony doors, dark bronze anodized",
      "Thermally broken windows",
      "Storefronts and entrances",
      "Glazing for hotel rooms and the fitness room",
    ],
    highlightList: [
      "Volume at a resort site. A large, repetitive door and window scope delivered far from our Virginia base.",
    ],
    extraFacts: [{ label: "Key figures", value: "250+ balcony doors · 180+ windows" }],
    photos: [
      { src: "/images/work/beckwith-sketch.jpg", alt: "The Beckwith, Crested Butte, CO (architectural illustration)" },
    ],
  },
];

// States with project experience (includes references not listed above, e.g. NJ, GA).
export const FOOTPRINT_STATES = [
  "VA", "MD", "DC", "PA", "OH", "TN", "MO", "NY", "NJ", "TX", "GA", "FL", "CO", "WV", "CA",
];

export const STATE_NAMES: Record<string, string> = {
  VA: "Virginia", MD: "Maryland", DC: "Washington, DC", PA: "Pennsylvania", OH: "Ohio",
  TN: "Tennessee", MO: "Missouri", NY: "New York", NJ: "New Jersey", TX: "Texas",
  GA: "Georgia", FL: "Florida", CO: "Colorado", WV: "West Virginia", CA: "California",
};

export function projectMeta(p: Project) {
  return [p.location, p.completion, p.gc ? `GC ${p.gc}` : undefined].filter(Boolean).join(" · ");
}
