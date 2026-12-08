// Edit your content here.
export const PROFILE = {
  name: "Alex Rivera",
  role: "Software engineer",
  email: "hello@alexrivera.dev",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
};

export const TIMELINE = [
  { year: "2019", title: "Wrote my first program", text: "A script to split restaurant bills for friends. It worked. Mostly." },
  { year: "2021", title: "Computer science degree", text: "Focused on human-computer interaction and databases." },
  { year: "2022", title: "Engineering intern, small product studio", text: "Shipped my first feature to real users and learned to love code review." },
  { year: "2024", title: "Frontend engineer", text: "Led the rebuild of a customer dashboard used every day." },
  { year: "2026", title: "Software engineer", text: "Designing, building and running products end to end, from first sketch to production." },
];

// kind picks which mock screen is drawn: "list" | "chart" | "map" | "term"
export const PROJECTS = [
  { name: "Fieldnote", url: "fieldnote.app", kind: "list", color: "#2e7d5b", summary: "An offline-first notes app for field researchers who work far from signal.", problem: "Researchers lost notes when their connection dropped.", built: "A mobile app that saves locally and syncs safely when back online.", result: "Used by a small research group through a full season of field work.", tags: ["React Native", "TypeScript", "Node", "Postgres"] },
  { name: "Tally", url: "tally.money", kind: "chart", color: "#e0115f", summary: "A budgeting dashboard that shows where the month went at a glance.", problem: "Spreadsheets made shared household budgets a chore.", built: "A web app with bank CSV import, categories and monthly charts.", result: "My most-used side project; friends still ask for features.", tags: ["Next.js", "React", "TypeScript", "Postgres", "Figma"] },
  { name: "Waypoint", url: "waypoint.trails", kind: "map", color: "#f08a24", summary: "A trail planner that shows distance and climb for every route.", problem: "Planning a hike meant juggling three different map apps.", built: "A map tool to draw routes, see the elevation profile and share a link.", result: "Grew from a weekend hack into my favourite thing to demo.", tags: ["React", "Mapbox", "Node", "Python"] },
  { name: "tiny-queue", url: "github.com/tiny-queue", kind: "term", color: "#5b6cff", summary: "A small open-source job queue for Node, with retries built in.", problem: "Existing queues were heavy for small apps.", built: "A tiny library with retries, backoff and a readable API.", result: "Open source, documented and covered by tests.", tags: ["Node", "TypeScript", "Postgres"] },
];

export const SKILLS = ["React", "TypeScript", "Next.js", "Node", "Postgres", "React Native", "Mapbox", "Python", "Figma"];
