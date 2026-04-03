export type SystemImage = {
  src: string;
  alt: string;
};

export type ImpactIconKey =
  | "timer"
  | "shield"
  | "users"
  | "clock"
  | "bolt"
  | "layers"
  | "file"
  | "rocket"
  | "sparkles"
  | "repeat";

export type ImpactGraphic = {
  main: string;
  label: string;
  iconKey: ImpactIconKey;
};

export type ArchitectureBlock = {
  frontend: string[];
  backend: string[];
  automation: string[];
  reporting: string[];
};

export type PortfolioProject = {
  id: string;
  title: string;
  contextProblem: string;
  solutionBusinessResult: string;
  architecture: ArchitectureBlock;
  images: SystemImage[];
  impact: {
    primary: ImpactGraphic;
    secondary: ImpactGraphic;
  };
  tech: string[];
};

const GAS = "Google Apps Script (GAS)";
const SUPABASE = "Supabase";
const GOOGLE_SHEETS = "Google Sheets";

export const PROJECTS: PortfolioProject[] = [
  {
    id: "lims",
    title: "Laboratory Information Management System (LIMS)",
    contextProblem:
      "In lab operations, sample tracking and QC checks were spread across spreadsheets and siloed tools, creating audit risk and slow turnaround.",
    solutionBusinessResult:
      "An integrated LIMS that organizes workflows and roles, with automated handoffs that reduce manual errors and speed up end-to-end traceability for compliance and reporting.",
    architecture: {
      frontend: ["Operational workflow dashboards and review queues"],
      backend: ["Supabase data model", "GAS sync & orchestration"],
      automation: ["Automation-driven handoffs between intake, QC, and release steps"],
      reporting: ["Audit-ready exports and operational reporting views"],
    },
    images: [
      {
        src: "/SystemPortfolioPictures/LIMS - POS.png",
        alt: "LIMS - POS",
      },
      {
        src: "/SystemPortfolioPictures/LIMS - OPERATIONS.png",
        alt: "LIMS - OPERATIONS",
      },
      {
        src: "/SystemPortfolioPictures/LIMS - RELEASING.png",
        alt: "LIMS - RELEASING",
      },
    ],
    impact: {
      primary: {
        main: "40%",
        label: "Faster Turnaround",
        iconKey: "timer",
      },
      secondary: {
        main: "0",
        label: "Manual Errors",
        iconKey: "shield",
      },
    },
    tech: [GAS, SUPABASE, GOOGLE_SHEETS],
  },
  {
    id: "corporate-result-portal",
    title: "Corporate Result Portal",
    contextProblem:
      "Corporate clients needed a consistent way to retrieve standardized results, but delivery was fragmented across emails and manual follow-ups.",
    solutionBusinessResult:
      "A secure, branded portal with authenticated access history and self-serve downloads for approved users—cutting back-and-forth and improving delivery speed and transparency.",
    architecture: {
      frontend: ["Client portal experiences and branded delivery screens"],
      backend: ["Supabase access control", "GAS-driven data sync"],
      automation: ["Webhook-driven coordination for delivery and notifications"],
      reporting: ["Access logging and audit-friendly history views"],
    },
    images: [
      {
        src: "/SystemPortfolioPictures/Corporate Result Portal - Home Page.png",
        alt: "Corporate Result Portal - Home Page",
      },
      {
        src: "/SystemPortfolioPictures/Corporate Result Portal - Employee Records.png",
        alt: "Corporate Result Portal - Employee Records",
      },
      {
        src: "/SystemPortfolioPictures/Corporate Result Portal - Health Analytics.png",
        alt: "Corporate Result Portal - Health Analytics",
      },
    ],
    impact: {
      primary: {
        main: "65%",
        label: "Less HR Inquiries",
        iconKey: "users",
      },
      secondary: {
        main: "24/7",
        label: "Access",
        iconKey: "clock",
      },
    },
    tech: [GAS, SUPABASE, GOOGLE_SHEETS],
  },
  {
    id: "crm",
    title: "CRM System",
    contextProblem:
      "Leads and follow-ups were scattered across inboxes and ad hoc lists, so pipeline truth quickly became stale and forecasting was unreliable.",
    solutionBusinessResult:
      "A centralized CRM that organizes pipeline stages and tasks and connects actions to real customer touchpoints—improving follow-up speed and creating a single source of truth for the revenue team.",
    architecture: {
      frontend: ["Sales pipeline dashboards and command center workflows"],
      backend: ["Supabase persistence", "GAS sync and reconciliation"],
      automation: ["Workflow-triggered reminders and routing"],
      reporting: ["Operational views for quoting speed and progress tracking"],
    },
    images: [
      {
        src: "/SystemPortfolioPictures/CRM - Dashboard.png",
        alt: "CRM - Dashboard",
      },
      {
        src: "/SystemPortfolioPictures/CRM - Command Center.png",
        alt: "CRM - Command Center",
      },
      {
        src: "/SystemPortfolioPictures/CRM - System Generated Quotation.png",
        alt: "CRM - System Generated Quotation",
      },
    ],
    impact: {
      primary: {
        main: "80%",
        label: "Faster Quoting",
        iconKey: "bolt",
      },
      secondary: {
        main: "Automated",
        label: "Merging",
        iconKey: "layers",
      },
    },
    tech: [GAS, SUPABASE, GOOGLE_SHEETS],
  },
  {
    id: "medical-coding-extension",
    title: "Medical Coding AI Extension",
    contextProblem:
      "Clinicians and coders context-switched constantly between EHR screens and reference tools, slowing documentation.",
    solutionBusinessResult:
      "A browser extension that surfaces coding assistance and structured lookups, accelerating filing and helping maintain HIPAA-aligned workflows.",
    architecture: {
      frontend: ["Browser extension UI for lookups and assistive drafting"],
      backend: ["Supabase storage and workflow orchestration via GAS"],
      automation: ["AI-assisted filing and structured output generation"],
      reporting: ["Compliance-friendly outputs and documentation exports"],
    },
    images: [
      {
        src: "/SystemPortfolioPictures/MedCoder - MedCoder Interface.png",
        alt: "MedCoder - MedCoder Interface",
      },
      {
        src: "/SystemPortfolioPictures/MedCoder - CPT Codes.png",
        alt: "MedCoder - CPT Codes",
      },
    ],
    impact: {
      primary: {
        main: "50%",
        label: "Faster Filing",
        iconKey: "file",
      },
      secondary: {
        main: "HIPAA",
        label: "Compliant",
        iconKey: "shield",
      },
    },
    tech: [GAS, SUPABASE, GOOGLE_SHEETS, "Cerebras AI", "Browser Extension"],
  },
  {
    id: "job-application-tool",
    title: "Job Application Tool",
    contextProblem:
      "Candidates lost track of versions, deadlines, and follow-ups across many employer portals and spreadsheets.",
    solutionBusinessResult:
      "Hustle consolidates applications into a focused workspace with status tracking, reminders, and AI-tailored job listing analysis to keep momentum moving.",
    architecture: {
      frontend: ["Web app UI for application tracking and analysis"],
      backend: ["Supabase persistence", "GAS-driven synchronization"],
      automation: ["AI-tailored parsing and automated workflow steps"],
      reporting: ["Consolidated job history and progress views"],
    },
    images: [
      {
        src: "/SystemPortfolioPictures/Hustle - The Extension & Web App Interface.png",
        alt: "Hustle - The Extension & Web App Interface",
      },
      {
        src: "/SystemPortfolioPictures/Hustle - Analyzing a Job Listing.png",
        alt: "Hustle - Analyzing a Job Listing",
      },
    ],
    impact: {
      primary: {
        main: "10x",
        label: "Faster Deployment",
        iconKey: "rocket",
      },
      secondary: {
        main: "AI",
        label: "Tailored",
        iconKey: "sparkles",
      },
    },
    tech: [GAS, SUPABASE, GOOGLE_SHEETS, "AI Tailoring"],
  },
  {
    id: "ourmoney",
    title: "OurMoney (Couple's Budgeting)",
    contextProblem:
      "Households struggled to see cash flow and shared goals in one place without over-complicated spreadsheets.",
    solutionBusinessResult:
      "OurMoney brings accounts and goal setting into a simple shared view with rules-based automation that keeps both partners aligned.",
    architecture: {
      frontend: ["Shared budgeting interface for couples"],
      backend: ["Supabase storage", "GAS + Sheets sync orchestration"],
      automation: ["Automated sync and goal-state updates"],
      reporting: ["Shared goals reporting and simple cash-flow summaries"],
    },
    images: [
      {
        src: "/SystemPortfolioPictures/OurMoney - Homepage.jpeg",
        alt: "OurMoney - Homepage",
      },
      {
        src: "/SystemPortfolioPictures/OurMoney - Financial Reports.jpeg",
        alt: "OurMoney - Financial Reports",
      },
      {
        src: "/SystemPortfolioPictures/OurMoney - Goal Setting Page.jpeg",
        alt: "OurMoney - Goal Setting Page",
      },
    ],
    impact: {
      primary: {
        main: "100%",
        label: "Automated Sync",
        iconKey: "repeat",
      },
      secondary: {
        main: "Shared",
        label: "Goals",
        iconKey: "users",
      },
    },
    tech: [GAS, SUPABASE, GOOGLE_SHEETS],
  },
];

export const SYSTEM_OPTIONS = PROJECTS.map((p) => ({
  value: p.id,
  label: p.title,
}));

