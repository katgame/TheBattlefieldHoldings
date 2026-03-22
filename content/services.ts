import type { ServiceNav } from "@/lib/navigation";

export type ServiceDetail = ServiceNav & {
  overview: string;
  problems: string[];
  scope: string[];
  methodology: string[];
  engagement: string[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "integrated-marketing-communications": {
    slug: "integrated-marketing-communications",
    title: "Integrated Marketing & Communications",
    short: "Brand, campaigns, and stakeholder engagement",
    overview:
      "End-to-end marketing and communications that align narrative, channels, and measurement—built for complex stakeholder environments.",
    problems: [
      "Fragmented messaging across departments and suppliers",
      "Campaigns that look good but do not convert or comply",
      "Limited visibility into performance and accountability",
    ],
    scope: [
      "Brand strategy and creative direction",
      "Campaign planning and channel orchestration",
      "Content systems and editorial governance",
      "Media, PR, and stakeholder communications",
    ],
    methodology: [
      "Discovery and positioning alignment",
      "Creative and channel planning",
      "Execution with governance checkpoints",
      "Reporting, optimisation, and learning loops",
    ],
    engagement: [
      "Retained strategic partner",
      "Campaign-based delivery",
      "Multi-year programmes with governance",
    ],
  },
  "digital-web-solutions": {
    slug: "digital-web-solutions",
    title: "Digital & Web Solutions",
    short: "Websites, platforms, and digital products",
    overview:
      "Digital products engineered for credibility, conversion, and long-term evolution—aligned to enterprise and public-sector expectations.",
    problems: [
      "Legacy sites that undermine trust and speed",
      "Disconnected tools and manual handoffs",
      "Security, accessibility, and maintainability gaps",
    ],
    scope: [
      "Websites and landing experiences",
      "Portals, workflows, and integrations",
      "Design systems and component libraries",
      "Performance, SEO, and analytics foundations",
    ],
    methodology: [
      "Experience mapping and IA",
      "Design and prototyping",
      "Build, integrate, and test",
      "Launch, monitor, and iterate",
    ],
    engagement: [
      "Fixed-scope product delivery",
      "Continuous product team",
      "Advisory plus implementation",
    ],
  },
  "ict-services": {
    slug: "ict-services",
    title: "ICT Services",
    short: "Infrastructure, support, and technology delivery",
    overview:
      "Practical ICT delivery that keeps organisations stable, secure, and ready to scale—without unnecessary complexity.",
    problems: [
      "Unreliable systems and unclear ownership",
      "Security exposure and weak operational discipline",
      "Vendor sprawl with no single point of accountability",
    ],
    scope: [
      "Infrastructure assessment and roadmaps",
      "Implementation and migration support",
      "Managed services and operational support",
      "Security hygiene and compliance alignment",
    ],
    methodology: [
      "Baseline and risk framing",
      "Architecture and delivery planning",
      "Controlled rollout and validation",
      "Operate, measure, improve",
    ],
    engagement: [
      "Statement of work delivery",
      "Managed services",
      "Hybrid delivery with internal IT",
    ],
  },
  "events-activations": {
    slug: "events-activations",
    title: "Events & Activations",
    short: "Experiences that move audiences to action",
    overview:
      "High-impact activations that connect strategy to experience—on time, on budget, and on brand.",
    problems: [
      "Events that entertain but do not advance outcomes",
      "Operational risk and last-minute chaos",
      "Weak measurement and follow-through",
    ],
    scope: [
      "Concept, creative, and production planning",
      "Logistics, staffing, and vendor coordination",
      "On-site execution and issue management",
      "Content capture and post-event reporting",
    ],
    methodology: [
      "Objectives and audience definition",
      "Creative and operational design",
      "Rehearsal and contingency planning",
      "Execution and debrief",
    ],
    engagement: [
      "Single flagship activations",
      "National roadshows and programmes",
      "Annual event partnerships",
    ],
  },
  "strategy-compliance-advisory": {
    slug: "strategy-compliance-advisory",
    title: "Strategy, Compliance & Advisory",
    short: "Governance, risk, and strategic counsel",
    overview:
      "Structured advisory for organisations that must balance growth with governance—especially in regulated and public contexts.",
    problems: [
      "Strategy without executable roadmaps",
      "Compliance treated as paperwork, not operating discipline",
      "Board and stakeholder pressure without clear narratives",
    ],
    scope: [
      "Corporate and programme strategy",
      "Policy, process, and governance design",
      "Risk framing and mitigation planning",
      "Training, enablement, and stakeholder alignment",
    ],
    methodology: [
      "Evidence review and stakeholder interviews",
      "Options, trade-offs, and decision support",
      "Implementation planning and controls",
      "Monitoring and assurance rhythms",
    ],
    engagement: [
      "Executive advisory",
      "Programme governance office",
      "Compliance uplift projects",
    ],
  },
  "trade-supply-business-support": {
    slug: "trade-supply-business-support",
    title: "Trade, Supply & Business Support",
    short: "Supply chains, trade enablement, and execution",
    overview:
      "Operational support that connects opportunity to delivery—particularly where procurement, logistics, and partnerships must work together.",
    problems: [
      "Opportunities stall due to execution gaps",
      "Supplier networks that are unstable or misaligned",
      "Weak documentation and contract discipline",
    ],
    scope: [
      "Market access and partnership facilitation",
      "Supply planning and coordination",
      "Documentation and process support",
      "Performance tracking and reporting",
    ],
    methodology: [
      "Requirements and constraints mapping",
      "Network design and sourcing",
      "Execution oversight and issue resolution",
      "Review, reporting, and optimisation",
    ],
    engagement: [
      "Project-based enablement",
      "Ongoing operational partnership",
      "Consortium and JV support",
    ],
  },
};
