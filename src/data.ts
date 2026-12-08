export const profile = {
  name: "Tran Thanh Minh",
  title: "Software Engineer",
  tagline:
    "I build scalable, high-performance web products for international clients, from frontend to backend and the cloud.",
  location: "Ho Chi Minh City, Viet Nam",
  email: "thanhminh.uit@gmail.com",
  github: "https://github.com/minttran9001",
  resume: "/Tran-Thanh-Minh-CV.pdf",
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  url?: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    period: "Dec 2023 — Oct 2026",
    role: "Software Engineer",
    company: "Mogul.sg",
    url: "https://www.mogul.sg",
    summary:
      "Built core features for a Singapore-based real estate platform focused on property search, listing and discovery.",
    highlights: [
      "Developed an interactive property map with dynamic markers, clustering and two-way sync with listings.",
      "Implemented RTK Query for caching, request deduplication, invalidation and server-state sync.",
      "Improved Core Web Vitals (LCP, INP, CLS) through code splitting, lazy loading and render optimisation.",
      "Wrote unit and integration tests with Vitest, reusable test utilities and API mocking.",
      "Worked with PostgreSQL on property search, optimising slow queries and adding indexes for listing and map lookups.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Redux Toolkit", "RTK Query", "TailwindCSS", "Node.js", "PostgreSQL", "Vitest"],
  },
  {
    period: "May 2020 — Dec 2023",
    role: "Software Engineer",
    company: "Journey Horizon",
    url: "https://www.journeyh.io",
    summary:
      "Delivered 10+ marketplace platforms for international clients, owning features end to end from design to production.",
    highlights: [
      "Designed marketplace transaction workflows with Express.js, Redis, BullMQ and microservices using DDD.",
      "Integrated Stripe and PayPal — payment states, webhooks and failure handling.",
      "Shipped real-time collaboration: messaging, Twilio video conferencing and collaborative whiteboards.",
      "Built CI/CD with CircleCI and GitHub Actions, deploying Docker images via AWS ECR, ECS/Fargate and ALB.",
      "Mentored junior developers through code reviews and knowledge sharing.",
    ],
    tech: ["React", "Next.js", "Node.js", "TypeScript", "Microservices", "AWS", "Stripe", "PayPal", "Firebase", "Strapi"],
  },
];

export type Project = {
  name: string;
  url: string;
  description: string;
  tags: string[];
  /** [cover, hover] screenshots in public/projects */
  images: [string, string];
  role: string;
  /** What I built on the project, shown in the project modal. */
  contributions: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    name: "YakChat",
    url: "https://www.yakchat.com/",
    description: "Business SMS and messaging client running inside Microsoft Teams, Outlook, Webex and the browser.",
    tags: ["Messaging", "React", "Real-time"],
    images: ["/projects/yakchat-1.webp", "/projects/yakchat-2.webp"],
    role: "Frontend Engineer",
    contributions: [
      "Built features for the web client that runs inside Microsoft Teams, Outlook, Webex and a standalone browser tab from one React codebase.",
      "Worked on Teams host integration: SSO, deep links that open a conversation directly, and app resume and lifecycle handling.",
      "Shipped real-time messaging over SignalR, keeping room lists and conversations in sync during message bursts.",
      "Managed server state with RTK Query across several backends, including cache invalidation between API instances.",
      "Added telemetry, error handling and resilience to network drops, covered by Vitest specs and Playwright end-to-end tests.",
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "SignalR", "Microsoft Teams SDK", "Vitest", "Playwright"],
  },
  {
    name: "SecondArmor",
    url: "https://secondarmor.eu",
    description: "French marketplace giving second-hand tactical equipment a new life — listings, search, filters and payments.",
    tags: ["Marketplace", "Payments"],
    images: ["/projects/secondarmor-1.webp", "/projects/secondarmor-2.webp"],
    role: "Full-stack Engineer",
    contributions: [
      "Built the listing flow for second-hand equipment: photo upload, categories, condition and pricing.",
      "Implemented search with filters and sorting across categories and brands.",
      "Integrated Stripe payments with webhooks for order and payout states.",
      "Built buyer and seller dashboards for orders, messages and shipping.",
      "Built the backend transaction flow (orders, payments and seller payouts) as microservices with a Domain-Driven Design structure, using Express.js, Redis and BullMQ for async jobs.",
      "Designed the PostgreSQL schema and tuned search and listing queries with indexing and query optimisation.",
    ],
    stack: ["React", "Next.js", "Node.js", "Stripe", "TypeScript", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Hospital Hands",
    url: "https://hospitalhands.com",
    description: "Direct hiring marketplace connecting anesthesia providers with facilities — no agencies, no markups.",
    tags: ["Marketplace", "Healthcare"],
    images: ["/projects/hospitalhands-1.webp", "/projects/hospitalhands-2.webp"],
    role: "Full-stack Engineer",
    contributions: [
      "Built the two-sided hiring marketplace connecting anesthesia providers with facilities.",
      "Implemented provider profiles, credentials and job posting flows.",
      "Built search and matching with filters for location, specialty and availability.",
      "Added in-app messaging and notifications between facilities and providers.",
      "Built the backend transaction flow (job offers, hiring and payments) as microservices with a Domain-Driven Design structure, using Express.js, Redis and BullMQ for async jobs.",
      "Designed the PostgreSQL schema and tuned search and listing queries with indexing and query optimisation.",
    ],
    stack: ["React", "Next.js", "Node.js", "TypeScript", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Refurnish UK",
    url: "https://refurnishuk.com",
    description: "UK marketplace for pre-loved furniture and decor, with category filters and location-based search.",
    tags: ["Marketplace", "E-commerce"],
    images: ["/projects/refurnish-1.webp", "/projects/refurnish-2.webp"],
    role: "Full-stack Engineer",
    contributions: [
      "Built the marketplace for pre-loved furniture: listings, category pages and product details.",
      "Implemented location-based search and category filters.",
      "Integrated checkout and payments with order tracking.",
      "Optimised image-heavy listing pages for fast loading.",
      "Built the backend transaction flow (orders, payments and seller payouts) as microservices with a Domain-Driven Design structure, using Express.js, Redis and BullMQ for async jobs.",
      "Designed the PostgreSQL schema and tuned search and listing queries with indexing and query optimisation.",
    ],
    stack: ["React", "Next.js", "Node.js", "Stripe", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Prodiff",
    url: "https://prodiff.gg",
    description: "Booking marketplace for 1-on-1 League of Legends coaching with pro players, with scheduling and checkout.",
    tags: ["Gaming", "Booking", "Payments"],
    images: ["/projects/prodiff-1.webp", "/projects/prodiff-2.webp"],
    role: "Full-stack Engineer",
    contributions: [
      "Built the booking flow for 1-on-1 coaching sessions with pro players.",
      "Implemented coach profiles, availability calendars and timezone-aware scheduling.",
      "Integrated Stripe checkout and payouts for coaches.",
      "Added session management and review flows after each lesson.",
      "Built the backend transaction flow (bookings, payments and coach payouts) as microservices with a Domain-Driven Design structure, using Express.js, Redis and BullMQ for async jobs.",
      "Designed the PostgreSQL schema and tuned search and listing queries with indexing and query optimisation.",
    ],
    stack: ["React", "Next.js", "Node.js", "Stripe", "TypeScript", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Groovebay",
    url: "https://www.groovebay.eu",
    description: "Community marketplace for vinyl lovers — list records, bid on listings and buy from fellow collectors.",
    tags: ["Marketplace", "Bidding", "Shipping"],
    images: ["/projects/groovebay-1.webp", "/projects/groovebay-2.webp"],
    role: "Full-stack Engineer",
    contributions: [
      "Built the vinyl marketplace: record listings, collections and seller storefronts.",
      "Implemented bidding with offers and counter-offers on listings.",
      "Integrated Sendcloud and MyParcel for shipping labels and tracking.",
      "Integrated payments and order workflows between buyers and sellers.",
      "Built the backend transaction flow (bids, orders, payments and shipping) as microservices with a Domain-Driven Design structure, using Express.js, Redis and BullMQ for async jobs.",
      "Designed the PostgreSQL schema and tuned search and listing queries with indexing and query optimisation.",
    ],
    stack: ["React", "Next.js", "Node.js", "Sendcloud", "MyParcel", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Local Flower",
    url: "https://localflower.ca",
    description: "Flowers and gifts from independent local shops, with address-based shop discovery and same-day delivery.",
    tags: ["E-commerce", "Marketplace"],
    images: ["/projects/localflower-1.webp", "/projects/localflower-2.webp"],
    role: "Full-stack Engineer",
    contributions: [
      "Built shop discovery by delivery address using Google APIs.",
      "Implemented product catalogue, cart and checkout for independent flower shops.",
      "Built same-day delivery scheduling and order management for shops.",
      "Integrated payments and order notifications.",
      "Built the backend transaction flow (orders, payments and shop payouts) as microservices with a Domain-Driven Design structure, using Express.js, Redis and BullMQ for async jobs.",
      "Designed the PostgreSQL schema and tuned search and listing queries with indexing and query optimisation.",
    ],
    stack: ["React", "Next.js", "Node.js", "Google APIs", "Stripe", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Elements4Life",
    url: "https://elements4life.com.au/",
    description: "Functional training gym across three Canberra and NSW locations — memberships, trial and tour bookings, and an online shop.",
    tags: ["Fitness", "Bookings", "E-commerce"],
    images: ["/projects/elements4life-1.webp", "/projects/elements4life-2.webp"],
    role: "Full-stack Engineer",
    contributions: [
      "Built the website for a gym with three locations, with pages per location, class timetables, and trial and tour bookings.",
      "Modelled pages and content in Strapi so the team can manage the site without developers.",
      "Implemented membership billing with Stripe subscriptions, including webhooks for subscription and payment status.",
      "Designed the DynamoDB data model for members, subscriptions and referrals.",
      "Built the affiliate flow: referral links, attribution and tracking of referred sign-ups.",
    ],
    stack: ["React", "Next.js", "Strapi", "DynamoDB", "Stripe"],
  },
  {
    name: "Journey Horizon",
    url: "https://www.journeyh.io",
    description: "Company website for a marketplace, AI and custom software studio — service pages, portfolio showcase and multi-language content.",
    tags: ["Company site", "Portfolio", "i18n"],
    images: ["/projects/journeyhorizon-1.webp", "/projects/journeyhorizon-2.webp"],
    role: "Frontend Engineer",
    contributions: [
      "Built the company website: service pages, portfolio showcase and contact flows.",
      "Implemented multi-language content and SEO-friendly pages.",
      "Modelled pages and case studies in Strapi so non-developers can publish content.",
    ],
    stack: ["Next.js", "TypeScript", "Strapi", "i18n"],
  },
  {
    name: "Eventorss",
    url: "https://eventorss.com",
    description: "Event marketplace to discover and book food, drinks, entertainment, rentals and decor from local vendors, with a cart that plans the whole event at once.",
    tags: ["Marketplace", "Booking", "E-commerce"],
    images: ["/projects/eventorss-1.webp", "/projects/eventorss-2.webp"],
    role: "Full-stack Engineer",
    contributions: [
      "Built the event marketplace to browse food, drinks, entertainment, rentals and decor vendors.",
      "Implemented service pages with pricing, quantities and processing fees.",
      "Built the event cart so customers can book several vendors for one event at once.",
      "Added search and category navigation across services and vendors.",
      "Built the backend transaction flow (multi-vendor bookings, payments and vendor payouts) as microservices with a Domain-Driven Design structure, using Express.js, Redis and BullMQ for async jobs.",
      "Designed the PostgreSQL schema and tuned search and listing queries with indexing and query optimisation.",
    ],
    stack: ["React", "Next.js", "Node.js", "Stripe", "Express.js", "PostgreSQL", "Microservices", "DDD", "Redis", "BullMQ"],
  },
  {
    name: "Mogul",
    url: "https://www.mogul.sg",
    description: "Singapore property search and discovery platform with an interactive, clustered listings map.",
    tags: ["Real estate", "Next.js", "Maps"],
    images: ["/projects/mogul-1.webp", "/projects/mogul-2.webp"],
    role: "Software Engineer",
    contributions: [
      "Built an interactive property map with dynamic markers, clustering and two-way sync with listings.",
      "Implemented RTK Query for caching, request deduplication, invalidation and server-state sync.",
      "Improved Core Web Vitals (LCP, INP, CLS) with code splitting, lazy loading and fewer re-renders.",
      "Contributed to backend features and REST APIs for property search and data sync.",
      "Wrote unit and integration tests with Vitest, reusable test utilities and API mocking.",
      "Worked with PostgreSQL on property search, optimising slow queries and adding indexes for listing and map lookups.",
    ],
    stack: ["React", "Next.js", "TypeScript", "PostgreSQL", "Redux Toolkit", "RTK Query", "TailwindCSS", "Vitest"],
  },
];

export const moreProjects: { name: string; url: string }[] = [
  { name: "Loop Costumes", url: "https://loopcostumes.com" },
  { name: "Hubista", url: "https://www.hubista.se" },
  { name: "Trousso", url: "https://www.trousso.co" },
  { name: "Amphy", url: "https://www.amphy.com" },
  { name: "Droploop", url: "https://droploop.com.au" },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "RTK Query", "TailwindCSS", "SCSS", "shadcn/ui", "MUI"],
  },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Microservices", "DDD", "PostgreSQL", "Query optimisation", "Redis", "BullMQ"] },
  { group: "Cloud & DevOps", items: ["AWS (EC2, ECS, Lambda, S3, DynamoDB, SES)", "Docker", "CircleCI", "GitHub Actions", "Firebase"] },
  { group: "Testing", items: ["Vitest", "Playwright", "Integration testing", "API mocking"] },
  { group: "Integrations", items: ["Stripe", "PayPal", "Twilio", "Google APIs", "Shippo", "Sendcloud", "Strapi CMS"] },
];
