/* Case studies — single source of truth for /case-studies and /case-studies/:slug.
   Three collegiate-athletics engagements (Sports & Media) and three Oil & Gas
   engagements (client revision 1). New cases slot into the same shape. */

export type Step = string;
export type Bullet = { label: string; text: string };
/** `spoken` reads a before → after value aloud (the arrow is hidden from screen readers). */
export type Metric = { value: string; label: string; spoken?: string };

export type CaseStudy = {
  slug: string;
  num: string;
  industry: string;
  client: string;
  /** Practice area shown under the client name on the hero. */
  category: string;
  /** Headline metric, e.g. "7 days → under 1 hour". */
  metric: string;
  /** Short metric for cards. */
  metricShort: string;
  headline: string;
  cardHeadline: string;
  intro: string;
  capabilities: string[];
  /** Card metadata line. */
  tags: string[];
  /** Photo (video slot later). */
  image: string;
  challenge: { title: string; bullets: Bullet[] };
  flow: Step[];
  approach: { title: string; text: string };
  before: Step[];
  after: Step[];
  impact: Metric[];
  delivered: Bullet[];
  technologies: string[];
  businessImpact: { title: string; text: string };
  /** Photo that closes the case, beside the business impact. */
  closingImage: string;
  closingAlt: string;
};

/**
 * Case photos with a straight vertical cut baked into the picture (the
 * player's body ends abruptly), as a share of the width from the left edge.
 * The image frames slide the photo left by this much so the cut sits flush
 * on the frame's edge instead of floating inside the card.
 */
const IMAGE_CUT: Record<string, string> = {
  // The current photos (athletes / basket / stadium) have no baked-in cut.
};
export const imageCut = (image: string): string | undefined => IMAGE_CUT[image];

export const CASES: CaseStudy[] = [
  {
    slug: "executive-intelligence",
    num: "01",
    industry: "Sports & Media",
    client: "U.S. collegiate athletics governing body",
    category: "Executive Intelligence",
    metric: "7 days → under 1 hour",
    metricShort: "7 days → under 1 hour",
    headline: "Executive reporting rebuilt around one trusted view.",
    cardHeadline: "Executive reporting built around one trusted view.",
    intro:
      "The premier governing body for U.S. collegiate athletics needed a faster, more reliable way to turn fragmented data and inconsistent KPIs into executive reporting. Enquo built a governed intelligence platform that gave leadership real-time visibility from a trusted data foundation.",
    capabilities: ["Data Engineering", "KPI Governance", "Executive Reporting", "Analytics"],
    tags: ["Data Engineering", "Analytics", "KPI Governance"],
    image: "img/cases/athletes.jpg",
    challenge: {
      title: "Reporting took a week. The data behind it was fragmented.",
      bullets: [
        { label: "Fragmented data", text: "Critical information was spread across disconnected sources." },
        { label: "Inconsistent KPIs", text: "Teams were working with different definitions of key metrics." },
        { label: "Manual reporting", text: "KPI validation and reporting preparation slowed access to executive information." },
      ],
    },
    flow: ["Disconnected data", "Manual KPI validation", "Inconsistent reporting", "7 days to executive visibility"],
    approach: {
      title: "A governed foundation for executive reporting.",
      text: "Enquo unified the underlying data, established consistent KPIs, and built an executive reporting layer that made trusted information available in real time.",
    },
    before: ["Disconnected data", "Manual KPI validation", "Inconsistent metrics", "Delayed executive decisions"],
    after: ["Unified data", "Consistent KPIs", "Real-time executive visibility", "Faster decision-making"],
    impact: [
      { value: "7 days → <1 hour", label: "Executive reporting time", spoken: "7 days to less than 1 hour" },
      { value: "90%", label: "Reduction in reporting time" },
      { value: "$420K", label: "Annual productivity savings" },
      { value: "1", label: "Trusted KPI framework" },
    ],
    delivered: [
      { label: "KPI Governance", text: "Established a consistent framework for executive metrics." },
      { label: "Data Engineering", text: "Unified the data foundation behind reporting." },
      { label: "Executive Reporting & Analytics", text: "Created the reporting experience that gave leadership real-time visibility." },
    ],
    technologies: ["Snowflake", "dbt", "Streamlit", "Azure DevOps"],
    businessImpact: {
      title: "Trusted information became available when decisions were being made.",
      text: "Leadership gained a consistent view of performance without waiting days for data reconciliation and reporting preparation.",
    },
    closingImage: "img/cases/executive-intelligence-closing.webp",
    closingAlt: "Business professionals in suits at the starting line of a stadium running track.",
  },
  {
    slug: "executive-reporting",
    num: "02",
    industry: "Sports & Media",
    client: "U.S. collegiate athletics governing body",
    category: "Executive Reporting",
    metric: "65% less reporting preparation time",
    metricShort: "65% less reporting prep time",
    headline: "One trusted executive view across the organization.",
    cardHeadline: "One trusted view of executive KPIs.",
    intro:
      "The premier governing body for U.S. collegiate athletics needed to standardize executive KPIs across inconsistent data sources and reduce the manual work required to prepare reporting. Enquo created a unified reporting foundation built around consistent metrics and a single source of truth.",
    capabilities: ["KPI Governance", "Data Engineering", "Executive Reporting", "Analytics"],
    tags: ["Data Engineering", "Analytics", "KPI Governance"],
    image: "img/cases/basket.jpg",
    challenge: {
      title: "Executive reporting depended on manual reconciliation.",
      bullets: [
        { label: "Inconsistent data", text: "Reporting relied on information that was not aligned across sources." },
        { label: "Manual reconciliation", text: "Teams had to reconcile information before it could be used confidently." },
        { label: "Delayed reporting", text: "Preparing executive reporting took between five and seven days." },
      ],
    },
    flow: ["Inconsistent data", "Manual reconciliation", "Reporting preparation", "5–7 days to deliver"],
    approach: {
      title: "Standardized KPIs built on a single source of truth.",
      text: "Enquo established a consistent foundation for executive KPIs, bringing data and reporting together to reduce reconciliation work and give leadership faster access to trusted information.",
    },
    before: ["Inconsistent data", "Manual reconciliation", "5–7 day reporting cycle", "Delayed visibility"],
    after: ["Single source of truth", "Standardized executive KPIs", "Real-time visibility", "Faster decisions"],
    impact: [
      { value: "65%", label: "Reduction in reporting preparation time" },
      { value: "5–7 days → <2 days", label: "Reporting preparation", spoken: "5 to 7 days to less than 2 days" },
      { value: "$420K", label: "Annual productivity savings" },
      { value: "1", label: "Trusted source for executive KPIs" },
    ],
    delivered: [
      { label: "KPI Governance", text: "Standardized the metrics used for executive reporting." },
      { label: "Data Engineering", text: "Created the data foundation behind a single trusted source." },
      { label: "Executive Reporting & Analytics", text: "Made consistent information available to leadership with less preparation." },
    ],
    technologies: ["Snowflake", "dbt", "Streamlit", "Azure DevOps"],
    businessImpact: {
      title: "Less time preparing reports. Faster access to the information behind decisions.",
      text: "A standardized KPI foundation reduced reporting preparation and gave leadership a consistent view of performance.",
    },
    closingImage: "img/cases/executive-reporting-closing.webp",
    closingAlt: "A professional with a laptop overseeing operations in a data control room.",
  },
  {
    slug: "host-bidding",
    num: "03",
    industry: "Sports & Media",
    client: "U.S. collegiate athletics governing body",
    category: "Process Automation",
    metric: "70% less manual processing",
    metricShort: "70% less manual processing",
    headline: "Championship host bidding, digitized end to end.",
    cardHeadline: "Championship host bidding, digitized end to end.",
    intro:
      "The premier governing body for U.S. collegiate athletics needed to modernize a bid lifecycle that depended on legacy systems, spreadsheets, email chains, and fragmented workflows. Enquo built a unified digital portal that brought the process, data, and approvals into one governed environment.",
    capabilities: ["Process Automation", "Application Development", "Data Integration", "Enterprise Integration"],
    tags: ["Process Automation", "Data Integration", "Application Development"],
    image: "img/cases/stadium.jpg",
    challenge: {
      title: "A critical process was spread across systems, spreadsheets, and email.",
      bullets: [
        { label: "Legacy systems", text: "Existing technology made the bidding lifecycle difficult to manage as one connected process." },
        { label: "Manual processing", text: "Spreadsheets, email chains, and fragmented workflows carried significant parts of the work." },
        { label: "Delayed approvals", text: "Disconnected processes slowed progress through the bid lifecycle." },
      ],
    },
    flow: ["Legacy systems", "Spreadsheets + email chains", "Fragmented workflows", "Delayed approvals"],
    approach: {
      title: "One digital portal for the full bid lifecycle.",
      text: "Enquo digitized host bid management through a centralized portal, connecting data and workflows while automating key steps across the process. The new environment gave teams real-time visibility into a governed and transparent bid lifecycle.",
    },
    before: ["Legacy systems", "Manual processing", "Fragmented workflows", "Delayed approvals"],
    after: ["Unified digital portal", "Centralized data", "Automated workflows", "Real-time visibility"],
    impact: [
      { value: "70%", label: "Reduction in manual processing" },
      { value: "2–3 FTE", label: "Equivalent productivity capacity unlocked" },
      { value: "100%", label: "Governed and transparent bid management" },
    ],
    delivered: [
      { label: "Digital Strategy & Solution Architecture", text: "Defined the foundation for the modernized bid lifecycle." },
      { label: "BPM Platform Implementation", text: "Implemented the digital workflow environment in Pega." },
      { label: "Data Integration", text: "Connected data for reporting and analytics." },
      { label: "Enterprise Integration & API Development", text: "Connected the portal with the systems required across the process." },
    ],
    technologies: ["Pega", "Azure", "Snowflake", "Domo"],
    businessImpact: {
      title: "A fragmented process became a connected, transparent digital workflow.",
      text: "Teams gained one environment for managing bids end to end, with less manual processing and greater visibility across the lifecycle.",
    },
    closingImage: "img/cases/host-bidding-closing.webp",
    closingAlt: "Fans cheering for their team in the stands of a packed stadium.",
  },
  {
    slug: "production-monitoring",
    num: "04",
    industry: "Energy, Oil & Gas",
    client: "Latin American integrated energy company",
    category: "Operational Intelligence",
    metric: "Live production monitoring",
    metricShort: "Live production monitoring",
    headline: "Production monitoring rebuilt without touching the OT network.",
    cardHeadline: "Production monitoring rebuilt without touching the OT network.",
    intro: "One of Latin America's largest integrated energy companies was already measuring its production continuously, well by well, but none of that information could leave the plant. Security policy kept it there, which meant engineers rebuilt the same report by hand every morning while the current numbers sat behind a boundary nobody was willing to open. Enquo built a production platform that reads from the historian in one direction only, so operations finally got a live view the security team could sign off on.",
    capabilities: ["Data Engineering", "OT/IT Integration & Architecture", "BI & Reporting", "Managed Services"],
    tags: ["Data Engineering", "OT/IT Integration & Architecture", "BI & Reporting"],
    image: "img/cases/production-monitoring.webp",
    challenge: {
      title: "Getting the numbers out of the plant was the part nobody had solved.",
      bullets: [
        { label: "Isolated production data", text: "SCADA, the historian and the field sheets each held part of the picture, and nothing ever brought them together." },
        { label: "Manual daily reports", text: "Engineers rebuilt the same report by hand every morning before anyone could look at it." },
        { label: "Analytics blocked by security", text: "BI tools and dashboards kept getting stopped at approval, because moving the information meant opening the OT network." },
      ],
    },
    flow: ["Isolated sources", "Manual daily reports", "Blocked analytics", "Decisions made on yesterday's numbers"],
    approach: {
      title: "A platform the security team could approve.",
      text: "Enquo designed a connection that reads from the historian and never writes back to it, keeping the OT network segmented under ISA-95 and IEC 62443. Everything lands in a single time-series model where the engineering calculations run on their own, and what each person sees depends on the role they hold and the classification level of what they're looking at. The stack mixes open source and proprietary components, chosen case by case against how sensitive each piece of information is.",
    },
    before: ["Isolated production data", "Reports rebuilt by hand", "Analytics blocked by security", "Wells without telemetry untracked"],
    after: ["One governed production view", "Self-service reporting on demand", "Secure for OT by design", "Every access and query audited"],
    impact: [
      { value: "Live", label: "Operational monitoring across fields and wells" },
      { value: "1", label: "Unified production model" },
      { value: "100%", label: "Traceability on every access and query" },
      { value: "By role", label: "Granular access control" },
    ],
    delivered: [
      { label: "Data Engineering", text: "Built the ingestion path, the unified time-series model and the derived engineering calculations behind the operational view." },
      { label: "OT/IT Integration & Architecture", text: "Designed the read-only, segmented connection to the historian under ISA-95 and IEC 62443, along with a mobile form for the wells that have no telemetry." },
      { label: "BI, Reporting & Managed Services", text: "Created the live monitoring view and the self-service exports, and continues to run the platform day to day." },
    ],
    technologies: ["TimescaleDB", "Apache NiFi", "Apache Superset", "Grafana"],
    businessImpact: {
      title: "The morning report is already there when the shift starts.",
      text: "Operations now watches fields, wells and surface facilities as they run, and engineers pull their own exports to PDF or Excel without opening a ticket with IT. None of that required loosening the security posture, because the plant network was never opened and every access and query stays on record.",
    },
    closingImage: "img/cases/production-monitoring-closing.webp",
    closingAlt: "An operator at a control desk watching plant diagrams on three monitors, with the refinery visible through the window.",
  },
  {
    slug: "construction-traceability",
    num: "05",
    industry: "Energy, Oil & Gas",
    client: "Latin American integrated energy company",
    category: "Project Traceability",
    metric: "5 sources → 1 record",
    metricShort: "5 sources → 1 record",
    headline: "Planning, permits and construction connected end to end.",
    cardHeadline: "Planning, permits and construction connected end to end.",
    intro: "At one of Latin America's largest integrated energy companies, a well construction project runs for months, from the first plan all the way to the day the asset is handed over to operations, and along that stretch it left a trail in a different system at every step. Enquo built a single digital record per project, so that each location, permit and deliverable shares one identity and the history of the work stays somewhere anyone can see it.",
    capabilities: ["Solution Architecture", "GIS + Engineering Integration", "Data Governance & Quality", "Workflow & Analytics"],
    tags: ["Solution Architecture", "GIS + Engineering Integration", "Data Governance & Quality"],
    image: "img/cases/construction-traceability.webp",
    challenge: {
      title: "Nobody could walk a project backwards.",
      bullets: [
        { label: "Scattered sources and files", text: "Petrel, Excel, Power BI, ArcGIS Pro and CAD each held a piece of the project, with nothing linking them to each other." },
        { label: "Manual follow-up", text: "Reconstructing the state of a project meant calling whichever specialist happened to remember it." },
        { label: "No end-to-end traceability", text: "Nothing connected the planning stage to the moment the asset finally went into operation." },
      ],
    },
    flow: ["Scattered files", "Manual follow-up", "No continuous view", "Project status rebuilt from memory"],
    approach: {
      title: "One record that carries the project from the first plan to handover.",
      text: "Enquo brought design, staking, permits, progress and handover into a single record per project. Every location, permit and deliverable inherits the same identity, and each approval captures who signed it and when. Progress then shows up on the map and in Power BI as the work moves, rather than being assembled afterwards by whoever gets asked.",
    },
    before: ["Information split across five systems", "Status rebuilt by asking specialists", "No continuous view from plan to operation", "Changes without owner or evidence"],
    after: ["One digital record per project", "Shared view of status and progress", "Design, permits and construction connected", "Every change with owner, date and evidence"],
    impact: [
      { value: "1", label: "Digital record per project" },
      { value: "Visible", label: "Status and progress on a shared view" },
      { value: "Traceable", label: "Owner, date and evidence on every change" },
      { value: "End to end", label: "From well plan to handover" },
    ],
    delivered: [
      { label: "Solution Architecture", text: "Defined the project record, the identity every element shares, and the four stages it moves through: plan, stake out, authorize and build." },
      { label: "GIS + Engineering Integration", text: "Connected design, field survey and geographic information so that adjustments made in the field travel back into the plan." },
      { label: "Data Governance, Workflow & Analytics", text: "Built the approval flow that captures responsibility and evidence, along with the map and Power BI views that publish progress as it happens." },
    ],
    technologies: ["Petrel + CAD", "ArcGIS Pro / Field Maps", "Dataverse / Power Automate", "Microsoft Fabric / Power BI"],
    businessImpact: {
      title: "Nobody has to ask where a project stands.",
      text: "Teams open the record and see where each site is, together with the permits, approvals and changes that got it there. Specialists stay on their own work instead of spending their time rebuilding a history for somebody else.",
    },
    closingImage: "img/cases/construction-traceability-closing.webp",
    closingAlt: "A field engineer in orange coveralls and a hard hat reading a long printed plan that unrolls along the road to a well site.",
  },
  {
    slug: "asset-sync",
    num: "06",
    industry: "Energy, Oil & Gas",
    client: "Latin American integrated energy company",
    category: "Asset Data Governance",
    metric: "2 records → 1 ID",
    metricShort: "2 records → 1 ID",
    headline: "SAP and GIS describing the same asset the same way.",
    cardHeadline: "SAP and GIS describing the same asset the same way.",
    intro: "At one of Latin America's largest integrated energy companies, the same well lived in two places at once, as a technical record in SAP and as a geographic object in GIS, both correct in their own terms and each holding attributes the other one didn't. Enquo defined a single identity per asset and set the rules for which system governs which attribute, so that only validated changes get published and work orders reach the field with the location attached.",
    capabilities: ["Solution Architecture", "SAP + GIS Integration", "Data Governance & Quality", "Managed Services"],
    tags: ["Solution Architecture", "SAP + GIS Integration", "Data Governance & Quality"],
    image: "img/cases/asset-sync.webp",
    challenge: {
      title: "The same well existed twice, and both versions were right.",
      bullets: [
        { label: "Isolated asset records", text: "SAP and GIS kept different attributes for the same asset, with no agreement on which one prevailed." },
        { label: "Manual reconciliation", text: "Teams compared the two registers one asset at a time, with the well identifier as the only common thread." },
        { label: "Work orders without location", text: "Maintenance and field crews worked from separate or outdated information, sometimes with no location at all." },
      ],
    },
    flow: ["Isolated records", "Manual reconciliation", "Work orders without location", "Crews arriving without context"],
    approach: {
      title: "One identity per asset, and a clear rule for who governs what.",
      text: "Enquo defined the common identifier and assigned each attribute to the system that governs it. APIs and events keep creations, changes and status aligned across SAP and GIS, while master data management catches duplicates and incomplete records before they spread any further. The lakehouse holds on to every version of what changed and who changed it.",
    },
    before: ["The same asset described two ways", "Records reconciled by hand", "Changes published without validation", "Orders issued without location"],
    after: ["One identity per asset", "Controlled, automatic synchronization", "Only validated changes published, exceptions sent to review", "Orders carrying location and technical context"],
    impact: [
      { value: "1 ID", label: "Common per asset, SAP–GIS relationship governed" },
      { value: "Automatic", label: "Synchronization, validated changes only" },
      { value: "Traceable", label: "Origin, date and owner on every update" },
      { value: "Connected", label: "Orders linked to the map" },
    ],
    delivered: [
      { label: "Solution Architecture", text: "Defined the common identifier and established which system governs each attribute of the asset." },
      { label: "SAP + GIS Integration", text: "Built the APIs and events that keep creations, changes and status aligned across both registers." },
      { label: "Data Governance & Managed Services", text: "Implemented the rules that catch duplicates and send exceptions to review, published the consolidated view, and continues to run the synchronization." },
    ],
    technologies: ["SAP S/4HANA EAM", "SAP Integration Suite", "Informatica MDM", "ArcGIS Enterprise", "MS Fabric Lakehouse", "MS Power BI"],
    businessImpact: {
      title: "The crew arrives with the location and the technical context already in hand.",
      text: "Maintenance and field teams work from the same asset, with consistent information and KPIs across the organization. Each update carries its origin, its date and the person behind it, so the record still holds up months later when somebody goes back to check it.",
    },
    closingImage: "img/cases/asset-sync-closing.webp",
    closingAlt: "Two field workers walking from a pickup truck toward a wellhead on an open plain.",
  },
];

/**
 * Slugs published before revision 1 carried a client prefix
 * ("<client>-executive-intelligence"). Links shared back then still resolve:
 * a slug that ends in a current one maps to that case.
 */
export function getCaseBySlug(slug: string): CaseStudy | undefined {
  return CASES.find((c) => c.slug === slug) ?? CASES.find((c) => slug.endsWith("-" + c.slug));
}
