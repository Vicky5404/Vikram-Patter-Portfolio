/* Page content and everyday interactions. Edit the lists below to change content. */
const $ = (s) => document.querySelector(s);
const art = (a, b, label, id) => `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="200" fill="url(#${id})"/><g fill="none" stroke="#fff" stroke-opacity=".28">${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="250" cy="40" r="${24 + i * 24}"/>`).join("")}</g><text x="22" y="174" font-family="Anton,Impact" font-size="46" fill="#fff">${label}</text></svg>`;

/* Projects. t: title, c: category (must match a tab), y: where / what, d: summary,
   pts: highlights shown when the card is opened, stack: technologies, url: optional link */
const projects = [
  {
    t: "FlowSync", c: "Real-time", y: "Personal project", art: `<img src="assets/flowsync.webp" alt="FlowSync real-time collaboration platform on a desktop monitor and laptop" width="1408" height="768">`,
    d: "A real-time, multi-tenant project management platform with organizations, Kanban boards, comments, file attachments and notifications: a React 19 SPA backed by a NestJS API of 98 REST endpoints documented in Swagger/OpenAPI.",
    pts: [
      "WebSocket collaboration with Redis pub/sub fan-out across API instances, per-channel access checks, auto-reconnect with exponential backoff and optimistic board updates that roll back on failure.",
      "Two-level tenant isolation: global RBAC guards (5 roles) return 404 for other organizations' data, and composite foreign keys in PostgreSQL block cross-organization links even if the code has a bug.",
      "19-model schema with CHECK constraints, partial and trigram (pg_trgm) indexes, and keyset pagination.",
      "Secure auth: Argon2id hashing, short-lived JWTs, httpOnly refresh token rotation with reuse detection, instant logout via a Redis denylist, and per-IP login rate limits with account lockout.",
      "Separate BullMQ worker (4 queues, 8 cron jobs) for email, notifications, CSV reports and cleanup, with exponential-backoff retries and idempotent schedules.",
      "8-service Docker Compose stack on hardened images; GitHub Actions CI with lint, typecheck, 178 tests (incl. integration tests against real PostgreSQL, Redis and S3) and a migration drift check.",
    ],
    stack: ["TypeScript", "React 19", "NestJS", "PostgreSQL", "Prisma", "Redis", "BullMQ", "WebSockets", "AWS S3", "Docker", "GitHub Actions"],
  },
  {
    t: "TalentStackAI", c: "AI", y: "Personal project", art: `<img src="assets/talentstackai.webp" alt="TalentStackAI recruitment dashboard showing candidate matching" width="1672" height="941">`,
    d: "An AI-powered recruitment platform: recruiters upload CVs (PDF/DOCX) and an LLM pipeline turns each one into a structured profile (skills, experience, education) stored in PostgreSQL.",
    pts: [
      "Hybrid candidate–job matching engine combining pgvector cosine similarity on 1536-dim OpenAI embeddings with skill-overlap and experience scores (configurable 60/25/15 weights).",
      "AI match explanations with score breakdowns and matching/missing skills for recruiter shortlisting.",
      "Reliable LLM output with OpenAI JSON mode and Zod schema validation: invalid responses mark the CV as failed, so no bad data is saved.",
      "15 REST APIs in a modular NestJS backend (auth, candidates, jobs, matching, emails, webhooks) with JWT auth, Swagger docs and a 10-table Prisma schema.",
      "Automated outreach: an email integration plus a webhook that uses AI to classify replies as Interested, Not Interested or Question.",
      "Mock-AI mode (deterministic hash-based embeddings, regex parsing) so the app runs without API keys; Jest unit tests for parsing, validation and similarity logic.",
    ],
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "pgvector", "Prisma", "OpenAI API", "Tailwind CSS", "JWT", "Docker"],
  },
  {
    t: "Enterprise insurance platform", c: "Enterprise", y: "Upscaller", art: `<img src="assets/enterprise-insurance.webp" alt="Enterprise insurance platform with policy purchase flow and key results" width="1672" height="941">`,
    d: "Led full-stack development of an enterprise insurance platform for a leading Canadian insurance provider, supporting 10,000+ concurrent users across policy registration, online purchase and payment flows, and contributing to 15% revenue growth.",
    pts: [
      "Architected and deployed RESTful APIs with Node.js and Express.js; optimized MongoDB queries and data-retrieval patterns to cut front-end load time by 25%.",
      "JWT authentication, input validation, data encryption and PCI-compliant payment gateway integration, with zero reported security breaches.",
      "Database indexing, caching and refactoring that let the platform handle a 5× traffic increase during peak periods.",
    ],
    stack: ["React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "JWT", "PCI-compliant payments"],
  },
  {
    t: "Advisor management module", c: "Enterprise", y: "Upscaller", art: `<img src="assets/advisor-management.webp" alt="Advisor management dashboard with client portfolio, policy tracking and recommendations" width="1672" height="941">`,
    d: "A module that lets insurance advisors manage client portfolios, track policies and deliver personalized recommendations, improving operational efficiency by 30%.",
    pts: [
      "Part of the advisor dashboards of the enterprise insurance platform built for a leading Canadian insurance provider.",
    ],
    stack: ["React.js", "TypeScript", "Node.js", "MongoDB"],
  },
  {
    t: "Travel insurance platform", c: "Enterprise", y: "Upscaller", art: `<img src="assets/travel-insurance.webp" alt="Travel insurance platform dashboard on laptop and phone with integrated supply chain" width="1672" height="941">`,
    d: "Designed and developed a travel insurance platform with an integrated supply chain management system, reducing processing time by 40%.",
    pts: [],
    stack: [],
  },
  {
    t: "PharmEasy Clone", c: "E-commerce", y: "Personal project", art: `<img src="assets/pharmeasy-clone.webp" alt="PharmEasy Clone online pharmacy on laptop and phone" width="1672" height="941">`,
    d: "A full-stack online pharmacy e-commerce application with user authentication, a product catalog, shopping cart and checkout flow.",
    pts: [
      "Two admin panels for inventory management, order processing and user administration, secured with role-based access control (RBAC).",
      "JWT authentication with refresh tokens and bcrypt password hashing; payment gateway integrated in test mode with transaction logging and error handling.",
      "Responsive UI with React.js, Context API and Chakra UI, plus unit and integration tests for core flows.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Chakra UI", "JWT"],
  },
];
const wins = [
  ["10,000+ concurrent users", "Enterprise insurance platform · 15% revenue growth", "Enterprise"],
  ["5× peak traffic handled", "Indexing, caching and refactoring for scale", "Scale"],
  ["40% less processing time", "Travel insurance + supply chain platform", "Product"],
  ["Zero reported security breaches", "JWT auth, encryption, PCI-compliant payments", "Security"],
  ["40% faster initial load", "Lazy loading, code splitting · Lighthouse 90+", "Frontend"],
  ["45% less server load", "REST & GraphQL APIs with client-side caching", "Backend"],
];
/* Journey: [dates, title, place, summary, highlights] */
const journey = [
  ["May 2023 – Now", "Software Engineer", "Upscaller IT Solutions Pvt Ltd · Gurugram", "Leading full-stack development of an enterprise insurance platform for a leading Canadian insurance provider with React.js, TypeScript, Node.js and MongoDB.", [
    "Supported 10,000+ concurrent users across policy registration, online purchase and payment flows, contributing to 15% revenue growth.",
    "Built RESTful APIs with Node.js and Express.js; optimized MongoDB queries to reduce front-end load time by 25%.",
    "Implemented JWT authentication, input validation, encryption and PCI-compliant payments with zero reported security breaches.",
    "Built an advisor management module (+30% operational efficiency) and a travel insurance platform with supply chain management (−40% processing time).",
    "Scaled the platform for a 5× peak traffic increase through indexing, caching and refactoring.",
    "Collaborated with UX/UI, QA and Product teams across the SDLC; maintained quality through code reviews, unit testing, documentation and performance monitoring.",
    "Mentored 3 junior developers on React best practices, code quality standards and Git-based workflows.",
  ]],
  ["Dec 2021 – May 2023", "Full Stack Developer", "HGX Media Pvt Ltd · Delhi", "Delivered 15+ production web applications with React.js, Next.js, Node.js and NestJS, improving delivery speed by 20% through a reusable component architecture.", [
    "Built custom Next.js automation tools that raised productivity by 25% and saved 15 hours/week of manual processing.",
    "Created a library of 50+ reusable React components and custom hooks, speeding up later projects by 35%.",
    "Introduced Redux Toolkit and Context API state management, reducing state-related bugs by 60%.",
    "Cut initial load time by 40% with lazy loading, code splitting and bundle-size reduction (Lighthouse 90+).",
    "Integrated REST and GraphQL APIs with client-side caching, reducing server load by 45%.",
    "Standardized UI with Tailwind CSS and Chakra UI across 10+ projects, reducing CSS development time by 30%, with responsive, WCAG-compliant interfaces for desktop, tablet and mobile.",
    "Worked with product managers, UX designers and distributed teams across four time zones to turn requirements and wireframes into production features.",
  ]],
  ["2019 – 2022", "Bachelor of Computer Applications", "Maharshi Dayanand University · Rohtak, Haryana", "BCA degree, June 2019 – May 2022. Began professional full-stack work at HGX Media during the final year of the degree.", []],
];
const mini = [
  ["Mentored 3 junior developers", "Upscaller IT Solutions"],
  ["50+ reusable React components & hooks", "HGX Media · 35% faster development"],
  ["15 hours/week of manual work automated", "Next.js automation tools"],
  ["178 tests in CI, incl. real PostgreSQL, Redis & S3", "FlowSync"],
  ["98 documented REST endpoints", "FlowSync · Swagger/OpenAPI"],
];
const tools = {
  Frontend: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Redux Toolkit", "Context API", "Tailwind CSS", "Chakra UI", "Material-UI", "HTML5 & CSS3", "WCAG accessibility"],
  Backend: ["Node.js", "Express.js", "NestJS", "REST APIs", "GraphQL", "WebSockets", "BullMQ", "Microservices", "Swagger/OpenAPI", "Zod"],
  Databases: ["MongoDB (Mongoose)", "PostgreSQL (Prisma)", "Redis", "Firebase", "pgvector", "SQL"],
  "Cloud & DevOps": ["Docker Compose", "GitHub Actions", "CI/CD", "Git & GitHub", "Vercel", "Netlify"],
  Security: ["JWT", "Refresh token rotation", "OAuth 2.0", "Argon2id", "bcrypt", "RBAC", "Rate limiting", "Encryption", "PCI-compliant payments"],
  "AI & Practices": ["OpenAI API", "Embeddings", "System design", "Multi-tenant architecture", "Performance optimization", "Jest testing", "Code reviews", "Agile/Scrum"],
};

$("#wins").innerHTML = wins.map(([t, s, y], i) => `<li data-l><i>${String(i + 1).padStart(2, "0")}</i><div><b>${t}</b><span>${s}</span></div><em>${y}</em></li>`).join("");
$("#time").innerHTML = journey.map(([y, t, p, d, pts], i) => `<li class="${i ? "" : "open"}" data-l><button aria-expanded="${!i}"><time>${y}</time><div><b>${t}</b><span>${p}</span></div><i>+</i></button><div class="time__body"><p>${d}</p>${pts.length ? `<ul>${pts.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}</div></li>`).join("");
$("#mini").innerHTML = mini.map(([t, s], i) => `<li data-l><i>${String(i + 1).padStart(2, "0")}</i><div>${t}<span>${s}</span></div></li>`).join("");
$("#chips").innerHTML = Object.entries(tools).map(([group, list]) => `<div><p class="tag" data-l>${group}</p><div class="chips">${list.map((t) => `<span data-l>${t}</span>`).join("")}</div></div>`).join("");
$("#time").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) b.setAttribute("aria-expanded", b.parentElement.classList.toggle("open"));
});

/* work: tabs, search, view all */
let tab = "All", query = "", showAll = false;
const tabs = ["All", "Enterprise", "Real-time", "AI", "E-commerce"];
function drawCards() {
  const found = projects.filter((p) => (tab === "All" || p.c === tab) && [p.t, p.c, p.y, ...p.stack].join(" ").toLowerCase().includes(query));
  const list = showAll || tab !== "All" || query ? found : found.slice(0, 3);
  $("#cards").innerHTML = list.map((p, i) => `<article class="card" tabindex="0" aria-expanded="false" data-l><div class="card__art">${p.art}<small>${p.c.toUpperCase()}</small></div><div class="card__meta"><em>${String(i + 1).padStart(2, "0")}</em><div><b>${p.t}</b><span>${p.c} / ${p.y}</span></div><i>↗</i></div><div class="card__body"><p>${p.d}</p>${p.pts.length ? `<ul>${p.pts.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${p.stack.length ? `<div class="chips">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div>` : ""}${p.url ? `<a class="link" href="${p.url}" target="_blank" rel="noopener">Open ↗</a>` : ""}</div></article>`).join("") || `<p class="empty">Nothing matches that search.</p>`;
  $("#all").textContent = showAll ? "Show less −" : `View all (${projects.length}) +`;
  $("#all").hidden = tab !== "All" || !!query;
  $("#tabs").querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.textContent === tab));
}
$("#tabs").innerHTML = tabs.map((t) => `<button role="tab" data-l>${t}</button>`).join("");
$("#tabs").addEventListener("click", (e) => { if (e.target.matches("button")) { tab = e.target.textContent; drawCards(); } });
$("#search").addEventListener("input", (e) => { query = e.target.value.toLowerCase().trim(); drawCards(); });
$("#all").addEventListener("click", () => { showAll = !showAll; drawCards(); });
const openCard = (e) => {
  const c = e.target.closest(".card");
  if (c && !e.target.closest("a")) c.setAttribute("aria-expanded", c.classList.toggle("open"));
};
$("#cards").addEventListener("click", openCard);
$("#cards").addEventListener("keydown", (e) => { if (e.key === "Enter") openCard(e); });
drawCards();

/* before / after */
$("#compare input").addEventListener("input", (e) => $("#compare").style.setProperty("--x", e.target.value + "%"));

/* motion toggle */
$("#motion").addEventListener("click", (e) => {
  const off = document.body.classList.toggle("still");
  e.target.textContent = off ? "Motion off" : "Motion on";
  e.target.setAttribute("aria-pressed", off);
  document.documentElement.style.scrollBehavior = off ? "auto" : "";
});

/* the contact line opens the visitor's mail app */
const EMAIL = "vikrampatter25@gmail.com";
$("#ask").addEventListener("submit", (e) => {
  e.preventDefault();
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello Vikram")}&body=` + encodeURIComponent(e.target.msg.value);
});

/* keep the footer year current */
$("#year").textContent = new Date().getFullYear();
