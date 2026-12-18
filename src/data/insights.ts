/* Insights — the listing on /insights and one article page per entry at
   /insights/:slug. The three articles are the client's (revision 1,
   assets/revision-1/insights). To publish another: add an entry with its
   `body` (and optionally `image` / `video`); nothing else needs to change. */

const ART: Record<string, string> = {
  "Essay": "img/insights/essay.webp",
  "Field note": "img/insights/field-note.webp",
  "Brief": "img/insights/brief.webp",
};

/** Cover for an insight: its own photo, or the art of its category. */
export const insightArt = (ins: { image?: string; category: string }) =>
  import.meta.env.BASE_URL + (ins.image ?? ART[ins.category] ?? ART["Essay"]);

/** One block of an article body. */
export type InsightBlock =
  | { type: "p" | "h2" | "quote" | "source"; text: string }
  /** Bulleted list; an item written "Label: text" shows its label in bold. */
  | { type: "ul"; items: string[] };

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
    slug: "the-hidden-cost-of-disconnected-systems",
    category: "Essay",
    readTime: "7 min",
    date: "Dec 2026",
    title: "The Hidden Cost of Disconnected Systems.",
    dek: "Why connected systems need ongoing accountability to keep delivering value.",
    image: "img/insights/insight-1.webp",
    body: [
      { type: "p", text: "As organizations grow, their technology environments become more complex. New applications support new departments, acquisitions introduce additional platforms, and legacy systems continue to serve critical functions. Over time, information becomes distributed across databases, applications, spreadsheets, and operational tools." },
      { type: "p", text: "Each system may work well on its own. The challenge emerges when teams need them to work together." },
      { type: "p", text: "Sales may report one customer figure, finance another, and operations a third. Leadership spends time reconciling reports before making decisions. Employees manually transfer records between platforms, while technical teams manage connections across an increasingly complex environment." },
      { type: "p", text: "These issues affect more than technology. They create recurring work across departments, reporting cycles, and technical teams." },
      { type: "p", text: "Fragmentation creates a recurring operational cost. Integration can reduce it, but only when someone remains accountable for how systems and the information flowing between them perform over time." },
      { type: "h2", text: "The cost of working with different versions of the same information" },
      { type: "p", text: "Disconnected environments affect how organizations understand their own performance." },
      { type: "p", text: "When departments maintain separate records, definitions, and reporting practices, inconsistencies become difficult to identify. A customer may have multiple profiles, a product may appear under different identifiers, and a performance indicator may be calculated differently across departments." },
      { type: "p", text: "Employees then spend time checking figures, correcting records, and determining which version to use." },
      { type: "p", text: "McKinsey's 2023 Master Data Management Survey, published in 2024, offers an indication of how widespread this challenge can be. Among the organizations surveyed, 80% reported that some of their divisions operated in silos, with separate data-management requirements, practices, source systems, and consumption behaviors. Additionally, 62% of respondents reported that their organizations lacked a well-defined process for integrating new and existing data sources." },
      { type: "p", text: "These findings point to a structural challenge. Organizations can invest in technology while continuing to work with fragmented views of customers, products, operations, and performance." },
      { type: "p", text: "The consequences extend beyond reporting. Inconsistent records can affect financial reconciliation, customer service, inventory planning, operational visibility, and the ability to establish reliable performance indicators." },
      { type: "p", text: "The time spent resolving these discrepancies accumulates across departments and reporting cycles, often without being measured as a single operational expense." },
      { type: "h2", text: "Why integration projects are only part of the solution" },
      { type: "p", text: "Connecting applications improves how information moves across an organization. But the environment around those connections continues to change." },
      { type: "p", text: "Applications are updated. Business processes evolve. Reporting requirements emerge. Data structures change, and new sources are introduced. An integration that works correctly at implementation may need adjustments as these conditions develop." },
      { type: "p", text: "In the environments enquo operates, most integration failures trace back to a recurring gap: after go-live, nobody was assigned to monitor them." },
      { type: "p", text: "Without ongoing accountability, changes can go unnoticed. Connections stop working as expected, manual workarounds return, and teams gradually lose confidence in the information moving between systems." },
      { type: "p", text: "A McKinsey case involving a mining company illustrates a related architectural challenge. The company's operational information was scattered across hundreds of sources and locations. A lack of shared documentation and common standards meant that each new analytics use case or digital application required months of data discovery, ingestion, cleansing, and engineering." },
      { type: "p", text: "The company responded with a modernization program built around a federated, standards-based architecture and domain-based governance. This created reusable data assets and reduced the effort required to prepare information for new applications." },
      { type: "p", text: "The case also highlights an important consideration: improving access and consistency does not require moving every dataset into one central repository. Different domains can retain responsibility for their information while following shared standards that allow the wider organization to use it." },
      { type: "p", text: "Integration needs to be supported by architecture, governance, and operational accountability. These are the conditions that help connections remain useful as systems and organizational needs change." },
      { type: "h2", text: "Building a governed environment" },
      { type: "p", text: "A connected technology environment needs shared rules for how information is defined, maintained, accessed, and monitored. Clear accountability and consistent standards help teams manage quality, resolve discrepancies, and keep systems working together." },
      { type: "p", text: "Not every source should be connected indiscriminately. Regulatory requirements, security policies, and functional needs may require certain environments to remain separate. The goal is controlled interoperability: allowing authorized information to move where it is needed while preserving the boundaries each organization depends on." },
      { type: "p", text: "IBM's 2025 Chief Data Officer Study, based on a survey of 1,700 senior data and analytics leaders across 27 geographies and 19 industries, found that 83% of respondents said data silos hinder innovation and their organization's ability to conduct real-time analytics and make decisions." },
      { type: "p", text: "The same study found that 81% of surveyed CDOs said their organizations bring AI to the data rather than centralizing all data for AI. This reflects the growing relevance of architectures that can access and govern information across different systems and locations." },
      { type: "p", text: "The objective is to establish consistent access, definitions, and controls while allowing systems to retain the characteristics required by their specific functions." },
      { type: "h2", text: "From manual reconciliation to trusted reporting: an enquo case" },
      { type: "p", text: "The operational impact of fragmentation becomes particularly visible in executive reporting." },
      { type: "p", text: "In one engagement, a national collegiate sports organization was preparing leadership reports using information distributed across disconnected sources. Key performance indicators varied between reports, and every monthly reporting cycle began with five to seven days of manual reconciliation in spreadsheets before leadership could act on the figures." },
      { type: "p", text: "The organization needed a reliable way to establish consistent metrics and make reporting more efficient." },
      { type: "p", text: "enquo built a governed KPI platform using Snowflake, dbt, and Streamlit. The solution established a trusted definition and clear accountability for every metric, giving leadership a consistent basis for reviewing organizational performance." },
      { type: "p", text: "As a result, report preparation dropped from as much as a week to under two days — a 65% reduction in preparation time." },
      { type: "p", text: "Governed KPI definitions also reduced the need to repeatedly reconcile figures and gave leadership a consistent basis for evaluating performance. Clear accountability meant that each metric had an agreed definition that could be maintained over time." },
      { type: "p", text: "The platform addressed the reporting process while establishing rules for how its metrics were defined and managed. That accountability is part of what allows the improvement to hold beyond implementation." },
      { type: "h2", text: "AI raises the stakes for data management" },
      { type: "p", text: "The growing adoption of artificial intelligence adds another dimension to this challenge." },
      { type: "p", text: "AI applications depend on access to relevant, reliable, and appropriately governed information. When organizational knowledge is distributed across disconnected platforms, it becomes harder to provide these applications with the context required for useful results." },
      { type: "p", text: "Economist Enterprise's 2025 report, Mastering the Data Challenge in AI, found that only 29% of the executives and technologists surveyed said their existing architecture could fully connect AI to their organization's broader data ecosystem. The research analyzed a subset of 450 respondents from a larger enterprise AI study conducted in November 2024. The report was supported by Databricks and SAP, a relevant consideration when interpreting its findings." },
      { type: "p", text: "The study identified data silos and insufficient integration among the leading challenges organizations face when managing data for AI." },
      { type: "p", text: "IBM's 2025 research points to another gap: only 26% of surveyed CDOs were confident that their data capabilities could support new AI-enabled revenue streams." },
      { type: "p", text: "Together, these findings highlight the relationship between enterprise data management and AI adoption. Organizations need to understand where relevant information resides, establish appropriate access, maintain quality, and ensure that its use follows governance requirements." },
      { type: "p", text: "AI initiatives also introduce ongoing operational responsibilities. Access permissions, model behavior, monitoring, and changes in underlying sources all require attention as applications move into production." },
      { type: "h2", text: "Accountability must continue after implementation" },
      { type: "p", text: "Technology environments evolve continuously. New applications are introduced, existing platforms change, and organizational priorities shift. The integrations, data definitions, and controls supporting daily operations must evolve with them." },
      { type: "p", text: "This requires an operating model with clearly assigned responsibilities for data quality, integration performance, platform reliability, access controls, and governance. Teams also need processes to identify issues, resolve them, document changes, and evaluate whether the environment continues to support operational needs." },
      { type: "p", text: "For leadership, this means treating data management as an ongoing organizational capability. For technology teams, it means maintaining visibility into dependencies, monitoring critical connections, and ensuring that changes in one system do not create unexpected consequences elsewhere." },
      { type: "p", text: "A successful integration project establishes an important milestone. Sustained value comes from the work that follows: keeping information reliable, connections functional, and systems aligned with the way the organization operates." },
      { type: "p", text: "This is the role enquo takes: operating the connections, platforms, and data capabilities organizations rely on, with ongoing responsibility for their reliability, performance, and evolution." },
      { type: "quote", text: "The long-term value of connected systems depends on who is responsible for keeping them connected." },
    ],
  },
  {
    num: "02",
    slug: "ai-adoption-stops-at-the-operator",
    category: "Essay",
    readTime: "8 min",
    date: "Dec 2026",
    title: "AI Adoption Stops At The Operator.",
    dek: "Why employee use needs to become part of the workflows and operations behind the business.",
    image: "img/insights/insight-2.webp",
    body: [
      { type: "p", text: "An employee uses an AI chatbot to summarize a document. A sales representative uses AI to prepare a customer proposal. An analyst turns to an AI tool to review information and identify patterns." },
      { type: "p", text: "These activities can make individual tasks faster and more efficient. But across an organization, their impact depends on what happens next. Can the output move into the next step of a process? Can it be reviewed, used by another team, or connected to a business application? Is anyone responsible for how the tool is used and what it produces?" },
      { type: "p", text: "In many companies, AI use is growing faster than the structures needed to support it. Employees are experimenting, while formal adoption, operational integration, and oversight develop at a different pace." },
      { type: "p", text: "The result is a gap between individual AI use and an organization's ability to put that technology to work across its operations." },
      { type: "h2", text: "The rise of AI use outside formal adoption" },
      { type: "p", text: "One of the challenges with measuring AI adoption is that employees may already be using the technology before their organization has established an official approach." },
      { type: "p", text: "A 2026 working paper from the U.S. Census Bureau, The Microstructure of AI Diffusion: Evidence from Firms, Business Functions, and Worker Tasks, examines AI use at three levels: company adoption, deployment across business functions, and individual work-related tasks." },
      { type: "p", text: "Using nationally representative data from the 2026 AI supplement to the Business Trends and Outlook Survey, the researchers found that 18% of firms reported using AI in at least one business function, while 23% reported that workers used AI in tasks supporting business functions." },
      { type: "p", text: "The difference becomes more revealing when the researchers examine how these forms of adoption overlap. In 36% of firms where workers used AI, there was no indication of formal company-level adoption. Conversely, 19% of firms reporting formal AI use showed no evidence of AI use in workers' tasks." },
      { type: "p", text: "The first pattern is closely related to what organizations call Shadow AI: employees adopting AI tools or practices outside established company processes and oversight. It can begin with an individual looking for a faster way to complete a task. As use spreads, the organization may have limited visibility into which tools are being used, what information they access, and how their outputs influence decisions." },
      { type: "p", text: "This creates governance concerns. Employees may introduce confidential documents, customer information, or internal business material into tools that have not been reviewed or approved. Without appropriate policies, access controls, and visibility, the organization has fewer ways to understand and manage those risks." },
      { type: "p", text: "The second pattern points to a different challenge: formal adoption does not automatically translate into everyday use. A company can introduce AI capabilities while employees continue working through existing processes." },
      { type: "p", text: "The Census findings describe both directions of this gap. They do not establish that every instance of unapproved use involves a security incident, and the 36% figure refers specifically to firms reporting worker use without formal company-level adoption, not to all firms." },
      { type: "p", text: "The distinction is important. Understanding where AI is being used is an essential starting point for governing it and identifying where it can become part of the organization's operations." },
      { type: "source", text: "U.S. Census Bureau — The Microstructure of AI Diffusion: Evidence from Firms, Business Functions, and Worker Tasks" },
      { type: "h2", text: "The real opportunity is in the workflow" },
      { type: "p", text: "Individual productivity gains are useful, but the wider opportunity comes from examining how AI changes the work around each task." },
      { type: "p", text: "Consider a customer service process. An AI tool may help an employee draft a response or summarize a customer interaction. For that capability to contribute across the operation, the output may need to connect with the customer management system, follow the appropriate approval process, and become available to the next person handling the case." },
      { type: "p", text: "The same principle applies to reporting, finance, procurement, and other business functions. AI becomes more useful when its capabilities are connected to the sequence of activities, decisions, and systems that make up a process." },
      { type: "p", text: "Research from McKinsey's Global Survey on AI offers evidence of how much room organizations still have to make this shift. In a survey conducted between July 16 and July 31, 2024, 21% of respondents whose organizations used generative AI said their organizations had fundamentally redesigned at least some workflows." },
      { type: "p", text: "Among the 25 organizational attributes examined in the research, workflow redesign had the strongest relationship with reported EBIT impact from generative AI use. This is a finding about reported associations, not proof that redesign alone causes better financial results." },
      { type: "p", text: "The research suggests that the value of AI depends in part on how organizations rethink the processes surrounding its use. Introducing a tool into an existing workflow can improve a task. Redesigning the workflow can create opportunities to change how work moves across teams and systems." },
      { type: "source", text: "McKinsey — The State of AI: How Organizations Are Rewiring to Capture Value" },
      { type: "h2", text: "From experimentation to production" },
      { type: "p", text: "Moving AI into everyday operations requires more than selecting a tool and making it available to employees." },
      { type: "p", text: "The organization needs to determine where the technology fits, what information it can access, which systems it needs to interact with, and what should happen when it produces an output." },
      { type: "p", text: "A practical implementation involves several connected decisions:" },
      {
        type: "ul",
        items: [
          "Process integration: Identify the steps where AI can contribute and how its output moves into the next activity.",
          "System connectivity: Establish the appropriate connections with enterprise applications and operational platforms.",
          "Data access: Provide the information and context required for the task, with permissions that reflect business and security requirements.",
          "Human oversight: Define which outputs require review, who can approve them, and when a decision needs human judgment.",
          "Performance monitoring: Track whether the application continues to produce useful, reliable results as processes and underlying information change.",
        ],
      },
      { type: "p", text: "These considerations become particularly important when AI moves from assisting an employee to executing actions through automated workflows or AI agents. A system that can retrieve information or generate a recommendation has different operational requirements from one that can update records, trigger processes, or interact with other applications." },
      { type: "p", text: "Each additional capability introduces questions about access, permissions, performance, and accountability." },
      { type: "h2", text: "The organization needs to support the change" },
      { type: "p", text: "Employees play an important role in identifying useful applications for AI. They understand the tasks, exceptions, and practical challenges that may not be visible from a technology team's perspective." },
      { type: "p", text: "But turning those discoveries into repeatable practices requires coordination across business and technology teams. People need clear guidance on approved tools, appropriate use, and the quality standards expected from AI-assisted work. Managers also need to make room for process improvements and recognize their contribution." },
      { type: "p", text: "Microsoft's 2026 Work Trend Index, based on a survey of 20,000 AI users across 10 countries, highlights this organizational gap." },
      { type: "p", text: "Only 26% of surveyed AI users said their leadership was clearly and consistently aligned on AI. Additionally, 45% said it felt safer to focus on existing goals than to redesign work with AI, while only 13% said they were rewarded for reinventing how they worked with AI, even when results were not achieved." },
      { type: "p", text: "The report also found that organizational factors such as culture, manager support, and talent practices accounted for more than twice the reported AI impact of individual factors such as mindset and behavior. These are associations based on self-reported outcomes, not causal measurements." },
      { type: "p", text: "The findings point to a practical requirement: employees need an environment where useful experimentation can become part of established ways of working. That includes clear operating expectations, support from managers, and the technical infrastructure to apply successful practices consistently." },
      { type: "source", text: "Microsoft — 2026 Work Trend Index: Agents, Human Agency, and the Opportunity for Every Organization" },
      { type: "h2", text: "AI requires accountability after deployment" },
      { type: "p", text: "Once an AI application enters production, its work continues." },
      { type: "p", text: "Its outputs need to be evaluated. Access permissions need to remain appropriate. Changes in source information, applications, or business processes can affect how it performs. Automated workflows may require adjustments as operational needs evolve." },
      { type: "p", text: "Microsoft's 2026 research emphasizes the importance of this evaluation infrastructure, raising three practical questions for organizations: Who reviews AI agent performance? Who has the authority to update the workflows they run? How does a local win get captured and scaled across the organization?" },
      { type: "p", text: "These questions become increasingly relevant as AI moves into more critical activities. An issue affecting one employee's individual use may have limited consequences. The same issue embedded in an automated process can affect multiple teams, transactions, or customer interactions." },
      { type: "p", text: "Ongoing oversight therefore needs to be part of the operating model. Organizations need visibility into performance, clear responsibility for reviewing results, and a way to identify and address problems as they emerge." },
      { type: "p", text: "This also applies to the information and systems supporting AI. Changes in data sources, access permissions, or connected applications can affect the context available to an AI solution. Keeping those dependencies under control is part of maintaining the application in production." },
      { type: "h2", text: "Making AI part of how the business operates" },
      { type: "p", text: "The next stage of enterprise AI adoption depends on connecting individual capabilities with the processes they are meant to improve." },
      { type: "p", text: "That means identifying meaningful use cases, integrating AI into the relevant workflows, connecting it with the systems and information it needs, and establishing how its performance will be monitored over time." },
      { type: "p", text: "It also means treating deployment as the beginning of an operating responsibility. Business teams understand the processes and expected outcomes. Technology teams maintain the infrastructure, integrations, and controls. Together, they need to ensure that AI continues to support the work it was introduced to improve." },
      { type: "p", text: "This is the work enquo takes on: connecting AI capabilities with enterprise systems, data, and workflows, then operating them with ongoing responsibility for how they perform." },
      { type: "quote", text: "AI adoption becomes an operational capability when it is integrated into the work, connected to the systems behind it, and supported by ongoing responsibility for how it performs." },
    ],
  },
  {
    num: "03",
    slug: "beyond-data-collection",
    category: "Field note",
    readTime: "5 min",
    date: "Dec 2026",
    title: "Beyond Data Collection: Building Smarter Oil & Gas Operations.",
    dek: "How secure connections between operational data, enterprise systems, and field teams shape digital performance in oil and gas.",
    image: "img/insights/insight-3.webp",
    body: [
      { type: "p", text: "Oil and gas operations generate information continuously. SCADA systems monitor production, historians store equipment readings, field teams record inspections, and enterprise platforms manage assets, maintenance, and resources. Yet these sources often operate independently, leaving teams to reconcile information before they can act on it." },
      { type: "p", text: "In some environments enquo works with, SCADA data, historians, and field reports have never been fully integrated. Every morning, operational reporting has to be reconstructed manually from separate sources. The information exists, but getting it into a usable picture still depends on people moving between systems and checking records." },
      { type: "p", text: "Digital value in oil and gas is limited by the connections between operational data, enterprise systems, and the teams who act on them, and by keeping those connections working across assets built in different decades." },
      { type: "h2", text: "The challenge is scaling digital operations" },
      { type: "p", text: "Digital solutions can improve production, recovery, capital efficiency, and time savings across upstream operations. A June 2026 EY-Parthenon study, based on a survey of more than 200 upstream professionals conducted in March and April 2026, estimates that digital solutions could generate more than US$790 billion in value between 2026 and 2035. These figures are survey-based estimates, not measured industry-wide results." },
      { type: "p", text: "The same research points to a more immediate operational challenge: integrating digital solutions with legacy systems and infrastructure. This was the most frequently reported implementation barrier, cited by 45% of respondents. Budget availability followed at 39%, while data challenges and organizational resistance were each cited by 32%." },
      { type: "p", text: "The figures help explain why isolated digital initiatives can be difficult to scale. A solution may work well within one asset or function, but its value is constrained when it cannot exchange information with the systems and processes around it." },
      { type: "h2", text: "Connecting operational information to enterprise systems" },
      { type: "p", text: "Consider a maintenance alert generated by equipment monitoring. It may identify a potential failure, but the next steps depend on information held elsewhere: which asset is involved, where it is located, what maintenance history it has, and whether a work order can be assigned." },
      { type: "p", text: "An alert has limited value if it remains in a separate application, disconnected from the systems and teams responsible for responding to it." },
      { type: "p", text: "This is also a problem of shared asset information. enquo has seen the same pattern in asset data: ERP and GIS platforms describe the same asset using different attributes. A maintenance order may arrive without a reliable location, or the same equipment may appear under different identifiers across systems. Establishing a common asset identifier helps connect those records, so an alert can be associated with the correct equipment, location, and maintenance process." },
      { type: "p", text: "The objective is to preserve the meaning of information as it travels between operational and enterprise environments, so the people receiving it can act on it." },
      { type: "h2", text: "IT and OT must connect without compromising operational security" },
      { type: "p", text: "The separation between information technology (IT) and operational technology (OT) adds another layer of complexity." },
      { type: "p", text: "OT environments include the systems that monitor and control physical processes: sensors, controllers, SCADA platforms, and industrial networks. They have different availability, safety, and security requirements from corporate IT environments. Directly connecting these networks can introduce risks to critical operations, so security policies often restrict access and data movement between them." },
      { type: "p", text: "That separation is necessary. It becomes a barrier when organizations have no secure architecture for making operational information available to enterprise systems and analytical tools." },
      { type: "p", text: "The NIST Guide to Operational Technology Security recommends separating and segmenting OT networks, controlling communications between environments, and designing connections around operational and security requirements. ISA-95 provides a framework for defining information exchange between enterprise and control functions, while the ISA/IEC 62443 series addresses cybersecurity for industrial automation and control systems." },
      { type: "p", text: "In practice, this can mean providing analytics with controlled, read-only access to a historian rather than allowing direct access to the control network. Segmented architectures and defined communication paths can make operational information available while preserving boundaries around systems that must remain protected." },
      { type: "p", text: "Secure integration keeps the separation between IT and OT in place and focuses on designing and maintaining the specific connections operations need." },
      { type: "h2", text: "Detecting a problem is only the beginning" },
      { type: "p", text: "The distance between identifying an operational issue and responding to it is visible beyond equipment maintenance. Methane monitoring offers a clear example." },
      { type: "p", text: "The United Nations Environment Programme's Methane Alert and Response System (MARS) uses satellite observations and AI-supported analysis to identify significant methane emissions and notify relevant organizations and governments. By October 2025, the system had issued more than 3,500 alerts across 33 countries. Over the previous year, the share of alerts receiving a response rose from 1% to 12%, which still left nearly 90% unanswered." },
      { type: "p", text: "The example shows the difference between having visibility and having an operational response. Detection creates a starting point. Action requires an accountable recipient, a process for investigating the alert, and a way to track what happens next." },
      { type: "p", text: "For companies managing complex assets, traceability also matters. Each change, intervention, or corrective action needs a clear record of its origin, date, and responsible party. Without that continuity, organizations may know that an issue was identified without being able to establish how it was handled." },
      { type: "h2", text: "Digital operations require ongoing accountability" },
      { type: "p", text: "Connecting field systems to enterprise platforms is an ongoing commitment. Assets change, software is updated, equipment is replaced, and operational requirements evolve. A connection that works today can become unreliable when one of the systems or processes around it changes." },
      { type: "p", text: "That makes ongoing responsibility part of the digital architecture itself. Organizations need to know who monitors data flows, maintains integrations, manages changes, and resolves failures when information stops reaching the people who depend on it." },
      { type: "p", text: "This is where operating responsibility comes in: running what has been built, monitoring its performance, and adapting it as the operation evolves." },
      { type: "p", text: "The role enquo takes is to build and operate the digital foundations that help energy companies make operational information available, preserve its context, and connect it to the processes that depend on it." },
      { type: "quote", text: "Digital value in oil and gas depends on keeping the field, enterprise systems, and operational decisions connected over time." },
    ],
  },
];

export const getInsight = (slug: string | undefined) => INSIGHTS.find((i) => i.slug === slug);
