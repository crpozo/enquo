/* Services — single source of truth for the Design / Build / Run model.
   Used by /services (full page) and the home page (How We Work + What We Do).
   Copy aligned to the Enquo commercial deck + frame: one continuous
   execution lifecycle, fourteen capabilities, five enablers, one accountability. */

export type ServiceCard = {
  title: string;
  outcome: string;
  triggers: string[];
};

/** Optional real media for a stage hero banner. Drop a file in
 *  /public/services (e.g. design.jpg or build.mp4) and point `src` at it
 *  ("services/design.jpg"); leave undefined to use the generated visual. */
export type StageMedia = { type: "image" | "video"; src: string };

export type Stage = {
  num: string;
  tag: "Design" | "Build" | "Run";
  statement: string;
  /** One-line promise on the services page operating model. */
  promise: string;
  /** Supporting copy for the stage section on /services. */
  copy: string;
  /** What the phase leaves behind. */
  phaseOutcome: string;
  metric: string;
  /** Structured metric for the stage banner: big value + supporting label. */
  metricValue: string;
  metricLabel: string;
  /** Swap-in banner media; falls back to generated brand art when absent. */
  media?: StageMedia;
  cards: ServiceCard[];
  /** URL segment of the stage's own page: /services/<slug>. */
  slug: string;
  /** Copy for the stage's own page (client revision 1). */
  detail: StageDetail;
};

export type StageDetail = {
  /** Hero paragraph under the statement. */
  lead: string;
  aboutTitle: string;
  about: string[];
  /** "How this helps your business". */
  benefits: string[];
  capabilitiesIntro: string;
  platformsCopy: string;
  /** Closing invitation into the next stage of the cycle. */
  next: { slug: string; question: string; copy: string; cta: string };
  /** Background video for the hero ("videos/services/design.mp4"). Its first
   *  frame sits beside it as a .webp and is used as the poster. */
  video?: string;
};

/** Discover — the optional entry phase before the lifecycle (deck p.12).
 *  Not a stage with practices; it produces the case for everything after. */
export const DISCOVER = {
  num: "01",
  tag: "Discover",
  statement: "Find where the value is and define the path forward.",
  promise: "Find the right starting point.",
  phaseOutcomes: ["Decision-grade roadmap", "90-day plan", "Investment thesis"],
  copy:
    "We work with leadership and technical teams to understand your business and technology environment, identify where the most value can be created, and define the path forward.",
  description:
    "We work with leadership and technical teams to understand the current environment, identify the right opportunities, and determine what comes next.",
  outcome: "A decision-grade roadmap, a 90-day plan, and an investment thesis.",
  media: "img/how/discover.webp",
};

export const STAGES: Stage[] = [
  {
    num: "02",
    tag: "Design",
    slug: "design",
    detail: {
      video: "videos/services/design.mp4",
      lead:
        "We translate business priorities into the strategy, processes, and architecture needed to move into execution. By bringing business and technology together early, we help teams make informed decisions and establish a clear direction for what comes next.",
      aboutTitle: "A clearer direction for better decisions.",
      about: [
        "Technology initiatives work best when business priorities, processes, and technical decisions move in the same direction.",
        "Our Design capabilities help businesses understand where they are, identify what needs to change, and define a practical path forward.",
      ],
      benefits: [
        "Align leadership and technical teams around shared priorities.",
        "Make technology investments with a clearer understanding of business needs.",
        "Understand how business capabilities, processes, and systems fit together.",
        "Identify opportunities to improve how work flows across the organization.",
        "Turn transformation priorities into a roadmap teams can execute.",
      ],
      capabilitiesIntro:
        "We bring together five capabilities to help businesses define the right direction before moving into execution.",
      platformsCopy:
        "We work with established technology platforms and tools to support the analysis, architecture, and planning behind business transformation.",
      next: {
        slug: "build",
        question: "Ready to move from direction to execution?",
        copy: "Once the direction is clear, the next step is bringing it to life. Explore how Enquo builds and integrates the technology businesses need.",
        cta: "Explore Build",
      },
    },
    statement: "Design with production in mind from the start.",
    promise: "Turn priorities into a production-ready plan.",
    copy:
      "We translate business priorities into the strategy, processes, and architecture needed to move into execution, with production considered from the start.",
    phaseOutcome: "Production-ready direction and architecture designed to move into execution.",
    metric: "Average delivery confidence improves 3.4× post-design phase",
    metricValue: "3.4×",
    metricLabel: "Average delivery confidence improvement post-design phase.",
    media: { type: "image", src: "img/services/design.webp" },
    cards: [
      {
        title: "Strategic Advisory",
        outcome:
          "A clear, executable direction that aligns leadership and technical teams.",
        triggers: [
          "Leadership disagrees on the roadmap",
          "New tech investment with unclear ROI",
          "Org-wide transformation kickoff",
        ],
      },
      {
        title: "Business Architecture",
        outcome:
          "Capabilities, processes, and ownership mapped so technology decisions follow the business.",
        triggers: [
          "Business and IT describe the same operation differently",
          "Investments are approved without a capability map",
          "Reorganisation or merger changes who owns what",
        ],
      },
      {
        title: "Enterprise Architecture",
        outcome: "A production-ready architecture designed to reduce rework and support execution.",
        triggers: [
          "Past systems had to be rebuilt within 18 months",
          "Multiple vendors propose conflicting approaches",
          "New platform spans more than 3 integrations",
        ],
      },
      {
        title: "Process Intelligence",
        outcome:
          "A factual picture of how work actually flows — and where it breaks.",
        triggers: [
          "Nobody can describe the end-to-end process",
          "Handoffs disappear into inboxes and spreadsheets",
          "Automation candidates are chosen by anecdote",
        ],
      },
      {
        title: "Transformation Strategy",
        outcome:
          "A sequenced roadmap leadership can fund and teams can execute.",
        triggers: [
          "Transformation stalled after the kickoff deck",
          "Competing priorities with no sequencing logic",
          "Investment case can't survive a CFO review",
        ],
      },
    ],
  },
  {
    num: "03",
    tag: "Build",
    slug: "build",
    detail: {
      video: "videos/services/build.mp4",
      lead:
        "Our engineers, data scientists, and SREs work together to build and integrate the applications, data systems, automation, and AI businesses need. We consider how technology will work in production from the very beginning.",
      aboutTitle: "Technology built around real business needs.",
      about: [
        "Building technology is about more than getting a solution up and running. It needs to connect with existing systems, support the way people work, and adapt as the business evolves.",
        "Our Build capabilities bring together engineering, data, and automation to turn business needs into working technology.",
      ],
      benefits: [
        "Connect information across applications and systems.",
        "Reduce manual work through more consistent workflows.",
        "Develop applications that support the way your business operates.",
        "Build technology that can adapt as business needs grow.",
        "Bring AI initiatives closer to real business operations.",
      ],
      capabilitiesIntro: "We combine engineering and technology expertise across five capabilities.",
      platformsCopy:
        "We work with technologies and platforms across application development, data engineering, integration, cloud infrastructure, automation, and AI.",
      next: {
        slug: "run",
        question: "Built and ready for what comes next?",
        copy: "Once technology is in production, it needs ongoing attention. Explore how Enquo operates, supports, and improves the systems businesses depend on.",
        cta: "Explore Run",
      },
    },
    statement: "Build with operators involved from day one.",
    promise: "Bring the right technical teams together to deliver.",
    copy:
      "Engineers, data scientists, and SREs work together from day one. Together, they build and integrate the applications, data systems, automation, and AI your business needs.",
    phaseOutcome: "Production-ready systems built with operation in mind from day one.",
    metric: "Production incidents reduced 62% vs. prior delivery teams",
    metricValue: "62%",
    metricLabel: "Production incidents vs. prior delivery teams.",
    media: { type: "image", src: "img/services/build.webp" },
    cards: [
      {
        title: "Data & Integration Engineering",
        outcome:
          "A unified, trustworthy data backbone where information flows consistently.",
        triggers: [
          "Reports don't match between systems",
          "Manual exports between systems are a daily ritual",
          "Acquisition or merger requires consolidation",
        ],
      },
      {
        title: "Application Development",
        outcome:
          "Software built for production by the team that will operate it.",
        triggers: [
          "Critical workflows still live in spreadsheets",
          "Off-the-shelf tools can't carry the core process",
          "Previous builds arrived without owners",
        ],
      },
      {
        title: "Automation & Orchestration",
        outcome:
          "Faster, more consistent operations with full audit traceability.",
        triggers: [
          "Same workflow executed differently by different people",
          "Audit findings cite manual steps",
          "Volume growth is outpacing headcount",
        ],
      },
      {
        title: "Platform Engineering & DevOps",
        outcome: "Platforms designed to remain stable well beyond go-live.",
        triggers: [
          "Last platform required hotfixes in week one",
          "On-call rotation is unsustainable",
          "Scale-up event is on the roadmap",
        ],
      },
      {
        title: "AI Enablement",
        outcome:
          "AI capabilities grounded in your data and governed from day one.",
        triggers: [
          "AI pilots never reach production",
          "Models lack the connected context to be useful",
          "Compliance blocks every AI initiative at review",
        ],
      },
    ],
  },
  {
    num: "04",
    tag: "Run",
    slug: "run",
    detail: {
      video: "videos/services/run.mp4",
      lead:
        "Enquo stays accountable after go-live, operating and improving the systems the business depends on. From managed services to reliability engineering and data governance, we help technology remain reliable, measurable, and supported over time.",
      aboutTitle: "Technology needs to keep delivering.",
      about: [
        "Going live is an important milestone, but it is not the end of the work. Systems need to be monitored, maintained, and improved as business demands change.",
        "Our Run capabilities help businesses maintain reliable operations, make better use of their data, and keep their technology performing over time.",
      ],
      benefits: [
        "Keep critical applications and infrastructure reliable and available.",
        "Give teams access to consistent, trustworthy information.",
        "Improve visibility into system performance and operational health.",
        "Identify and address issues that could affect business operations.",
        "Keep data and AI capabilities monitored, governed, and improving over time.",
      ],
      capabilitiesIntro:
        "We bring together five capabilities to support the ongoing performance and reliability of business technology.",
      platformsCopy:
        "We work with technologies that support monitoring, analytics, service management, data governance, and the ongoing operation of business systems.",
      next: {
        slug: "design",
        question: "What's next for your technology?",
        copy: "Technology evolves, and business priorities change with it. When it's time to rethink your direction, Enquo can help you define the next steps.",
        cta: "Explore Design",
      },
    },
    statement: "Stay accountable for what happens in production.",
    promise: "Keep systems reliable, supported, and improving.",
    copy:
      "Enquo stays accountable after go-live, operating and improving the systems the business depends on.",
    phaseOutcome: "Systems that remain reliable, measurable, and supported in production.",
    metric: "Mean time to recovery cut by 71% under our ownership",
    metricValue: "71%",
    metricLabel: "Mean time to recovery under our ownership.",
    media: { type: "image", src: "img/services/run.webp" },
    cards: [
      {
        title: "Managed Services",
        outcome:
          "An accountable team that keeps applications, infrastructure, and quality healthy day to day (AMS · IMS · QMS).",
        triggers: [
          "Internal team can't sustain after-hours coverage",
          "Vendors point fingers when incidents happen",
          "Cost of downtime exceeds cost of operations",
        ],
      },
      {
        title: "Analytics & Executive Intelligence",
        outcome: "Decision-grade dashboards leadership can rely on.",
        triggers: [
          "Board reviews are blocked on data reconciliation",
          "Numbers in the deck don't match the system",
          "Each team brings its own version of the truth",
        ],
      },
      {
        title: "Reliability Engineering",
        outcome:
          "Operational resilience engineered in, not patched in after an incident.",
        triggers: [
          "Regression bugs hit production",
          "Recovery depends on the one engineer who remembers",
          "Peak events are scheduled; confidence isn't",
        ],
      },
      {
        title: "AI Operations & Optimization",
        outcome:
          "Models monitored, governed, and improving in production — with humans in the loop.",
        triggers: [
          "Nobody watches the model after launch",
          "Drift erodes accuracy quarter over quarter",
          "Automated decisions lack confidence thresholds",
        ],
      },
      {
        title: "Data Trust & KPI Governance",
        outcome:
          "Definitions, lineage, and SLAs everyone agrees on — data everyone trusts.",
        triggers: [
          "Same KPI calculated 3 ways across the company",
          "Audit asks how a metric is derived",
          "Decisions get reversed when the data is questioned",
        ],
      },
    ],
  },
];

/** Foundational enablers (deck p.7) — present across every stage. */
export type Enabler = { title: string; desc: string };

export const ENABLERS: Enabler[] = [
  { title: "Security & Compliance", desc: "Audit-ready from week one." },
  { title: "Cloud", desc: "Agnostic. We build in yours." },
  { title: "Change Management", desc: "Adoption, measured." },
  { title: "FinOps", desc: "Cost tracked like uptime." },
  { title: "AI & Data Excellence", desc: "Trustworthy at scale." },
];

/** Total practices across all stages (Design 5 + Build 5 + Run 5 = 15). */
export const SERVICE_COUNT = STAGES.reduce((n, s) => n + s.cards.length, 0);

/** Cumulative card index where each stage begins — lets the page tint cards
 *  (orange · rosado · turquesa) on a single running sequence across stages. */
export const STAGE_OFFSETS: number[] = STAGES.reduce<number[]>((acc, _s, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + STAGES[i - 1].cards.length);
  return acc;
}, []);

/** Real problems rarely map to one practice — these show common combinations. */
export type ServiceCombo = { problem: string; combo: string };

export const SERVICE_COMBOS: ServiceCombo[] = [
  {
    problem: "Our reporting is slow and our KPIs do not match.",
    combo: "Data & Integration Engineering + Analytics & Executive Intelligence + Data Trust & KPI Governance",
  },
  {
    problem: "Our platform is live, but it is becoming harder to support.",
    combo: "Managed Services + Reliability Engineering + Platform Engineering & DevOps",
  },
  {
    problem: "We need to modernize a critical process without disrupting operations.",
    combo: "Enterprise Architecture + Automation & Orchestration + Data & Integration Engineering",
  },
];
