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
    gc: "Remington",
    featured: true,
    scope: "Digitally printed glass shower enclosures for 303 guest rooms, frameless glass doors on the 9th floor, an aluminum pair of doors, a fire-rated door and mirrors.",
    highlights: "3/8\" low-iron tempered glass with a white gradient print and polished stainless shower hardware. 1/2\" tempered glass doors with panic hardware and electric strikes for access control.",
    systems: "Low-iron glass shower enclosures; frameless glass doors",
    scopeToConfirm: true,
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
    scope: "Kawneer exterior storefronts and vestibules in black anodized finish, with spandrel glass, column wraps, door lites and restroom mirrors.",
    systems: "Kawneer 451T, black anodized",
    scopeToConfirm: true,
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
    scope: "Kawneer exterior storefronts with a double entry door, 11 aluminum single doors with hardware, and window sill flashings.",
    scopeToConfirm: true,
    highlights: "1\" insulated glass with Solarban 60 Low-E coating, clear anodized finish.",
    systems: "Kawneer storefront, clear anodized",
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
    scope: "ACM panels for the entrance canopy, mirrors on the stair wall and glass stair railings.",
    systems: "ACM panels; glass stair railings",
    scopeToConfirm: true,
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
      { src: "/images/work/clubstudio-smithtown-training-room.jpg", alt: "Club Studio Smithtown: glass doors and glazing at the training room" },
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
      scope:
      "Supply and installation of aluminum curtain wall elevations for the tower facade.",
    completion: "2023",
    systems: "Aluminum curtain wall",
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
    scope:
      "Frameless CRL doors and interior glass walls, plus glass panels, mirrors and metal panels.",
    systems: "Kawneer 1600 curtain wall; CRL Entice and frameless doors",
    highlights: "Entry in Kawneer 1600 curtain wall with a CRL Entice pair of doors, black anodized, 1\" insulated glass and a metal panel portal inside the entry.",
    highlightsToConfirm: true,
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
    scope:
      "Dorma sliding doors and office fronts, plus white glass panels for the interior design.",
    systems: "DormaKaba MUTO sliding doors; patch-pivot glass doors",
    highlights: "1/2\" clear tempered glass fronts for 19 offices and 3 conference rooms, DormaKaba MUTO sliding doors, and a 13'-10\" x 8'-7\" back-painted white glass wall.",
    highlightsToConfirm: true,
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
    scope:
      "YKK AP aluminum storefronts and glass doors, plus large mirrors throughout the gym.",
    systems: "YKK AP storefronts",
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
    scope:
      "Kawneer Trifab storefronts in black anodized finish, exterior doors, vision glass and LED backlit mirrors.",
    systems: "Kawneer Trifab 451T VersaGlaze, black anodized",
    highlights: "Kawneer Trifab 451T VersaGlaze thermally broken storefronts with Insulpour doors, black anodized. One-way film at the manager's office and Bobrick LED backlit restroom mirrors.",
    highlightsToConfirm: true,
    photos: [
      { src: "/images/work/shake-a1.jpg", alt: "Shake Shack, Gainesville, VA: storefront" },
      { src: "/images/work/shake-a2.jpg", alt: "Shake Shack, Bethesda, MD: entrance" },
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
    scope:
      "YKK AP storefront windows and doors, and a custom backlit Honey Onyx bar wall.",
    systems: "YKK AP storefront; backlit Honey Onyx bar wall",
    highlights: "YKK AP YES 45 TU frames in dark bronze anodized finish, backlit Honey Onyx panels, a frameless arched window and arched mirrors. We also installed two NanaWall bi-folding partitions.",
    highlightsToConfirm: true,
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
    scope: "YKK AP YES 45 TU thermally broken exterior storefronts in clear anodized finish, aluminum entrance doors with hardware, 1\" insulated Low-E glazing for the exterior and tempered glazing for the vestibule.",
    systems: "YKK AP YES 45 TU, clear anodized",
    scopeToConfirm: true,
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
    scope: "YKK AP vestibule storefront with 1/4\" clear tempered glass and a medium stile entrance door with hardware for the Citizens Bank branch at Plaza America, Reston. A second branch fit-out included a double entrance door.",
    systems: "YKK AP storefront",
    scopeToConfirm: true,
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
    scope: "Kawneer exterior and interior vestibule storefronts with wide stile double doors, installation of Pella windows, and removal of the old storefronts.",
    systems: "Kawneer Trifab 451T",
    scopeToConfirm: true,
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
    scope: "McLean: YKK AP aluminum double entrance door in NWFCU brand color, 1/2\" tempered all-glass fronts for the lobby and offices with glass doors, and a laminated glass guardrail. Great Falls: YKK AP door matched to the existing storefront and all-glass fronts with glass doors for three offices.",
    systems: "YKK AP; 1/2\" tempered all-glass fronts; 9/16\" laminated glass guardrail",
    scopeToConfirm: true,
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
    scope: "Kawneer 1600 curtain wall storefronts, exterior in Hartford Green and interior in clear anodized finish, an operable GlassVent door, aluminum column wraps and flashings.",
    scopeToConfirm: true,
    systems: "Kawneer 1600 curtain wall",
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
    scope: "All aluminum entrances, storefronts, glass and glazing for a new Publix supermarket and two retail buildings: Kawneer Trifab 451T thermally broken exterior and interior storefronts, curtain wall, door hardware, glass film and frosted glass, and brake metal trims and flashings.",
    highlights: "1\" insulated tempered glass, 1/4\" tempered glass and spandrel glass.",
    systems: "Kawneer Trifab 451T",
    scopeToConfirm: true,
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
    scope: "Storefronts and doors for Publix #2124 at Cedar Valley Square: Kawneer Trifab 451T storefront with a medium stile double door, Kawneer veneer system with spandrel glazing, exterior and interior windows, a sliding window, door lites and installation of the pharmacy drive-thru window.",
    systems: "Kawneer Trifab 451T, clear anodized; Kawneer veneer system",
    scopeToConfirm: true,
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
    scope: "Storefronts for Walmart Store #3941: Kawneer Trifab 451T exterior windows in clear anodized finish, vestibule window with a single door, two interior storefront doors, brake metal sill flashings and tempered glass vision panels for interior doors.",
    systems: "Kawneer Trifab 451T VG, clear anodized",
    scopeToConfirm: true,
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
    scope: "YKK AP exterior and interior vestibule storefronts with transoms over the sliding doors, clear anodized, plus Mirropane glass for the office window.",
    systems: "YKK AP storefront, clear anodized",
    scopeToConfirm: true,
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
    scope: "YKK AP exterior transom window and interior vestibule storefront, clear anodized, with 1\" Low-E glass.",
    scopeToConfirm: true,
    systems: "YKK AP, clear anodized",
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
    scope: "Kawneer 1600 curtain wall and Trifab 451T windows, narrow stile and bi-fold aluminum entrance doors, frameless glass office fronts and doors with frosted film, and curtain wall brackets for signage.",
    scopeToConfirm: true,
    highlights: "1\" insulated glass with Solarban 70 Low-E coating, gray spandrel glass, PE-stamped shop drawings.",
    highlightsToConfirm: true,
    systems: "Kawneer 1600 curtain wall, Kawneer Trifab 451T",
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
    scope: "An aluminum storefront entrance door with hardware.",
    scopeToConfirm: true,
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
    scope: "Kawneer Trifab 450 storefront with three entrance doors, interior glass walls in the sales manager area, five sliding glass doors, custom mirrors and safety marker lines.",
    systems: "Kawneer Trifab 450; 1/2\" tempered glass sliding doors",
    scopeToConfirm: true,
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
    scope: "YKK AP exterior and interior storefronts in black anodized finish, 5 exterior and 10 interior doors, and fitness mirrors.",
    highlights: "YES 60 TU exterior system with 1\" insulated Low-E tempered glass. YES 40 FS interior system with 1/4\" tempered glass. Break metal sill flashings.",
    systems: "YKK AP YES 60 TU, YES 40 FS",
    scopeToConfirm: true,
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
    scope: "Kawneer interior and exterior storefronts in dark bronze anodized finish, 9 narrow stile doors, fitness mirrors, and sill and head flashings.",
    highlights: "Thermally broken exterior doors. 1\" insulated tempered glass with Solarban 60 Low-E; all glass is tempered.",
    systems: "Kawneer Trifab 450 and 451T",
    scopeToConfirm: true,
    photos: [
      { src: "/images/work/parkside-sketch.jpg", alt: "Parkside Village Clubhouse, Aldie, VA (architectural illustration)" },
      { src: "/images/work/parkside-2.jpg", alt: "Parkside Village Clubhouse: 3D rendering of the pool side" },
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
    scope: "Kawneer thermally broken aluminum doors with sidelites and transoms in Classic Bronze, glass vision panels for other doors, and mirrors in the fitness and movement studio.",
    highlights: "Falcon panic devices and door operators, Norton closers, Schlage ALX locksets.",
    systems: "Kawneer thermally broken doors, Classic Bronze",
    scopeToConfirm: true,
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
    scope: "YKK AP thermally broken exterior storefronts and interior storefronts in dark bronze anodized finish, with doors and glass vision panels.",
    highlights: "1\" Low-E insulated glass with grids. The package meets the project energy values (U-factor 0.36, SHGC 0.36).",
    systems: "YKK AP YES 45 TU, YES 45 FS",
    scopeToConfirm: true,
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
    scope:
      "Interior glass systems and protective glass guardrails for a new undergraduate residential complex.",
    highlights: "Frameless guardrails in 9/16\" clear tempered laminated glass with SGP structural interlayer, floor-mounted clamps and a brushed stainless cap rail, 3'-6\" high.",
    systems: "Frameless glass balustrades",
    highlightsToConfirm: true,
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
      scope: "SAFTI FIRST fire-rated doors for the C-wing renovation.",
    completion: "2023",
    systems: "SAFTI FIRST fire-rated doors",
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
    scope: "Kawneer Trifab 451T and 451 storefronts and windows, 21 aluminum doors with hardware, insulated tempered glass with decorative grids, and tempered safety glass for interior windows.",
    scopeToConfirm: true,
    systems: "Kawneer Trifab 451T, Trifab 451",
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
    scope: "Kawneer storefronts and 7 aluminum doors, 40 operable windows, door vision panels and column covers, all in black anodized finish.",
    systems: "Kawneer Trifab 451T, black anodized",
    scopeToConfirm: true,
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
    gc: "Remington",
    scope: "YKK AP thermally broken storefront windows, an awning window and a double entry door.",
    highlights: "Bone White painted finish and 1\" tempered Low-E glass. 39 window units, many with operable vents, including clerestory windows.",
    systems: "YKK AP YES 45 TU, YOW 225 TU, 35D door",
    scopeToConfirm: true,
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
    gc: "Remington",
    scope: "Aluminum storefronts and doors across the entire ground floor of a three-story building at 3408 Connecticut Avenue, plus part of the windows on the upper floors.",
    systems: "Aluminum storefront",
    scopeToConfirm: true,
    photos: [
      { src: "/images/work/cp3400-1.jpg", alt: "Connecticut Avenue, Washington, DC" },
    ],
  },
  {
    slug: "the-blairs",
    name: "The Blairs",
    market: "Offices & Commercial",
    status: "Completed",
    location: "Silver Spring, MD",
    states: ["MD"],
    gc: "LF Jennings",
    scope: "Kawneer exterior storefronts and medium stile doors in 70% PVDF Kynar finish, plus brake metal trims at columns and corners.",
    systems: "Kawneer Trifab 451T, PVDF Kynar finish",
    scopeToConfirm: true,
    photos: [
      { src: "/images/work/blairs-1.jpg", alt: "The Blairs retail building (illustration)" },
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
    scope: "New storefront facade for a historic downtown building at 102 W Potomac Street: YKK AP thermally broken storefronts and an exterior double door in black, NanaWall folding glass walls, and brake metal wraps at the structural steel columns and beams.",
    highlights: "1\" insulated tempered glass with Guardian SN 68 Low-E. NanaWall NW Aluminum 640 folding system in Signal Black.",
    systems: "YKK AP YES 45 TU, 35D doors; NanaWall NW Aluminum 640",
    scopeToConfirm: true,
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
    scope: "YKK AP thermally broken storefronts and medium stile doors in black anodized finish.",
    systems: "YKK AP YES 45 TU, 35T doors",
    scopeToConfirm: true,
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
      scope:
      "YKK exterior aluminum windows, glass doors and architectural hardware.",
    completion: "2023",
    systems: "YKK exterior aluminum windows and doors",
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
    scope: "Aluminum storefronts, curtain wall, doors and glazing for the new Loudoun County fire and rescue station.",
    systems: "YKK AP",
    scopeToConfirm: true,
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
    scope: "Kawneer curtain wall and storefront, four aluminum doors, glass for hollow metal doors including fire-protective glass, two transaction windows and privacy film.",
    highlights: "Clear anodized finish. Insulated Low-E, spandrel and shadow box glass. Welded aluminum box frames with custom powder coat.",
    systems: "Kawneer 1600 curtain wall, 451T storefront",
    scopeToConfirm: true,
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
    scope: "YKK AP thermally broken storefronts, including a shaped elevation, four double doors with door operators, and a pass-through window.",
    systems: "YKK AP YES 45 TU",
    scopeToConfirm: true,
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
    scope: "Renovation of the former Elevation Hotel & Spa at the base of Mt. Crested Butte into The Beckwith hotel and residences: more than 250 YKK balcony doors, over 180 thermally broken windows, storefronts and entrances, plus glazing for hotel rooms and the fitness room.",
    scopeToConfirm: true,
    systems: "YKK AP doors and windows, dark bronze anodized",
    photos: [
      { src: "/images/work/beckwith-sketch.jpg", alt: "The Beckwith, Crested Butte, CO (architectural illustration)" },
      { src: "/images/work/beckwith-1.jpg", alt: "The Beckwith (former Elevation Hotel), Crested Butte, CO, before renovation" },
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
