import { formatContractorLabel, getContractor } from "./contractors";
import type { ProgressUpdate, Ticket } from "./types";

function isoDaysAgo(days: number, hours = 14, mins = 0) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hours, mins, 0, 0);
  return d.toISOString();
}

function isoHoursAgo(hours: number) {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

function hoursAfter(iso: string, hours: number) {
  return new Date(new Date(iso).getTime() + hours * 3600000).toISOString();
}

function pu(
  ticketId: string,
  idx: number,
  contractorId: string,
  message: string,
  hoursAgo: number,
): ProgressUpdate {
  const c = getContractor(contractorId)!;
  return {
    id: `${ticketId}-pu-${idx}`,
    contractorId,
    contractorName: formatContractorLabel(c),
    message,
    createdAt: new Date(Date.now() - hoursAgo * 3600000).toISOString(),
  };
}

/** Bluebird, Vertex, Atlantic, CapeStack, Pulse, Frontier */
const CX = {
  bb: "cx-bluebird",
  vx: "cx-vertex",
  at: "cx-atlantic",
  cs: "cx-capestack",
  pl: "cx-pulse",
  fr: "cx-frontier",
} as const;

export const SEED_TICKETS: Ticket[] = [
  {
    id: "1",
    title: "Portal login timeout for public-sector SSO",
    description:
      "Users report session expiry after ~8 minutes when using the department SSO handoff. Need alignment with their IdP token lifetime and our refresh flow.",
    priority: "High",
    status: "In-Progress",
    createdAt: isoDaysAgo(3),
    userId: "1",
    username: "Demo User",
    clientName: "Department of Public Works",
    sla: { responseHours: 4, resolveHours: 24 },
    contractorId: CX.bb,
    pickedUpAt: hoursAfter(isoDaysAgo(3), 2),
    progressUpdates: [
      pu("1", 0, CX.bb, "Acknowledged — reproducing on staging IdP.", 20),
      pu("1", 1, CX.bb, "Metadata request sent to client security team; expect 24h turnaround.", 18),
    ],
    comments: [
      {
        id: "c1",
        userId: "2",
        username: "Support",
        comment: "Reproduced on staging. Gathering IdP metadata from client.",
        createdAt: isoHoursAgo(20),
      },
      {
        id: "c1b",
        userId: "1",
        username: "Demo User",
        comment: "Can share our session refresh policy doc — sent via secure link.",
        createdAt: isoHoursAgo(18),
      },
    ],
  },
  {
    id: "2",
    title: "Brand asset pack for Q2 stakeholder roadshow",
    description:
      "Need updated slide master, one-pager, and social templates in line with the new narrative framework.",
    priority: "Medium",
    status: "Open",
    createdAt: isoDaysAgo(8),
    userId: "1",
    username: "Demo User",
    clientName: "Maluti TVET College",
    sla: { responseHours: 8, resolveHours: 48 },
    contractorId: CX.pl,
    pickedUpAt: hoursAfter(isoDaysAgo(8), 5),
    progressUpdates: [pu("2", 0, CX.pl, "Mood board v2 — 3 routes for stakeholder pick.", 72)],
    comments: [
      {
        id: "c2a",
        userId: "4",
        username: "Design",
        comment: "Mood board v1 in shared drive — feedback by Friday please.",
        createdAt: isoDaysAgo(6, 11),
      },
    ],
  },
  {
    id: "3",
    title: "DNS cutover checklist for microsite launch",
    description:
      "Confirm TTL, SSL, and redirect rules before go-live. Low priority until launch date is confirmed.",
    priority: "Low",
    status: "Open",
    createdAt: isoDaysAgo(1),
    userId: "3",
    username: "Alex M.",
    clientName: "Sandton HQ programme office",
    sla: { responseHours: 24, resolveHours: 120 },
    contractorId: CX.fr,
    pickedUpAt: hoursAfter(isoDaysAgo(1), 6),
    progressUpdates: [pu("3", 0, CX.fr, "Runbook draft v0.9 — DNS TTL checks scheduled.", 5)],
    comments: [
      {
        id: "c2",
        userId: "1",
        username: "Demo User",
        comment: "Happy to review the runbook once draft is ready.",
        createdAt: isoHoursAgo(5),
      },
    ],
  },
  {
    id: "4",
    title: "Annual report PDF — accessibility & print proofs",
    description:
      "WCAG 2.1 AA pass on long-form PDF, fix reading order, alt text for figures, and spot-check print house CMYK export.",
    priority: "Medium",
    status: "Resolved",
    createdAt: isoDaysAgo(19),
    userId: "1",
    username: "Demo User",
    clientName: "Eastern Cape Development Agency",
    sla: { responseHours: 8, resolveHours: 48 },
    contractorId: CX.pl,
    pickedUpAt: hoursAfter(isoDaysAgo(19), 3),
    progressUpdates: [
      pu("4", 0, CX.pl, "Paciello audit — 3 tables flagged for header row.", 400),
      pu("4", 1, CX.pl, "Print proofs approved; file sent to client.", 250),
    ],
    comments: [
      { id: "c4a", userId: "4", username: "Design", comment: "Paciello checklist applied — 3 tables need headers.", createdAt: isoDaysAgo(17, 9) },
      { id: "c4b", userId: "1", username: "Demo User", comment: "Client signed off. Closing.", createdAt: isoDaysAgo(12, 16) },
    ],
  },
  {
    id: "5",
    title: "Microsoft 365 mailbox migration — phased cutover",
    description:
      "250 seats, hybrid identity, litigation hold on 12 mailboxes. Need weekend window and comms pack for end users.",
    priority: "High",
    status: "In-Progress",
    createdAt: isoDaysAgo(5),
    userId: "5",
    username: "Nomsa K.",
    clientName: "PURCO SA",
    sla: { responseHours: 4, resolveHours: 24 },
    contractorId: CX.at,
    pickedUpAt: hoursAfter(isoDaysAgo(5), 1),
    progressUpdates: [
      pu("5", 0, CX.at, "Tenant assessment done — cutover window proposed Sat 02:00.", 90),
      pu("5", 1, CX.at, "Comms pack v1 in review with client IT.", 40),
    ],
    comments: [
      { id: "c5a", userId: "2", username: "Support", comment: "Tenant assessment complete — throttling risk on Friday sync.", createdAt: isoDaysAgo(4, 10) },
    ],
  },
  {
    id: "6",
    title: "Event registration microsite — load test before launch",
    description:
      "Expect 3k concurrent at peak. Need k6 script, baseline, and failover runbook for static + API routes.",
    priority: "High",
    status: "Open",
    createdAt: isoDaysAgo(2),
    userId: "1",
    username: "Demo User",
    clientName: "Johannesburg Tourism Company",
    sla: { responseHours: 1, resolveHours: 8 },
    progressUpdates: [],
    comments: [],
  },
  {
    id: "7",
    title: "CI update: logo lockups & PowerPoint theme",
    description:
      "Parent group approved minor wordmark shift. Roll out to templates, email signatures, and Teams backgrounds.",
    priority: "Low",
    status: "Resolved",
    createdAt: isoDaysAgo(14),
    userId: "3",
    username: "Alex M.",
    clientName: "The Battlefield Holdings (group)",
    sla: { responseHours: 24, resolveHours: 120 },
    contractorId: CX.pl,
    pickedUpAt: hoursAfter(isoDaysAgo(14), 8),
    progressUpdates: [pu("7", 0, CX.pl, "Theme package published to brand portal — resolved.", 300)],
    comments: [
      { id: "c7a", userId: "4", username: "Design", comment: "Master deck + theme package published to brand portal.", createdAt: isoDaysAgo(11, 10) },
    ],
  },
  {
    id: "8",
    title: "Procurement portal — vendor document upload errors (PDF >10MB)",
    description:
      "Vendors hitting 413 on chunked uploads. Browser matrix: Chrome, Edge, Safari. Suspect reverse proxy body limit.",
    priority: "Medium",
    status: "In-Progress",
    createdAt: isoDaysAgo(6),
    userId: "1",
    username: "Demo User",
    clientName: "City of Tshwane — Digital Services",
    sla: { responseHours: 8, resolveHours: 48 },
    contractorId: CX.cs,
    pickedUpAt: hoursAfter(isoDaysAgo(6), 4),
    progressUpdates: [
      pu("8", 0, CX.cs, "IIS limit raised in staging — vendor retest in progress.", 120),
      pu("8", 1, CX.cs, "Edge case Safari multipart — patch applied.", 50),
    ],
    comments: [
      { id: "c8a", userId: "2", username: "Support", comment: "IIS maxAllowedContentLength raised in staging — validating.", createdAt: isoDaysAgo(5, 15) },
      { id: "c8b", userId: "1", username: "Demo User", comment: "Thanks — retest scheduled with 2 pilot vendors.", createdAt: isoDaysAgo(5, 17) },
    ],
  },
  {
    id: "9",
    title: "Stakeholder newsletter — March edition copy & send",
    description:
      "Draft copy, approval workflow, Mailchimp list segments, and UTM tracking for three CTA blocks.",
    priority: "Low",
    status: "Open",
    createdAt: isoDaysAgo(4),
    userId: "5",
    username: "Nomsa K.",
    clientName: "National Health Training College",
    sla: { responseHours: 24, resolveHours: 120 },
    progressUpdates: [],
    comments: [
      { id: "c9a", userId: "4", username: "Design", comment: "Wireframe for hero block attached — awaiting final stats from client.", createdAt: isoDaysAgo(3, 9) },
    ],
  },
  {
    id: "10",
    title: "ICT health check — server room audit & photos",
    description:
      "On-site visit: rack labelling, UPS runtime, patch panel photos for asset register. Deliver report in 5 business days.",
    priority: "Medium",
    status: "Resolved",
    createdAt: isoDaysAgo(11),
    userId: "1",
    username: "Demo User",
    clientName: "Limpopo Economic Development Agency",
    sla: { responseHours: 8, resolveHours: 48 },
    contractorId: CX.fr,
    pickedUpAt: hoursAfter(isoDaysAgo(11), 6),
    progressUpdates: [
      pu("10", 0, CX.fr, "Site visit complete — photos uploaded.", 180),
      pu("10", 1, CX.fr, "Final PDF report delivered; ticket closed.", 100),
    ],
    comments: [
      { id: "c10a", userId: "2", username: "Support", comment: "Site visit complete — findings in PDF v1.", createdAt: isoDaysAgo(9, 11) },
      { id: "c10b", userId: "1", username: "Demo User", comment: "Client accepted recommendations. Ticket closed.", createdAt: isoDaysAgo(7, 14) },
    ],
  },
  {
    id: "11",
    title: "LinkedIn campaign — creative refresh for B2G lead gen",
    description:
      "New carousel and single-image variants for two audiences: public sector ICT and procurement officers.",
    priority: "Medium",
    status: "Open",
    createdAt: isoDaysAgo(7),
    userId: "3",
    username: "Alex M.",
    clientName: "Sandton HQ programme office",
    sla: { responseHours: 8, resolveHours: 48 },
    progressUpdates: [],
    comments: [],
  },
  {
    id: "12",
    title: "API rate limit — partner integration hitting 429",
    description:
      "Partner batch job not honouring Retry-After. Need shared token bucket doc and sample client code (Python + .NET).",
    priority: "High",
    status: "In-Progress",
    createdAt: isoDaysAgo(1, 9),
    userId: "5",
    username: "Nomsa K.",
    clientName: "Trade & logistics partner (NDA)",
    sla: { responseHours: 4, resolveHours: 24 },
    contractorId: CX.at,
    pickedUpAt: hoursAfter(isoDaysAgo(1, 9), 2),
    progressUpdates: [pu("12", 0, CX.at, "Partner agreed to nightly batch — doc in progress.", 8)],
    comments: [
      { id: "c12a", userId: "2", username: "Support", comment: "Met with partner — they will batch nightly instead of hourly.", createdAt: isoHoursAgo(8) },
    ],
  },
  {
    id: "13",
    title: "Privacy policy & PAIA manual — web publish pack",
    description:
      "Legal approved final PDFs. Need HTML equivalents, last-updated metadata, and footer links across 4 properties.",
    priority: "Low",
    status: "Resolved",
    createdAt: isoDaysAgo(16),
    userId: "1",
    username: "Demo User",
    clientName: "Maluti TVET College",
    sla: { responseHours: 24, resolveHours: 120 },
    contractorId: CX.vx,
    pickedUpAt: hoursAfter(isoDaysAgo(16), 12),
    progressUpdates: [pu("13", 0, CX.vx, "All four sites updated — legal sign-off.", 350)],
    comments: [
      { id: "c13a", userId: "1", username: "Demo User", comment: "All sites live — verified in production.", createdAt: isoDaysAgo(13, 16) },
    ],
  },
  {
    id: "14",
    title: "Conference badge printing — QR sync with reg DB",
    description:
      "On-site thermal printers; last-minute name changes must sync within 30s. Test failover if Wi-Fi drops.",
    priority: "Medium",
    status: "Open",
    createdAt: isoDaysAgo(0, 10),
    userId: "1",
    username: "Demo User",
    clientName: "Johannesburg Tourism Company",
    sla: { responseHours: 8, resolveHours: 48 },
    contractorId: CX.vx,
    pickedUpAt: hoursAfter(isoDaysAgo(0, 10), 3),
    progressUpdates: [pu("14", 0, CX.vx, "Dry-run scheduled — printer firmware check in progress.", 3)],
    comments: [
      { id: "c14a", userId: "2", username: "Support", comment: "Dry-run Tuesday 09:00 — calendar invite sent.", createdAt: isoHoursAgo(3) },
    ],
  },
  {
    id: "15",
    title: "Drupal security patch — staging → production window",
    description:
      "SA-CORE-2025-xxx applies to contrib modules X,Y. Need backup verification and rollback note.",
    priority: "High",
    status: "Open",
    createdAt: isoDaysAgo(0, 8),
    userId: "3",
    username: "Alex M.",
    clientName: "Eastern Cape Development Agency",
    sla: { responseHours: 4, resolveHours: 24 },
    progressUpdates: [],
    comments: [],
  },
  {
    id: "16",
    title: "Video interview — B-roll and captions for annual report site",
    description:
      "5-minute cut from 45 minutes raw. Burn-in captions Afrikaans + English. Host on Vimeo with privacy domain lock.",
    priority: "Low",
    status: "In-Progress",
    createdAt: isoDaysAgo(9),
    userId: "5",
    username: "Nomsa K.",
    clientName: "National Health Training College",
    sla: { responseHours: 24, resolveHours: 120 },
    contractorId: CX.pl,
    pickedUpAt: hoursAfter(isoDaysAgo(9), 7),
    progressUpdates: [pu("16", 0, CX.pl, "First cut on Vimeo private — awaiting exec sign-off at 00:12.", 60)],
    comments: [
      { id: "c16a", userId: "4", username: "Design", comment: "First cut ready for review — timestamp 00:12 needs exec sign-off.", createdAt: isoDaysAgo(7, 14) },
    ],
  },
  {
    id: "17",
    title: "Firewall rule change — allow vendor VPN for audit week",
    description:
      "Temporary allowlist for auditor IPs; revoke 2025-03-28 17:00. Change ticket required by ITIL.",
    priority: "Medium",
    status: "Resolved",
    createdAt: isoDaysAgo(10),
    userId: "1",
    username: "Demo User",
    clientName: "PURCO SA",
    sla: { responseHours: 8, resolveHours: 48 },
    contractorId: CX.cs,
    pickedUpAt: hoursAfter(isoDaysAgo(10), 2),
    progressUpdates: [pu("17", 0, CX.cs, "Rules deployed with auto-expiry — verified.", 200)],
    comments: [
      { id: "c17a", userId: "2", username: "Support", comment: "Rules applied and expiry scheduled in firewall.", createdAt: isoDaysAgo(9, 11) },
    ],
  },
  {
    id: "18",
    title: "CRM duplicate contacts — merge strategy workshop",
    description:
      "~12k duplicates across regions. Need dedupe keys, merge rules, and training for sales coordinators.",
    priority: "Low",
    status: "Open",
    createdAt: isoDaysAgo(12),
    userId: "3",
    username: "Alex M.",
    clientName: "Sandton HQ programme office",
    sla: { responseHours: 24, resolveHours: 120 },
    progressUpdates: [],
    comments: [],
  },
  {
    id: "19",
    title: "Ransomware tabletop exercise — comms script draft",
    description:
      "Facilitate half-day exercise; deliver pre-read, scenario injects, and post-mortem template for board pack.",
    priority: "High",
    status: "In-Progress",
    createdAt: isoDaysAgo(4),
    userId: "1",
    username: "Demo User",
    clientName: "Department of Public Works",
    sla: { responseHours: 4, resolveHours: 24 },
    contractorId: CX.bb,
    pickedUpAt: hoursAfter(isoDaysAgo(4), 1),
    progressUpdates: [
      pu("19", 0, CX.bb, "Scenario v2 drafted — CISO review scheduled.", 48),
      pu("19", 1, CX.bb, "Pre-read pack circulated to 12 stakeholders.", 30),
    ],
    comments: [
      { id: "c19a", userId: "1", username: "Demo User", comment: "Scenario v2 circulated — waiting for CISO comments.", createdAt: isoDaysAgo(2, 11) },
    ],
  },
  {
    id: "20",
    title: "Microsite — analytics dashboard embed (Power BI)",
    description:
      "Embed secure report with row-level security; hide chrome; pass utm_source from landing query string.",
    priority: "Medium",
    status: "Open",
    createdAt: isoDaysAgo(13),
    userId: "5",
    username: "Nomsa K.",
    clientName: "City of Tshwane — Digital Services",
    sla: { responseHours: 8, resolveHours: 48 },
    contractorId: CX.vx,
    pickedUpAt: hoursAfter(isoDaysAgo(13), 4),
    progressUpdates: [
      pu("20", 0, CX.vx, "Service principal + embed token flow working in staging.", 200),
      pu("20", 1, CX.vx, "Dark theme variant — matching microsite palette.", 150),
    ],
    comments: [
      { id: "c20a", userId: "2", username: "Support", comment: "Service principal created — testing embed token flow.", createdAt: isoDaysAgo(11, 10) },
      { id: "c20b", userId: "5", username: "Nomsa K.", comment: "Client wants dark theme to match microsite — noted.", createdAt: isoDaysAgo(10, 15) },
    ],
  },
  {
    id: "21",
    title: "Print run — annual report 2k copies, die-cut cover",
    description:
      "Proof approved. Confirm delivery slots to three regional offices and POD tracking links for stakeholders.",
    priority: "Low",
    status: "Resolved",
    createdAt: isoDaysAgo(18),
    userId: "1",
    username: "Demo User",
    clientName: "Eastern Cape Development Agency",
    sla: { responseHours: 24, resolveHours: 120 },
    contractorId: CX.pl,
    pickedUpAt: hoursAfter(isoDaysAgo(18), 6),
    progressUpdates: [pu("21", 0, CX.pl, "Dispatch confirmed — tracking links in client email.", 400)],
    comments: [
      { id: "c21a", userId: "4", username: "Design", comment: "Printer confirmed dispatch dates — PDF attached.", createdAt: isoDaysAgo(15, 9) },
    ],
  },
  {
    id: "22",
    title: "Staff directory sync — AD to intranet nightly job failing",
    description:
      "Job exits with LDAP error 81. Suspect certificate expiry on bind account. Logs under \\\\share\\sync\\.",
    priority: "High",
    status: "Open",
    createdAt: isoDaysAgo(0, 7),
    userId: "3",
    username: "Alex M.",
    clientName: "Limpopo Economic Development Agency",
    sla: { responseHours: 1, resolveHours: 8 },
    contractorId: CX.at,
    pickedUpAt: hoursAfter(isoDaysAgo(0, 7), 0.5),
    progressUpdates: [pu("22", 0, CX.at, "Cert renewed — nightly job green on staging; prod tonight.", 2)],
    comments: [
      { id: "c22a", userId: "2", username: "Support", comment: "Cert renewed — re-run tonight; monitoring alert set.", createdAt: isoHoursAgo(2) },
    ],
  },
];
