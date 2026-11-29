export interface Role {
  title: string;
  company: string;
  place: string;
  period: string;
  points: string[];
}

export type HighlightVisual = "availability" | "calls" | "columns" | "slots" | "migration";

export interface Highlight {
  title: string;
  body: string;
  visual: HighlightVisual;
}

export const roles: Role[] = [
  {
    title: "Software Development Engineer-1",
    company: "RxMen",
    place: "Delhi",
    period: "Jul 2026 – now",
    points: [
      "Cut the booking dashboard listing from 3.5–8 s to under 300 ms and brought production MySQL CPU down from 90%+.",
      "Built real-time agent availability across 4 microservices and a shared module, with a cron scheduler and a full audit log.",
      "Built a permission-driven column engine with custom labels, order and column-level access, used in 17 admin modules.",
      "Added Redis slot holds with a 10-minute TTL and live Socket.io sync, and fixed a TypeORM bug that showed “0 slots left” on free days.",
    ],
  },
  {
    title: "Software Development Engineer Intern",
    company: "RxMen",
    place: "Delhi",
    period: "Apr – Jul 2026",
    points: [
      "Moved 81 Angular components in 2 apps to V2 microservice APIs, with 20 typed services covering 109 endpoints.",
      "Merged 139 TypeORM entities into one shared module for 6 NestJS services.",
      "Built a CRM telephony platform on CallerDesk: 350+ calls and 1,400+ webhook events a day, live status for 30 agents.",
    ],
  },
  {
    title: "Full Stack Intern",
    company: "Mercato Agency",
    place: "Remote",
    period: "May – Jul 2025",
    points: [
      "Built a responsive e-commerce landing page.",
      "Fixed Meta purchase events that reported expired discount prices, so checkout and ad reports now match exactly.",
    ],
  },
];

export const highlights: Highlight[] = [
  {
    title: "Real-time availability.",
    body: "Agents switch between Busy and Available on their own, across 4 microservices.",
    visual: "availability",
  },
  {
    title: "Live call status.",
    body: "Socket.io pushes updates to 30 agents, with about 90% less polling.",
    visual: "calls",
  },
  {
    title: "Columns admins control.",
    body: "Labels, order and column-level access across 17 admin modules.",
    visual: "columns",
  },
  {
    title: "No double bookings.",
    body: "Redis holds each slot for 10 minutes, so two people can’t book it at once.",
    visual: "slots",
  },
  {
    title: "V1 to V2.",
    body: "81 Angular components and 109 endpoints moved to microservice APIs.",
    visual: "migration",
  },
];

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Graphic Era Hill University, Dehradun",
  period: "2022 – 2026",
} as const;

export const caseSteps = [
  { title: "Removed 11 correlated subqueries", body: "Each one ran again for every booking row." },
  { title: "Dropped a JSON_CONTAINS join", body: "It multiplied rows into a cartesian product." },
  { title: "Batched indexed lookups", body: "Related data now comes in a few indexed batches, not per row." },
] as const;
