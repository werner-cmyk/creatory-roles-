import { CreatoryRole, TaskRoutingCategory, EscalationRule, SharedResponsibility, WorkflowStep, DutySearchResult } from '../types';

export const CORE_OPERATING_PRINCIPLES = [
  "The Account Manager manages the client.",
  "The Agency Manager manages the agency and the workflow.",
  "The Creative Director manages creative direction and quality.",
  "The Fulfillment Team executes the work.",
  "Fulfillment team members do not accept work directly from clients.",
  "All client feedback goes through the Account Manager.",
  "All work is assigned through the Agency Manager.",
  "All important creative work is approved by the Creative Director.",
  "No work starts without a clear brief, scope, owner and deadline."
];

export const CREATORY_ROLES: CreatoryRole[] = [
  {
    id: "board-of-directors",
    title: "Board of Directors",
    team: "Board of Directors",
    mainObjective: "Provide strategic direction, governance and financial oversight without becoming involved in daily agency operations.",
    responsibilities: [
      "Set the agency's strategic direction",
      "Review financial performance and cash flow",
      "Review major risks and operational concerns",
      "Approve annual budgets and major investments",
      "Approve senior appointments and remuneration",
      "Approve major structural or service changes",
      "Protect the long-term value of Creatory",
      "Resolve serious disputes that cannot be resolved operationally"
    ],
    outcomes: [
      "Long-term financial solvency and agency equity growth",
      "Clear strategic roadmap and annual budget governance",
      "Risk mitigation and high-level dispute resolution",
      "Executive talent retention and strategic structure alignment"
    ],
    authorityOver: [
      "Annual budgets and capital investments",
      "Senior appointments and remuneration",
      "Major agency structural and service shifts",
      "Ultimate dispute escalation"
    ],
    doesNotDo: [
      "Manage daily client communication",
      "Handle routine agency tasks",
      "Approve creative work or concepts",
      "Supervise daily staff or fulfillment operations"
    ],
    reportsTo: "Shareholders / Board Chair",
    tagColor: "slate"
  },
  {
    id: "creative-director",
    title: "Creative Director",
    team: "Brand Management Team",
    mainObjective: "Make sure the work is excellent.",
    responsibilities: [
      "Set the creative direction for campaigns and client brands",
      "Develop campaign concepts and creative ideas",
      "Translate approved strategies into creative direction",
      "Approve messaging, visual direction, scripts and campaign themes",
      "Perform final internal quality control",
      "Protect brand consistency across design, video, advertising and websites",
      "Give feedback and guidance to the Fulfillment Team",
      "Mentor the creative team",
      "Lead creative pitches and major proposals",
      "Assist with new-business sales",
      "Maintain important senior client relationships",
      "Help resolve serious creative or client relationship problems",
      "Identify creative opportunities for growing client accounts"
    ],
    outcomes: [
      "Industry-leading creative output and brand aesthetic consistency",
      "High client retention driven by compelling campaign concepts",
      "Elevated creative skills and execution across fulfillment staff",
      "Successful new-business pitch win rates and campaign expansions"
    ],
    authorityOver: [
      "Creative concepts and ideation",
      "Creative quality and final visual/copy standard",
      "Brand consistency across all channels",
      "Messaging and tone of voice",
      "Deciding whether creative work is ready to present to the client"
    ],
    doesNotDo: [
      "Manage routine client communication",
      "Assign work directly to the Fulfillment Team",
      "Promise deadlines without consulting the Agency Manager",
      "Manage formal HR or staff discipline",
      "Control project scope or agency profitability"
    ],
    reportsTo: "Board of Directors",
    tagColor: "purple"
  },
  {
    id: "agency-manager",
    title: "Agency Manager",
    team: "Brand Management Team",
    mainObjective: "Make sure the agency runs properly.",
    responsibilities: [
      "Manage the agency's overall operational performance",
      "Assign all work to the Fulfillment Team",
      "Manage project timelines and deadlines",
      "Manage capacity and workload across the team",
      "Prioritise projects and tasks",
      "Reject incomplete briefs before work begins",
      "Ensure every task has an owner, deadline and status",
      "Manage project scope and revision cycles",
      "Identify and prevent over-servicing",
      "Monitor client and project profitability",
      "Approve operational deadlines",
      "Manage pricing, quotations and contracts",
      "Coordinate outsourced finance and bookkeeping",
      "Monitor invoicing and overdue payments",
      "Manage staff performance and KPIs",
      "Handle HR, leave, conduct and disciplinary matters",
      "Lead recruitment and hiring",
      "Decide when to employ, outsource or use freelancers",
      "Own the project-management system and workflows",
      "Maintain SOPs, templates and internal processes",
      "Escalate serious financial or operational matters to the Board"
    ],
    outcomes: [
      "100% on-time project delivery and zero capacity bottlenecks",
      "Project profitability, zero scope creep, and accurate time tracking",
      "Smooth agency workflow, robust SOP compliance, and clear task ownership",
      "High team morale, performance KPI hit rates, and optimized staffing costs"
    ],
    authorityOver: [
      "Task assignment to fulfillment staff",
      "Priorities, schedules, and delivery deadlines",
      "Team capacity and workload management",
      "Scope management and change control",
      "Staff performance, HR, and leave",
      "Operational systems, SOPs, and processes",
      "Routine freelancer and vendor allocation"
    ],
    doesNotDo: [
      "Make final creative-quality decisions",
      "Manage routine client communication",
      "Change client marketing strategy without approval",
      "Send uncoordinated client feedback directly to fulfillment"
    ],
    reportsTo: "Board of Directors",
    tagColor: "amber"
  },
  {
    id: "account-manager",
    title: "Account Manager",
    team: "Brand Management Team",
    mainObjective: "Make sure clients are properly managed.",
    responsibilities: [
      "Act as the main day-to-day client contact",
      "Lead client onboarding",
      "Collect brand assets, access and required information",
      "Understand the client's goals and approved strategy",
      "Manage the ongoing client relationship",
      "Prepare complete internal briefs for the agency",
      "Collect and consolidate client feedback",
      "Obtain and record client approvals",
      "Manage client meetings and communication",
      "Manage client expectations and response times",
      "Coordinate monthly marketing plans",
      "Collect performance information from specialists",
      "Compile and present monthly reports",
      "Identify client concerns before they become serious",
      "Manage client retention and account renewals",
      "Identify opportunities to grow client accounts (upsells)",
      "Manage offboarding when a client leaves",
      "Handle client concerns as the first escalation point"
    ],
    outcomes: [
      "High client satisfaction (NPS), strong trust, and long-term retention",
      "Thorough, airtight briefs delivered to operations on schedule",
      "Clear, consolidated feedback cycles without miscommunication",
      "Account growth, timely report deliveries, and proactive account expansion"
    ],
    authorityOver: [
      "Routine client communication and relation management",
      "Client meetings and check-ins",
      "Gathering and clarifying client requests",
      "Consolidating client feedback",
      "Obtaining formal client approvals",
      "Escalating client risks and opportunities"
    ],
    doesNotDo: [
      "Assign work directly to fulfillment team members",
      "Promise deadlines without Agency Manager approval",
      "Approve additional work without scope and pricing approval",
      "Give final creative approval",
      "Manage staff performance or discipline"
    ],
    reportsTo: "Board of Directors",
    tagColor: "blue"
  },
  {
    id: "social-media-coordinator",
    title: "Social Media Coordinator",
    team: "Fulfillment Team",
    mainObjective: "Make sure client social media channels are consistently and accurately managed.",
    responsibilities: [
      "Schedule approved social media content",
      "Publish content on the correct accounts and platforms",
      "Draft routine social media captions",
      "Check spelling, links, tags and formatting prior to publishing",
      "Maintain the content calendar",
      "Respond to routine comments and direct messages",
      "Manage community engagement",
      "Escalate complaints, sales leads and sensitive messages",
      "Collect monthly social media data",
      "Identify high-performing and underperforming posts",
      "Organise social media assets and publishing records"
    ],
    outcomes: [
      "Flawless, error-free social post publishing across platforms",
      "Vibrant community engagement and swift response times to inquiries",
      "Organized content calendar and well-documented asset libraries",
      "Accurate monthly social performance data for client reporting"
    ],
    authorityOver: [
      "Accurate scheduling and publishing of approved posts",
      "Routine community engagement and comment moderation within guidelines"
    ],
    doesNotDo: [
      "Own the overall client marketing strategy",
      "Manage the direct client relationship",
      "Provide final creative or brand approval"
    ],
    reportsTo: "Agency Manager (Operationally)",
    tagColor: "emerald"
  },
  {
    id: "paid-ads-coordinator",
    title: "Paid Ads Coordinator",
    team: "Fulfillment Team",
    mainObjective: "Make sure paid advertising campaigns are correctly built, monitored and optimised.",
    responsibilities: [
      "Build campaigns on Meta, Google and other approved platforms",
      "Set up campaign objectives, audiences, budgets and schedules",
      "Draft performance-focused ad-copy variations",
      "Perform thorough campaign-launch checks",
      "Check destination links, tracking and conversion events",
      "Monitor campaign spend and daily performance",
      "Optimise audiences, placements, bids and creative variations",
      "Pause underperforming adverts within agreed rules",
      "Identify which creative and messaging are converting",
      "Supply performance data and insights for client reports",
      "Request new creative when existing adverts become ineffective (ad fatigue)",
      "Work with IT & Websites on tracking and landing page readiness"
    ],
    outcomes: [
      "Optimized ROAS (Return on Ad Spend) and lowered Cost Per Lead/Acquisition",
      "100% accurate tracking, attribution, and pixel setup",
      "Active budget utilization without overspending or pacing errors",
      "Data-backed insights for continuous creative iteration"
    ],
    authorityOver: [
      "Optimising campaigns within an approved objective and budget",
      "Pausing poor-performing ads and reallocating budget between ad sets"
    ],
    doesNotDo: [
      "Change the total client approved ad budget",
      "Promise specific ROI/ROAS results to clients without authorization"
    ],
    reportsTo: "Agency Manager (Operationally)",
    tagColor: "indigo"
  },
  {
    id: "videographer",
    title: "Videographer",
    team: "Fulfillment Team",
    mainObjective: "Produce technically strong, on-brand video content that meets the approved brief.",
    responsibilities: [
      "Translate briefs into shot lists and production plans",
      "Plan locations, people, products and equipment required for shoots",
      "Capture required video footage and high-quality audio",
      "Manage camera, lighting and sound equipment",
      "Edit videos into approved formats and aspect ratios",
      "Create Reels, TikToks, YouTube videos and other video assets",
      "Add approved subtitles, audio overlays and basic motion graphics",
      "Perform technical video and audio quality checks",
      "Organise and back up raw video footage securely",
      "Store final exports correctly in designated asset folders",
      "Flag missing footage or production problems early"
    ],
    outcomes: [
      "Crisp, engaging, broadcast-quality video assets delivered on brief",
      "Smooth shoot execution with thorough shot list coverage",
      "Organized raw footage backups and master export repositories",
      "Punctual delivery of edited assets matching multi-platform specs"
    ],
    authorityOver: [
      "Technical video production, framing, lighting, and audio capture decisions",
      "Editing flow within the approved creative direction"
    ],
    doesNotDo: [
      "Change the core campaign concept unilaterally",
      "Accept additional client work during shoots without AM approval",
      "Promise client delivery dates directly"
    ],
    reportsTo: "Agency Manager (Operationally)",
    tagColor: "rose"
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    team: "Fulfillment Team",
    mainObjective: "Create accurate, on-brand design assets in the correct formats.",
    responsibilities: [
      "Design social media tiles, carousels, and stories",
      "Design advertising creative and display banners",
      "Create campaign materials, pitch decks, and presentations",
      "Create approved website graphic elements and UI assets",
      "Follow creative briefs and client brand guidelines strictly",
      "Prepare platform and size variations (e.g. 1:1, 9:16, 16:9)",
      "Implement consolidated revisions provided by AM",
      "Check spelling, alignment, sizing and file export specs",
      "Prepare print-ready (CMYK/bleed) and digital-ready files",
      "Organise editable design files (Figma/Adobe) and templates",
      "Flag unclear or contradictory briefs to the Agency Manager"
    ],
    outcomes: [
      "Visually stunning, pixel-perfect design assets that honor brand guidelines",
      "Zero typographical or sizing errors on published artwork",
      "Well-structured editable master templates and design files",
      "Fast turnaround on resized platform variations"
    ],
    authorityOver: [
      "Technical design decisions, typography alignment, and visual balance within approved direction"
    ],
    doesNotDo: [
      "Accept direct client feedback or change client strategy",
      "Provide final creative approval on campaign themes"
    ],
    reportsTo: "Agency Manager (Operationally)",
    tagColor: "cyan"
  },
  {
    id: "it-and-websites",
    title: "IT & Websites",
    team: "Fulfillment Team",
    mainObjective: "Make sure websites and connected marketing systems are functional, secure and trackable.",
    responsibilities: [
      "Build and update approved website pages",
      "Build high-converting landing pages and lead forms",
      "Update website content and copy changes",
      "Manage routine hosting, domains, DNS and SSL certificates",
      "Manage website security, backups and routine maintenance",
      "Set up platform access, software user permissions, and tool credentials",
      "Implement Google Analytics 4, Meta Pixels, and conversion tracking",
      "Manage Google Tag Manager and third-party integrations",
      "Troubleshoot website bugs, form submission failures, and speed issues",
      "Test website changes thoroughly across mobile and desktop before release",
      "Support the Paid Ads Coordinator with tracking and event validation",
      "Document access credentials, changes and technical SOPs",
      "Escalate security breaches or advanced custom development challenges"
    ],
    outcomes: [
      "99.9% website uptime, fast loading speeds, and robust security",
      "100% reliable lead form submissions and analytics conversion tracking",
      "Flawless landing page responsive rendering across all viewports",
      "Up-to-date domain, DNS, and integrations documentation"
    ],
    authorityOver: [
      "Technical web implementation, hosting configuration, and code optimization within brief"
    ],
    doesNotDo: [
      "Make unapproved backend architectural or domain changes",
      "Promise complex custom dev features without scope approval",
      "Approve visual creative or brand design"
    ],
    reportsTo: "Agency Manager (Operationally)",
    tagColor: "teal"
  }
];

export const TASK_ROUTING_CATEGORIES: TaskRoutingCategory[] = [
  {
    id: "client-communication",
    name: "Client Communication & Management",
    description: "Briefs, feedback, client meetings, approvals, monthly reports, onboarding, retention, renewals, complaints.",
    primaryRole: "Account Manager",
    keyDuties: [
      "Client onboarding and asset collection",
      "Preparing complete internal briefs",
      "Consolidating client feedback & recording approvals",
      "Monthly performance report presentations",
      "Client complaints & retention risk management"
    ],
    icon: "MessageSquare"
  },
  {
    id: "timelines-and-operations",
    name: "Timelines, Capacity & Operations",
    description: "Deadlines, task assignment, capacity, workload, scope control, profitability, pricing, contracts, HR, SOPs.",
    primaryRole: "Agency Manager",
    keyDuties: [
      "Assigning all work to fulfillment team",
      "Setting and approving operational deadlines",
      "Managing scope creep and revision limits",
      "Reviewing project profitability and pricing",
      "HR, leave, hiring, and team performance"
    ],
    icon: "Calendar"
  },
  {
    id: "creative-and-direction",
    name: "Creative Concepts & Quality",
    description: "Campaign ideas, visual direction, scripts, brand consistency, creative quality control, pitches, final creative sign-off.",
    primaryRole: "Creative Director",
    keyDuties: [
      "Developing campaign themes and concepts",
      "Setting brand visual and tone guidelines",
      "Final internal creative quality approval",
      "Leading creative pitches & proposal concepts",
      "Mentoring designers, videographers, and copywriters"
    ],
    icon: "Palette"
  },
  {
    id: "social-media",
    name: "Social Media Management",
    description: "Scheduling posts, publishing content, routine captions, comment moderation, community engagement, monthly social stats.",
    primaryRole: "Social Media Coordinator",
    keyDuties: [
      "Publishing approved content on correct handles",
      "Drafting routine captions & checking links/tags",
      "Community engagement & comment responses",
      "Maintaining content calendar",
      "Escalate sensitive DMs and sales leads"
    ],
    icon: "Share2"
  },
  {
    id: "paid-ads",
    name: "Paid Ads & Performance",
    description: "Meta Ads, Google Ads, campaign setup, ad copy variations, budget optimization, audience targeting, ROAS.",
    primaryRole: "Paid Ads Coordinator",
    keyDuties: [
      "Building campaigns on Meta & Google Ads",
      "Drafting performance ad copy variations",
      "Optimizing bids, placements, and audiences",
      "Monitoring spend and pausing low-ROAS ads",
      "Providing ad insights for monthly client reports"
    ],
    icon: "TrendingUp"
  },
  {
    id: "video-production",
    name: "Video & Filming",
    description: "Filming shoots, shot lists, video editing, Reels/TikToks/YouTube, subtitles, audio mastering, raw footage backup.",
    primaryRole: "Videographer",
    keyDuties: [
      "Planning shot lists, locations & lighting",
      "Filming video footage and capturing crisp audio",
      "Editing videos for social formats (9:16 / 16:9)",
      "Adding approved captions, audio & motion graphics",
      "Archiving raw footage and master exports"
    ],
    icon: "Video"
  },
  {
    id: "graphic-design",
    name: "Graphic & Asset Design",
    description: "Social graphics, carousels, ad designs, brand presentations, resize variations, artwork, print-ready files.",
    primaryRole: "Graphic Designer",
    keyDuties: [
      "Designing social media tiles and ad graphics",
      "Creating brand pitch decks & web graphics",
      "Exporting exact platform size variations",
      "Preparing print-ready CMYK/bleed files",
      "Organizing editable master design templates"
    ],
    icon: "Layout"
  },
  {
    id: "it-websites",
    name: "IT, Websites & Tracking",
    description: "Website updates, landing pages, forms, domains, hosting, GA4 pixels, Tag Manager, integrations, technical access.",
    primaryRole: "IT & Websites",
    keyDuties: [
      "Building & updating landing pages and forms",
      "Domain, DNS, hosting, and SSL maintenance",
      "Implementing GA4, Meta Pixels & Tag Manager",
      "Testing web forms & mobile responsiveness",
      "Software credentials & platform permissions"
    ],
    icon: "Globe"
  }
];

export const ESCALATION_RULES: EscalationRule[] = [
  {
    id: "client-concern",
    concernType: "Routine Client Concern or Query",
    primaryRole: "Account Manager",
    reason: "The Account Manager is the primary client contact and owner of client satisfaction."
  },
  {
    id: "serious-client-relationship",
    concernType: "Serious Client Relationship or Creative Dispute",
    primaryRole: "Creative Director",
    secondaryEscalation: "Board of Directors",
    reason: "The Creative Director maintains senior client relationships and protects creative integrity."
  },
  {
    id: "deadline-scope-budget",
    concernType: "Deadline, Scope, Budget, or Operational Concern",
    primaryRole: "Agency Manager",
    reason: "The Agency Manager owns timelines, team capacity, pricing, contracts, and agency profitability."
  },
  {
    id: "staff-performance",
    concernType: "Staff Conduct or Performance Concern",
    primaryRole: "Agency Manager",
    reason: "The Agency Manager manages staff KPIs, HR, leave, conduct, and team discipline."
  },
  {
    id: "creative-disagreement",
    concernType: "Creative Quality Disagreement",
    primaryRole: "Creative Director",
    reason: "The Creative Director has sole final authority over creative quality and brand consistency."
  },
  {
    id: "major-financial-legal",
    concernType: "Major Financial, Legal, Strategic, or Reputational Crisis",
    primaryRole: "Board of Directors",
    reason: "The Board provides governance, risk oversight, capital protection, and ultimate dispute resolution."
  }
];

export const SHARED_RESPONSIBILITIES: SharedResponsibility[] = [
  {
    id: "content-coordination",
    title: "Content Coordination",
    description: "Content creation flows through multiple roles rather than a single position.",
    breakdown: [
      { role: "Account Manager", specificDuty: "Gathers client planning, key brand info, and monthly marketing priorities." },
      { role: "Agency Manager", specificDuty: "Schedules production, checks team capacity, and assigns fulfillment tasks." },
      { role: "Creative Director", specificDuty: "Develops core concepts, messaging angles, and overall visual direction." },
      { role: "Videographer", specificDuty: "Plans shot lists, shoots, and edits video assets." },
      { role: "Social Media Coordinator", specificDuty: "Drafts routine captions, schedules posts, and manages community publishing." }
    ]
  },
  {
    id: "copywriting",
    title: "Copywriting",
    description: "Copywriting is distributed according to context and performance requirements.",
    breakdown: [
      { role: "Social Media Coordinator", specificDuty: "Drafts routine social media post captions." },
      { role: "Paid Ads Coordinator", specificDuty: "Drafts high-converting, performance-focused ad-copy variations." },
      { role: "Creative Director", specificDuty: "Crafts high-level campaign messaging, main headlines, brand taglines, and video scripts." },
      { role: "External Specialist", specificDuty: "Contracted for major long-form copywriting, technical whitepapers, or brand overhauls." }
    ]
  },
  {
    id: "external-strategy",
    title: "External Strategy Support",
    description: "When a client lacks a strategy, strategy is outsourced as a project.",
    breakdown: [
      { role: "Account Manager", specificDuty: "Coordinates client inputs, meetings, and information gathering." },
      { role: "Creative Director", specificDuty: "Reviews strategy quality and translates approved strategy into creative direction." },
      { role: "Agency Manager", specificDuty: "Manages freelancer/agency scope, cost, contracts, and delivery deadline." }
    ]
  },
  {
    id: "finance-bookkeeping",
    title: "Finance & Bookkeeping",
    description: "Financial execution is outsourced, but internal accountability remains strictly with management.",
    breakdown: [
      { role: "Outsourced Finance Provider", specificDuty: "Executes bookkeeping, payroll processing, invoicing support, management accounts, and tax returns." },
      { role: "Agency Manager", specificDuty: "Internally accountable for reviewing financial reports, approving client quotes/invoices, and chasing overdue payments." },
      { role: "Board of Directors", specificDuty: "Approves annual budgets, major capital investments, and reviews quarterly cash flow." }
    ]
  }
];

export const STANDARD_WORKFLOW: WorkflowStep[] = [
  { stepNumber: 1, title: "Client Communication", actor: "Account Manager", description: "The client communicates with the Account Manager." },
  { stepNumber: 2, title: "Brief Preparation", actor: "Account Manager", description: "The Account Manager gathers information and prepares a complete internal brief." },
  { stepNumber: 3, title: "Operational Check", actor: "Agency Manager", description: "The Agency Manager checks scope, team capacity, profitability, and delivery deadline." },
  { stepNumber: 4, title: "Creative Direction", actor: "Creative Director", description: "The Creative Director sets or confirms the creative concepts and brand direction." },
  { stepNumber: 5, title: "Task Assignment", actor: "Agency Manager", description: "The Agency Manager assigns work to the Fulfillment Team with clear deadlines." },
  { stepNumber: 6, title: "Execution", actor: "Fulfillment Team", description: "Specialists execute the work (Design, Video, Ads, Web, Social) according to brief." },
  { stepNumber: 7, title: "Creative QC & Approval", actor: "Creative Director", description: "The Creative Director performs final quality check and approves output before presentation." },
  { stepNumber: 8, title: "Client Presentation", actor: "Account Manager", description: "The Account Manager presents the approved creative work to the client." },
  { stepNumber: 9, title: "Feedback Loop", actor: "Account Manager", description: "Client feedback is collected, consolidated, and brought back through the Account Manager." },
  { stepNumber: 10, title: "Revision Scheduling", actor: "Agency Manager", description: "The Agency Manager checks revision scope limits and schedules approved rework." }
];

// Pre-indexed duty search repository to give lightning-fast, detailed RACI answers
export const PRE_INDEXED_DUTIES: DutySearchResult[] = [
  {
    query: "client communication feedback complaints onboarding reports",
    duty: "Client Onboarding, Routine Communication, Feedback & Reports",
    primaryRole: "Account Manager",
    whyBelongs: "The Account Manager owns the client relationship, client trust, communication flow, and onboarding experience.",
    whoExecutes: "Account Manager",
    whoAccountable: "Account Manager",
    whoApproves: "Account Manager (for client presentation) / Creative Director (for creative standard)",
    whoConsultedInformed: "Agency Manager (for capacity/timelines) and Fulfillment Specialists (for insights)",
    reportsTo: "Board of Directors",
    workflowHandover: "Collects client requirements -> Creates complete internal brief -> Hands over brief to Agency Manager.",
    importantBoundaries: "Does NOT assign work directly to fulfillment, promise unapproved deadlines, or give final creative sign-off.",
    outcomes: ["High client NPS", "Complete internal briefs", "Zero direct client pressure on fulfillment staff"],
    overlapDistinction: {
      clientOwner: "Account Manager",
      operationalOwner: "Agency Manager",
      creativeOwner: "Creative Director",
      executionOwner: "Fulfillment Team"
    }
  },
  {
    query: "task assignment deadlines timelines capacity HR leave scope profitability pricing contracts",
    duty: "Task Assignment, Timelines, Capacity Management, Pricing & HR",
    primaryRole: "Agency Manager",
    whyBelongs: "The Agency Manager owns overall agency operational performance, staff utilization, profit margins, and workflow efficiency.",
    whoExecutes: "Agency Manager",
    whoAccountable: "Agency Manager",
    whoApproves: "Agency Manager (for operational deadlines, quotes, and contracts)",
    whoConsultedInformed: "Account Manager (for client priorities) and Creative Director (for creative time requirements)",
    reportsTo: "Board of Directors",
    workflowHandover: "Receives brief from AM -> Validates scope/capacity -> Assigns task with owner, deadline, and priority to Fulfillment.",
    importantBoundaries: "Does NOT make final creative quality calls or manage routine client communication.",
    outcomes: ["100% on-time project delivery", "Target project profitability", "No scope creep"],
    overlapDistinction: {
      clientOwner: "Account Manager",
      operationalOwner: "Agency Manager",
      creativeOwner: "Creative Director",
      executionOwner: "Fulfillment Team"
    }
  },
  {
    query: "creative concepts design quality messaging brand consistency scripts quality control pitches",
    duty: "Creative Concepts, Quality Control, Brand Consistency & Pitch Direction",
    primaryRole: "Creative Director",
    whyBelongs: "The Creative Director is responsible for ensuring agency work is excellent and brand direction is compelling.",
    whoExecutes: "Creative Director (for high-level strategy/concepts) & Fulfillment Team (for execution)",
    whoAccountable: "Creative Director",
    whoApproves: "Creative Director (sole final authority over creative output and ready-to-present status)",
    whoConsultedInformed: "Account Manager (for client goals) and Agency Manager (for production feasibility)",
    reportsTo: "Board of Directors",
    workflowHandover: "Receives brief context -> Establishes creative direction -> Guides fulfillment -> Conducts final internal QC before presentation.",
    importantBoundaries: "Does NOT manage routine client calls, assign tasks directly bypassing AM, or guarantee deadlines without AM.",
    outcomes: ["Award-winning creative excellence", "Consistent brand guidelines", "Higher pitch conversion rate"],
    overlapDistinction: {
      clientOwner: "Account Manager",
      operationalOwner: "Agency Manager",
      creativeOwner: "Creative Director",
      executionOwner: "Fulfillment Team"
    }
  },
  {
    query: "social media scheduling publishing captions comment moderation content calendar community",
    duty: "Social Media Content Scheduling, Publishing & Community Management",
    primaryRole: "Social Media Coordinator",
    whyBelongs: "Specialist role dedicated to consistent, error-free social media publishing and active audience engagement.",
    whoExecutes: "Social Media Coordinator",
    whoAccountable: "Social Media Coordinator (for accurate publishing & routine engagement) / Agency Manager (operationally)",
    whoApproves: "Creative Director (for visual/copy direction) & Account Manager (for client post sign-off)",
    whoConsultedInformed: "Account Manager (for campaign priorities) and Graphic Designer/Videographer (for assets)",
    reportsTo: "Agency Manager (Operationally)",
    workflowHandover: "Receives approved design/video assets -> Drafts routine captions -> Obtains sign-off -> Schedules and monitors posts.",
    importantBoundaries: "Does NOT own client strategy, manage client relationships directly, or alter approved artwork.",
    outcomes: ["100% accurate, on-time social posting", "High comment engagement rate", "Organized publishing calendar"],
    overlapDistinction: {
      clientOwner: "Account Manager",
      operationalOwner: "Agency Manager",
      creativeOwner: "Creative Director",
      executionOwner: "Social Media Coordinator"
    }
  },
  {
    query: "paid ads meta google ads ad copy campaign optimization ROAS CPL tracking event setup",
    duty: "Paid Advertising Setup, Monitoring, Copy Variations & Budget Optimization",
    primaryRole: "Paid Ads Coordinator",
    whyBelongs: "Technical specialist accountable for turning client ad spend into measurable conversions and ROI.",
    whoExecutes: "Paid Ads Coordinator",
    whoAccountable: "Paid Ads Coordinator (for campaign performance) / Agency Manager (for budget allocation governance)",
    whoApproves: "Creative Director (for ad copy & visual branding) & Account Manager (for overall budget & offer)",
    whoConsultedInformed: "IT & Websites (for pixel/tracking validation) and Account Manager (for performance metrics)",
    reportsTo: "Agency Manager (Operationally)",
    workflowHandover: "Receives target offer & budget -> Builds campaigns & ad copy -> Tests links with IT -> Optimizes daily and provides reporting data.",
    importantBoundaries: "Cannot alter total client budget without approval or promise guaranteed revenue results.",
    outcomes: ["Lower Cost Per Lead (CPL)", "High ROAS", "Zero budget pacing errors"],
    overlapDistinction: {
      clientOwner: "Account Manager",
      operationalOwner: "Agency Manager",
      creativeOwner: "Creative Director",
      executionOwner: "Paid Ads Coordinator"
    }
  },
  {
    query: "videographer video filming shoots shot lists video editing reels tiktok youtube raw footage",
    duty: "Video Production, Filming Shoots & Video Editing",
    primaryRole: "Videographer",
    whyBelongs: "Dedicated production specialist accountable for camera capture, lighting, sound, and polished video editing.",
    whoExecutes: "Videographer",
    whoAccountable: "Videographer (for technical video quality & output) / Agency Manager (operationally)",
    whoApproves: "Creative Director (for artistic concept, tone, and final video cut)",
    whoConsultedInformed: "Account Manager (for shoot logistics & client context) and Social Media Coordinator (for platform specs)",
    reportsTo: "Agency Manager (Operationally)",
    workflowHandover: "Receives brief -> Prepares shot list -> Conducts shoot -> Edits video with audio/subtitles -> Delivers master exports to Agency Manager/CD.",
    importantBoundaries: "Cannot change campaign concept, take on extra unscheduled client work on set, or promise delivery dates directly.",
    outcomes: ["High-impact video content", "Crystal clear audio", "Secure raw footage archiving"],
    overlapDistinction: {
      clientOwner: "Account Manager",
      operationalOwner: "Agency Manager",
      creativeOwner: "Creative Director",
      executionOwner: "Videographer"
    }
  },
  {
    query: "graphic designer social tiles carousels ad creative brand presentations resize print files artwork",
    duty: "Graphic Design, Ad Creatives & Brand Asset Variations",
    primaryRole: "Graphic Designer",
    whyBelongs: "Visual design specialist responsible for pixel-perfect, on-brand artwork across digital and print touchpoints.",
    whoExecutes: "Graphic Designer",
    whoAccountable: "Graphic Designer (for execution accuracy) / Agency Manager (operationally)",
    whoApproves: "Creative Director (for visual aesthetics & brand alignment)",
    whoConsultedInformed: "Paid Ads Coordinator (for ad formats) and Social Media Coordinator (for content sizing)",
    reportsTo: "Agency Manager (Operationally)",
    workflowHandover: "Receives brief & brand assets -> Designs graphics -> Implements CD feedback -> Prepares export variations and editable files.",
    importantBoundaries: "Cannot take direct client feedback, alter brand strategy, or bypass CD creative approval.",
    outcomes: ["Pixel-perfect graphics", "Zero spelling/alignment errors", "Organized Figma/Adobe files"],
    overlapDistinction: {
      clientOwner: "Account Manager",
      operationalOwner: "Agency Manager",
      creativeOwner: "Creative Director",
      executionOwner: "Graphic Designer"
    }
  },
  {
    query: "it websites landing pages forms domains hosting dns ssl GA4 meta pixels tag manager security",
    duty: "Website Development, Landing Pages, Lead Forms & Technical Tracking",
    primaryRole: "IT & Websites",
    whyBelongs: "Technical infrastructure specialist responsible for site performance, uptime, tracking pixels, and web lead flow.",
    whoExecutes: "IT & Websites",
    whoAccountable: "IT & Websites (for technical functionality & tracking) / Agency Manager (operationally)",
    whoApproves: "Agency Manager (for technical scope) & Creative Director (for web visual design)",
    whoConsultedInformed: "Paid Ads Coordinator (for tracking/event setup) and Graphic Designer (for UI assets)",
    reportsTo: "Agency Manager (Operationally)",
    workflowHandover: "Receives web brief -> Builds/updates landing pages & forms -> Implements pixels & tracking -> Conducts QA -> Launches.",
    importantBoundaries: "Cannot make unapproved server architecture changes or promise complex custom dev without scope review.",
    outcomes: ["99.9% site uptime", "Fast load times", "100% accurate lead tracking"],
    overlapDistinction: {
      clientOwner: "Account Manager",
      operationalOwner: "Agency Manager",
      creativeOwner: "Creative Director",
      executionOwner: "IT & Websites"
    }
  }
];
