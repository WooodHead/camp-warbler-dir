export interface ComparePair { slug: string; a: string; b: string; title: string; focus: string; }
export interface BudgetScenario { slug: string; title: string; persona: string; sites: number; bookings: number; cycle: "annual" | "monthly"; }
export interface GuideMeta { slug: string; title: string; summary: string; }

export const COMPARE_PAIRS: ComparePair[] = [
  {
    "slug": "firefly-vs-camplife",
    "a": "firefly",
    "b": "camplife",
    "title": "Firefly Reservations vs CampLife (2026 Pricing)",
    "focus": "$3.50/bk no min vs $3.00/bk ($99 min)"
  },
  {
    "slug": "firefly-vs-reservationkey",
    "a": "firefly",
    "b": "reservationkey",
    "title": "Firefly Reservations vs ReservationKey (2026 Pricing)",
    "focus": "Per-booking vs 16 site-count tiers"
  },
  {
    "slug": "firefly-vs-campspot",
    "a": "firefly",
    "b": "campspot",
    "title": "Firefly Reservations vs Campspot (2026 Pricing)",
    "focus": "Published $3.50/bk vs marketplace quote"
  },
  {
    "slug": "firefly-vs-resnexus",
    "a": "firefly",
    "b": "resnexus",
    "title": "Firefly Reservations vs ResNexus (2026 Pricing)",
    "focus": "Pass-through fee vs flat quote suite"
  },
  {
    "slug": "camplife-vs-reservationkey",
    "a": "camplife",
    "b": "reservationkey",
    "title": "CampLife vs ReservationKey (2026 Pricing)",
    "focus": "$3/bk ($99 min) vs unit-count brackets"
  },
  {
    "slug": "camplife-vs-campspot",
    "a": "camplife",
    "b": "campspot",
    "title": "CampLife vs Campspot (2026 Pricing)",
    "focus": "Transparent $3/bk vs OTA commission"
  },
  {
    "slug": "camplife-vs-newbook",
    "a": "camplife",
    "b": "newbook",
    "title": "CampLife vs Newbook (2026 Pricing)",
    "focus": "$99 minimum vs enterprise quote suite"
  },
  {
    "slug": "reservationkey-vs-ownerrez",
    "a": "reservationkey",
    "b": "ownerrez",
    "title": "ReservationKey vs OwnerRez (2026 Pricing)",
    "focus": "RV/park unit tiers vs cabin properties"
  },
  {
    "slug": "reservationkey-vs-smoobu",
    "a": "reservationkey",
    "b": "smoobu",
    "title": "ReservationKey vs Smoobu (2026 Pricing)",
    "focus": "Site brackets vs $29.94 flat Flex"
  },
  {
    "slug": "reservationkey-vs-resnexus",
    "a": "reservationkey",
    "b": "resnexus",
    "title": "ReservationKey vs ResNexus (2026 Pricing)",
    "focus": "Published tiers vs custom park quote"
  },
  {
    "slug": "ownerrez-vs-smoobu",
    "a": "ownerrez",
    "b": "smoobu",
    "title": "OwnerRez vs Smoobu (2026 Pricing)",
    "focus": "Property bands vs flat Flex prepaid"
  },
  {
    "slug": "checkfront-vs-rezdy",
    "a": "checkfront",
    "b": "rezdy",
    "title": "Checkfront vs Rezdy (2026 Pricing)",
    "focus": "$99/mo + 3% vs $49/mo + 3% tours"
  },
  {
    "slug": "checkfront-vs-firefly",
    "a": "checkfront",
    "b": "firefly",
    "title": "Checkfront vs Firefly Reservations (2026 Pricing)",
    "focus": "3% booking fee vs $3.50 flat booking"
  },
  {
    "slug": "rezdy-vs-fareharbor",
    "a": "rezdy",
    "b": "fareharbor",
    "title": "Rezdy vs FareHarbor (2026 Pricing)",
    "focus": "$49/mo + 3% vs custom quote"
  },
  {
    "slug": "ironwifi-cw-vs-spotipo-cw",
    "a": "ironwifi-cw",
    "b": "spotipo-cw",
    "title": "IronWifi vs Spotipo (2026 Pricing)",
    "focus": "$13/AP ($65 min) vs $59/loc portal"
  },
  {
    "slug": "square-pos-cw-vs-authnet-cw",
    "a": "square-pos-cw",
    "b": "authnet-cw",
    "title": "Square POS vs Authorize.net (2026 Pricing)",
    "focus": "$0/$49 store POS vs $25 gateway"
  },
  {
    "slug": "slicktext-cw-vs-simpletexting-cw",
    "a": "slicktext-cw",
    "b": "simpletexting-cw",
    "title": "SlickText vs SimpleTexting (2026 Pricing)",
    "focus": "$29/mo 500 SMS vs $33.20/mo annual"
  },
  {
    "slug": "brevo-cw-vs-mailchimp-cw",
    "a": "brevo-cw",
    "b": "mailchimp-cw",
    "title": "Brevo vs Mailchimp (2026 Pricing)",
    "focus": "$9/mo Starter vs $13 Essentials"
  },
  {
    "slug": "docusign-cw-vs-pandadoc-cw",
    "a": "docusign-cw",
    "b": "pandadoc-cw",
    "title": "Docusign vs PandaDoc (2026 Pricing)",
    "focus": "$11 Personal vs $19/seat Starter"
  },
  {
    "slug": "zendesk-cw-vs-helpscout-cw",
    "a": "zendesk-cw",
    "b": "helpscout-cw",
    "title": "Zendesk vs Help Scout (2026 Pricing)",
    "focus": "$19/agent Support vs $25 Standard"
  },
  {
    "slug": "crisp-cw-vs-helpscout-cw",
    "a": "crisp-cw",
    "b": "helpscout-cw",
    "title": "Crisp vs Help Scout (2026 Pricing)",
    "focus": "$45 workspace flat vs $25/user"
  },
  {
    "slug": "openphone-cw-vs-nextiva-cw",
    "a": "openphone-cw",
    "b": "nextiva-cw",
    "title": "Quo (OpenPhone) vs Nextiva (2026 Pricing)",
    "focus": "$15 Quo Starter vs $10 Nextiva Go"
  },
  {
    "slug": "nextiva-cw-vs-dialpad-cw",
    "a": "nextiva-cw",
    "b": "dialpad-cw",
    "title": "Nextiva vs Dialpad (2026 Pricing)",
    "focus": "$10 phone line vs $39 Essentials"
  },
  {
    "slug": "deputy-cw-vs-homebase-cw",
    "a": "deputy-cw",
    "b": "homebase-cw",
    "title": "Deputy vs Homebase (2026 Pricing)",
    "focus": "$5/user shifts vs $30/loc unlimited"
  },
  {
    "slug": "deputy-cw-vs-wheniwork-cw",
    "a": "deputy-cw",
    "b": "wheniwork-cw",
    "title": "Deputy vs When I Work (2026 Pricing)",
    "focus": "$5/user Core vs $2.50 Essentials"
  },
  {
    "slug": "cal-com-cw-vs-calendly-cw",
    "a": "cal-com-cw",
    "b": "calendly-cw",
    "title": "Cal.com vs Calendly (2026 Pricing)",
    "focus": "$12 Teams vs $10 Standard"
  },
  {
    "slug": "acuity-cw-vs-setmore-cw",
    "a": "acuity-cw",
    "b": "setmore-cw",
    "title": "Acuity Scheduling vs Setmore (2026 Pricing)",
    "focus": "$16 flat tier vs $5/user Pro"
  },
  {
    "slug": "webflow-cw-vs-framer-cw",
    "a": "webflow-cw",
    "b": "framer-cw",
    "title": "Webflow vs Framer (2026 Pricing)",
    "focus": "$15 Basic site vs $10 Basic site"
  },
  {
    "slug": "qloapps-oss-vs-reservationkey",
    "a": "qloapps-oss",
    "b": "reservationkey",
    "title": "QloApps vs ReservationKey (2026 Pricing)",
    "focus": "Self-hosted OSL-3.0 vs site brackets"
  },
  {
    "slug": "librebooking-oss-vs-seatsurfing-oss",
    "a": "librebooking-oss",
    "b": "seatsurfing-oss",
    "title": "LibreBooking vs Seatsurfing (2026 Pricing)",
    "focus": "GPL-3.0 resources vs desk/pad booking"
  }
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  {
    "slug": "cabin-10s-25b-annual",
    "title": "10-Cabin Boutique Camp (Annual)",
    "persona": "Small glamping site testing low booking counts",
    "sites": 10,
    "bookings": 25,
    "cycle": "annual"
  },
  {
    "slug": "cabin-10s-25b-monthly",
    "title": "10-Cabin Boutique Camp (Monthly)",
    "persona": "Flexible seasonal month-to-month plan",
    "sites": 10,
    "bookings": 25,
    "cycle": "monthly"
  },
  {
    "slug": "micro-20s-33b-annual",
    "title": "20-Site Off-Peak Lot (Annual)",
    "persona": "Exact CampLife $99/mo minimum crossover (33 bk)",
    "sites": 20,
    "bookings": 33,
    "cycle": "annual"
  },
  {
    "slug": "micro-25s-60b-annual",
    "title": "25-Site Small RV Park (Annual)",
    "persona": "Compact family-owned roadside campground",
    "sites": 25,
    "bookings": 60,
    "cycle": "annual"
  },
  {
    "slug": "small-40s-100b-annual",
    "title": "40-Site Lakeside Park (Annual)",
    "persona": "Mid-tier ReservationKey $92 bracket check",
    "sites": 40,
    "bookings": 100,
    "cycle": "annual"
  },
  {
    "slug": "small-40s-100b-monthly",
    "title": "40-Site Lakeside Park (Monthly)",
    "persona": "Peak summer monthly billing budget",
    "sites": 40,
    "bookings": 100,
    "cycle": "monthly"
  },
  {
    "slug": "park-50s-120b-annual",
    "title": "50-Site Glamping Resort (Annual)",
    "persona": "OwnerRez 50-unit tier benchmark",
    "sites": 50,
    "bookings": 120,
    "cycle": "annual"
  },
  {
    "slug": "park-70s-150b-annual",
    "title": "70-Site Forest Campground (Annual)",
    "persona": "ReservationKey 70-site $149 bracket ceiling",
    "sites": 70,
    "bookings": 150,
    "cycle": "annual"
  },
  {
    "slug": "park-75s-200b-annual",
    "title": "75-Site RV Park (Annual)",
    "persona": "Primary benchmark for independent park owners",
    "sites": 75,
    "bookings": 200,
    "cycle": "annual"
  },
  {
    "slug": "park-75s-200b-monthly",
    "title": "75-Site RV Park (Monthly)",
    "persona": "Compare annual vs monthly billing at 75 sites",
    "sites": 75,
    "bookings": 200,
    "cycle": "monthly"
  },
  {
    "slug": "park-100s-250b-annual",
    "title": "100-Site Family Campground (Annual)",
    "persona": "ReservationKey $192 vs Firefly $875/mo",
    "sites": 100,
    "bookings": 250,
    "cycle": "annual"
  },
  {
    "slug": "park-100s-50b-offpeak",
    "title": "100-Site Park Off-Peak (50 bk/mo)",
    "persona": "Shows per-booking winter savings vs fixed tiers",
    "sites": 100,
    "bookings": 50,
    "cycle": "monthly"
  },
  {
    "slug": "mid-150s-400b-annual",
    "title": "150-Site Destination Park (Annual)",
    "persona": "High summer turnover at $3\u2013$3.50/booking",
    "sites": 150,
    "bookings": 400,
    "cycle": "annual"
  },
  {
    "slug": "mid-150s-450b-monthly",
    "title": "150-Site Destination Park (Monthly)",
    "persona": "Peak-month variable fee stress test",
    "sites": 150,
    "bookings": 450,
    "cycle": "monthly"
  },
  {
    "slug": "mid-200s-500b-annual",
    "title": "200-Site RV Resort (Annual)",
    "persona": "ReservationKey $356 vs per-booking pass-through",
    "sites": 200,
    "bookings": 500,
    "cycle": "annual"
  },
  {
    "slug": "mid-200s-80b-offpeak",
    "title": "200-Site Resort Off-Peak (80 bk/mo)",
    "persona": "Winter low-volume cashflow comparison",
    "sites": 200,
    "bookings": 80,
    "cycle": "monthly"
  },
  {
    "slug": "large-250s-600b-annual",
    "title": "250-Site Highway Resort (Annual)",
    "persona": "Fast-turning overnight RV stopover park",
    "sites": 250,
    "bookings": 600,
    "cycle": "annual"
  },
  {
    "slug": "large-300s-800b-annual",
    "title": "300-Site Flagship Resort (Annual)",
    "persona": "Multi-cabin + pull-through RV flagship",
    "sites": 300,
    "bookings": 800,
    "cycle": "annual"
  },
  {
    "slug": "large-350s-900b-annual",
    "title": "350-Site Holiday Park (Annual)",
    "persona": "ReservationKey $590 bracket benchmark",
    "sites": 350,
    "bookings": 900,
    "cycle": "annual"
  },
  {
    "slug": "large-400s-1000b-annual",
    "title": "400-Site Regional Resort (Annual)",
    "persona": "1,000 monthly reservations variable test",
    "sites": 400,
    "bookings": 1000,
    "cycle": "annual"
  },
  {
    "slug": "mega-500s-1200b-annual",
    "title": "500-Site Mega RV Park (Annual)",
    "persona": "Upper published ReservationKey $835 tier",
    "sites": 500,
    "bookings": 1200,
    "cycle": "annual"
  },
  {
    "slug": "seasonal-120s-20b-win",
    "title": "120-Site Seasonal Park (Winter 20 bk)",
    "persona": "Highlights $0 base vs $99 min vs $272 fixed",
    "sites": 120,
    "bookings": 20,
    "cycle": "monthly"
  },
  {
    "slug": "multi-2park-180s-450b",
    "title": "2-Park Operator \u00b7 180 Sites (Annual)",
    "persona": "Combined regional cabin + RV portfolio",
    "sites": 180,
    "bookings": 450,
    "cycle": "annual"
  },
  {
    "slug": "multi-3park-300s-750b",
    "title": "3-Park Portfolio \u00b7 300 Sites (Annual)",
    "persona": "Scale check vs enterprise quote platforms",
    "sites": 300,
    "bookings": 750,
    "cycle": "annual"
  }
];

export const GUIDES: GuideMeta[] = [
  {
    "slug": "campground-and-rv-park-software-pricing-2026",
    "title": "Campground & RV Park Software Pricing Guide (2026)",
    "summary": "Compares per-booking pass-through fees, monthly minimums, and site-count brackets across Firefly Reservations, CampLife, ReservationKey, OwnerRez, Smoobu, Campspot, and ResNexus."
  },
  {
    "slug": "glamping-cabin-and-tour-booking-fees-2026",
    "title": "Glamping, Cabin & Activity Booking Fees Guide (2026)",
    "summary": "Breaks down percentage booking fees and flat property tiers across Checkfront, Rezdy, OwnerRez, Smoobu, Acuity, Setmore, Cal.com, and Calendly."
  },
  {
    "slug": "campground-wifi-pos-and-guest-ops-stack-2026",
    "title": "Park Wi-Fi, Camp Store POS & Guest Ops Stack (2026)",
    "summary": "Models total monthly companion costs for camper Wi-Fi, Square POS, SMS arrival alerts, e-waivers, phone lines, accounting, and crew shifts across 25, 75, and 150-site parks."
  },
  {
    "slug": "open-source-lodging-and-booking-audit-2026",
    "title": "Open-Source Lodging & Booking Repository Audit (2026)",
    "summary": "Reviews 14 surviving clean-SPDX GitHub repos (incl. QloApps and LibreBooking), notes 2 media-skipped repos, and documents 9 excluded NOASSERTION/stale projects."
  }
];
