/* Insights — the listing on /insights and one article page per entry at
   /insights/:slug. To publish an article: give its entry a `body` (and
   optionally `image` / `video`); nothing else needs to change. */

const ART: Record<string, string> = {
  "Essay": "img/insights/essay.webp",
  "Field note": "img/insights/field-note.webp",
  "Brief": "img/insights/brief.webp",
};

/** Cover for an insight: its own photo, or the art of its category. */
export const insightArt = (ins: { image?: string; category: string }) =>
  import.meta.env.BASE_URL + (ins.image ?? ART[ins.category] ?? ART["Essay"]);

/** One block of an article body. */
export type InsightBlock = { type: "p" | "h2" | "quote"; text: string };

export type Insight = {
  num: string;
  /** URL segment: /insights/<slug>. */
  slug: string;
  category: "Field note" | "Essay" | "Brief";
  readTime: string;
  date: string;
  title: string;
  dek: string;
  /** Cover photo ("img/insights/<file>"); the category art stands in without one. */
  image?: string;
  /** Article video ("insights/<file>.mp4"), shown under the opening. */
  video?: string;
  /** Article text. Entries without one render the template with a notice
   *  that the text is pending (the client delivers the articles). */
  body?: InsightBlock[];
};

export const INSIGHTS: Insight[] = [
  {
    num: "01",
    slug: "the-handoff-is-the-bug",
    category: "Essay",
    readTime: "12 min",
    date: "May 2026",
    title: "The handoff is the bug.",
    dek: "Why critical systems should never be “delivered”, and what changes when the team that designs them owns the operations.",
  },
  {
    num: "02",
    slug: "reconciliation-as-a-leading-indicator",
    category: "Field note",
    readTime: "6 min",
    date: "Apr 2026",
    title: "Reconciliation as a leading indicator.",
    dek: "Three signals that your data foundation will fail an audit, and the architecture moves that fix them before the auditor arrives.",
  },
  {
    num: "03",
    slug: "what-we-measure-on-day-365",
    category: "Brief",
    readTime: "3 min",
    date: "Apr 2026",
    title: "What we measure on day 365.",
    dek: "Our KPIs for live engagements one year after go-live: incident rate, MTTR, board-grade reporting, and what we drop from the dashboard.",
  },
  {
    num: "04",
    slug: "single-source-of-truth",
    category: "Essay",
    readTime: "9 min",
    date: "Mar 2026",
    title: "Single source of truth, plural sources of opinion.",
    dek: "KPI governance is a political problem with a technical surface. A working playbook for getting Finance, Ops, and Product to agree on one number.",
  },
  {
    num: "05",
    slug: "ai-adoption-stops-at-the-operator",
    category: "Field note",
    readTime: "5 min",
    date: "Mar 2026",
    title: "AI adoption stops at the operator.",
    dek: "Why every AI rollout we’ve recovered failed the same way, and the operator-side instrumentation we install on day one.",
  },
  {
    num: "06",
    slug: "bci-is-closer-than-your-roadmap-thinks",
    category: "Brief",
    readTime: "4 min",
    date: "Feb 2026",
    title: "BCI is closer than your roadmap thinks.",
    dek: "Brain-computer interface isn’t a 2030 problem. Here’s the operational stack we’re recommending teams stand up now.",
  },
];

export const getInsight = (slug: string | undefined) => INSIGHTS.find((i) => i.slug === slug);
