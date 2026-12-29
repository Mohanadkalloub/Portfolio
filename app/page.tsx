"use client";

import { useEffect, useState, type ReactNode } from "react";

const FULL_NAME = "Mohanad Kalloub";
const EMAIL = "kalloubmohanad1@gmail.com";
const CALENDLY = "https://calendly.com/mohanadkalloub";
const GITHUB = "https://github.com/Mohanadkalloub";
const LINKEDIN = "https://www.linkedin.com/in/mohanadkalloub/";
const HERO_PHOTO = "/images/01.png";
const ABOUT_PHOTO = "/images/01.png";

type Page = "home" | "about" | "projects" | "contact";

const stats = [
  { value: "5+", label: "Years shipping production apps" },
  { value: "100+", label: "Web & mobile screens delivered" },
  { value: "4", label: "Payment providers integrated" },
  { value: "24/7", label: "Solar power & high-speed internet" },
];

const services = [
  {
    title: "Full-stack development",
    body: "React, Next.js and React Native on the front end, with Node.js, Express, NestJS and TypeScript over MongoDB and PostgreSQL. REST APIs, secure authentication and clean, modular architecture.",
  },
  {
    title: "AI-powered products",
    body: "LLM features built on OpenAI and Anthropic APIs and wired into real application workflows. I ship daily with Claude Code and Cursor to move faster without compromising quality.",
  },
  {
    title: "Real-time & delivery",
    body: "Real-time features over WebSockets, multi-provider payments with Stripe and PayPal, and Docker with GitHub Actions CI/CD to AWS.",
  },
  {
    title: "Product & UI design",
    body: "Clean, responsive interfaces designed in Figma and Claude Design, then built as reusable, typed component libraries that keep web and mobile products consistent and easy to extend.",
  },
];

const skills: { group: string; items: string[] }[] = [
  {
    group: "Web",
    items: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Redux Toolkit", "React Query", "Tailwind CSS", "Material UI", "Responsive & cross-browser"],
  },
  {
    group: "Mobile",
    items: ["React Native", "Expo", "iOS & Android", "Firebase", "Push notifications", "Real-time sync (WebSockets)", "RESTful API integration", "Native permissions & integrations", "Bluetooth / BLE", "VoIP", "WebRTC"],
  },
  {
    group: "Backend & APIs",
    items: ["Node.js", "NestJS", "Express.js", "Python (FastAPI)", "RESTful API design", "Modular architecture", "Dependency injection", "Auth & authorization", "Role-based access", "Secure sessions"],
  },
  {
    group: "Async & messaging",
    items: ["Celery", "RabbitMQ", "Message queues", "Event-driven architecture", "Background jobs", "WebSockets", "Real-time services"],
  },
  {
    group: "Databases & ORMs",
    items: ["PostgreSQL", "MongoDB", "Schema design", "Queries", "Migrations", "Data-access patterns", "Prisma"],
  },
  {
    group: "DevOps & cloud",
    items: ["Docker", "GitHub Actions CI/CD", "Deployment automation", "Vercel", "AWS (S3, CloudFront)", "Linux", "DNS", "HTTPS/SSL", "Production troubleshooting"],
  },
  {
    group: "Testing & quality",
    items: ["Jest", "Cypress", "Unit / integration / E2E", "Code review", "Git", "GitHub"],
  },
  {
    group: "Integrations",
    items: ["Stripe", "PayPal", "JawwalPay", "PalPay", "Subscription checkout", "Multi-provider payments"],
  },
  {
    group: "AI services",
    items: ["OpenAI API", "Anthropic API", "LLM workflows"],
  },
  {
    group: "Design",
    items: ["Figma", "Claude Design", "UI/UX design", "Responsive design", "Design systems", "Component libraries"],
  },
  {
    group: "Tooling",
    items: ["Claude Code", "Cursor", "GitHub Copilot", "Jira (Agile/Scrum)"],
  },
  {
    group: "Business development",
    items: ["Partnerships", "Lead generation & outreach", "Discovery calls", "Client relationships", "Go-to-market", "Product strategy", "Proposals & presentations"],
  },
];

const experiences = [
  {
    period: "Jan 2026 – Aug 2026",
    title: "Full Stack Developer (NestJS) · Taskly",
    bullets: [
      "Built a full-stack task management platform end to end for a client using Next.js, NestJS, and PostgreSQL, owning features from architecture through deployment with a focus on clean, modular architecture and reusable components.",
      "Designed and implemented a secure authentication system — signup/login, secure session handling, and a complete forgot-password and reset flow.",
      "Built RESTful APIs with NestJS using modular architecture and dependency injection, with Prisma for schema modelling, migrations, and type-safe database access.",
      "Set up GitHub Actions pipelines for automated testing, build, and deployment to a Dockerised production environment.",
    ],
  },
  {
    period: "Jul 2025 – Dec 2025",
    title: "Full Stack Developer (React Native) · Be Home App",
    bullets: [
      "Enabled real-time data synchronisation across clients using WebSockets and Firebase, significantly increasing engagement.",
      "Spearheaded development of 20+ mobile screens, designed with Claude Design and built with Claude Code, improving scalability and user experience.",
      "Improved application performance by 30% through Redux Toolkit and component-level optimisations, raising maintainability.",
    ],
  },
  {
    period: "Jan 2024 – May 2025",
    title: "Freelance Full Stack Developer (Node.js) · Real Estate Platform",
    bullets: [
      "Built scalable Next.js applications, reducing page load times by 25% and increasing organic traffic by 15%.",
      "Developed reusable UI component libraries, improving development efficiency by 30% across the codebase.",
    ],
  },
  {
    period: "May 2023 – Oct 2023",
    title: "Frontend Engineer (React & React Native) · Dash.ps",
    bullets: [
      "Developed 30+ screens and core features across web and mobile — user authentication, admin and user dashboards, forms, and real-time data updates.",
      "Improved the subscription checkout flow with multi-provider payment gateway integration (Stripe, PayPal, JawwalPay, PalPay), increasing successful transactions and overall conversion.",
    ],
  },
  {
    period: "May 2022 – Apr 2023",
    title: "Freelance Frontend Engineer · Book Store Platform",
    bullets: [
      "Developed 25+ responsive screens and reusable UI components in React and TypeScript, ensuring type safety and reducing UI bugs across the codebase.",
      "Managed complex application state with Redux Toolkit, improving data consistency across product listings, cart, and user sessions while reducing unnecessary re-renders.",
    ],
  },
];

const education = [
  {
    period: "2021 – 2025",
    title: "Bachelor's Degree in Information Technology · Islamic University of Gaza",
  },
];

type Project = {
  name: string;
  tag: string;
  body: string;
  stack: string[];
  /** Live demo. */
  live?: string;
  /** Source code. */
  code?: string;
};

const projects: Project[] = [
  {
    name: "Budgetly",
    tag: "Web + Mobile · Personal finance",
    body: "A bilingual (English/Arabic) finance tracker: income and expenses by category, monthly budgets, savings goals and reports. Full right-to-left layout, light/dark themes, and data that stays on the device. Built with Claude Code, with tests and CI.",
    stack: ["Next.js", "React Native", "TypeScript", "Zustand", "Claude Code"],
    live: "https://budgetly-olive.vercel.app/",
    code: "https://github.com/Mohanadkalloub/budgetly",
  },
  {
    name: "Trading App",
    tag: "Web + Mobile · Real-time",
    body: "A trading app built end to end with live socket prices, stock detail charts and a watchlist. Built with Claude Code as my AI agent, with the full AI setup committed to the repo.",
    stack: ["React Native", "React", "TypeScript", "WebSockets", "Claude Code"],
    live: "https://trading-app-gilt-pi.vercel.app/",
    code: "https://github.com/Mohanadkalloub/trading-app",
  },
  {
    name: "Be Home",
    tag: "Mobile · Health",
    body: "A health app that lets older people monitor their health from home while family and carers follow along, with live readings and alerts.",
    stack: ["React Native", "Node.js", "WebSockets", "Firebase", "Redux Toolkit"],
  },
  {
    name: "Taskly",
    tag: "Web · SaaS",
    body: "A task management platform with secure authentication, modular NestJS APIs and automated CI/CD deployment to a Dockerised production environment.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Docker"],
  },
  {
    name: "Dash.ps",
    tag: "Web + Mobile · Payments",
    body: "Admin and user dashboards plus a subscription checkout with multi-provider payments that increased successful transactions.",
    stack: ["React", "React Native", "Stripe", "PayPal", "JawwalPay"],
  },
];

const testimonials = [
  {
    relationship: "Client",
    name: "Ahmad El-Hoss",
    title: "Technical leader driving innovative financial solutions",
    linkedin: "https://www.linkedin.com/in/ahmadelhoss/",
    quotes: [
      "I’ve had the pleasure of working with Mohanad, and I can confidently say he is an excellent developer. He has a strong ability to understand complex requirements and deliver exactly what was discussed, with precision and efficiency. Beyond his development skills, Mohanad has a great eye for designing app pages and a solid grasp of handling data, data structures, and navigation. His blend of technical expertise and design sense makes him a standout contributor to any project.",
    ],
  },
  {
    relationship: "Mentor",
    name: "Marco Spinello",
    title: "Technical writer at Booking.com",
    linkedin: "https://www.linkedin.com/in/marco-spinello/",
    quotes: [
      "Mohanad is a reliable and resilient frontend engineer. His React work demonstrates sound judgment around component boundaries, reusable and typed interfaces, performance, and maintainability. He also understands the importance of deliberate error handling in Node.js applications.",
      "Mohanad takes feedback seriously: he listens carefully, asks relevant follow-up questions, turns advice into actionable items, and follows through.",
      "I recommend Mohanad to any team looking for a dependable React engineer with Node.js experience and clear communication skills.",
    ],
  },
  {
    relationship: "Mentor",
    name: "Mafalda Johannsen",
    title: "Turning ABM signal into pipeline @ N.Rich",
    linkedin: "https://www.linkedin.com/in/mafalda-johannsen/",
    quotes: [
      "I've had the pleasure of mentoring Mohanad, and he's consistently impressed me with his focus, organization, and drive. He's the kind of person who doesn't just meet targets, he pushes past them, bringing genuine initiative to everything he takes on. Beyond his strong technical skills, what stands out most is his commitment to constantly improving and learning. He'd be a real asset to any team, and I recommend him without hesitation.",
    ],
  },
  {
    relationship: "Mentor",
    name: "Roberto Ponte",
    title: "Non Executive Director · Former CHRO",
    linkedin: "https://www.linkedin.com/in/roberto-ponte-5b15a0/",
    quotes: [
      "Mohanad is an ambitious professional, who comes across as a relationship builder and effective, accurate communicator in English. These traits make him a strong bet as a reliable team player for developer roles and more in the IT space. He is fully equipped, contractually and logistically, for international remote work, and has demonstrated solid full-stack skills and remarkable resilience delivering for clients from challenging circumstances.",
    ],
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return <h2 className="section-label">{children}</h2>;
}

function HomePage({ onContact }: { onContact: () => void }) {
  return (
    <>
      <section
        style={{
          padding: "96px 0 80px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
          gap: 64,
          alignItems: "center",
        }}
      >
        <div>
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            Available for remote work
          </div>
          <div className="eyebrow" style={{ marginBottom: 18 }}>
            Full Stack Developer · React, Next.js, Node.js
          </div>
          <h1
            style={{
              fontSize: "clamp(40px, 5.4vw, 64px)",
              lineHeight: 1.08,
              margin: "0 0 28px",
              letterSpacing: "-0.025em",
              maxWidth: "16ch",
            }}
          >
            I build AI-powered web and mobile products.
          </h1>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.55,
              maxWidth: "54ch",
              margin: "0 0 32px",
              color: "var(--text-78)",
            }}
          >
            Palestinian Full Stack Developer based in Gaza, building software
            products with React, Next.js and Node.js, integrating AI into real
            workflows, and designing interfaces people enjoy using. Available
            for remote opportunities.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button type="button" onClick={onContact} className="btn btn-primary">
              Get in touch
            </button>
          </div>
        </div>
        <div
          className="photo"
          role="img"
          aria-label={FULL_NAME}
          style={{
            aspectRatio: "4 / 5",
            backgroundImage: `url("${HERO_PHOTO}")`,
            backgroundSize: "contain",
          }}
        />
      </section>

      <section
        style={{
          padding: "72px 0 0",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 40,
        }}
      >
        {stats.map((s) => (
          <div key={s.label}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </section>

      <section style={{ paddingTop: 72 }}>
        <SectionLabel>What I do</SectionLabel>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 24,
          }}
        >
          {services.map((s) => (
            <div key={s.title} className="card" style={{ padding: 26 }}>
              <h3 className="card-title">{s.title}</h3>
              <p className="card-body">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  const facts = ["Based in Gaza", "Arabic & English (fluent)", "Remote-ready"];

  return (
    <>
      <section
        style={{
          padding: "88px 0 72px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
          gap: 64,
          alignItems: "center",
        }}
      >
        <div
          className="photo"
          role="img"
          aria-label={FULL_NAME}
          style={{
            aspectRatio: "1 / 1",
            backgroundImage: `url("${ABOUT_PHOTO}")`,
            backgroundSize: "cover",
          }}
        />
        <div>
          <div className="eyebrow">About</div>
          <h1 className="page-title">
            Full Stack Developer — software, AI &amp; product design
          </h1>
          <p className="lead">
            I&apos;m a Palestinian Full Stack Developer based in Gaza, focused
            on software, AI and design: building web and mobile products from
            interface to infrastructure.
          </p>
          <p className="lead">
            I started learning web and mobile development in 2021, began
            freelancing in 2022 and joined a company as a developer in 2023. In
            2025 I started working with a UK client building with React Native,
            and in 2026 I completed TAP&apos;s programme.
          </p>
          <p className="lead">
            My stack is React, Next.js and React Native on the front end, with
            Node.js, Express, TypeScript, MongoDB and PostgreSQL on the back end,
            plus REST APIs, WebSockets, Docker, CI/CD and AWS. I build
            AI-powered products on OpenAI and Anthropic LLM APIs, and use Claude
            Code and Cursor daily to ship faster without compromising quality.
          </p>
          <p className="lead">
            I care about design as much as code. I design screens in Figma and
            Claude Design, build them as reusable, typed components, and pay
            close attention to performance, data flow and navigation.
          </p>
          <p className="lead" style={{ margin: 0 }}>
            I&apos;m looking for the right next step: a remote role building
            software and AI-powered products with a team that values clean
            code and thoughtful design. I&apos;m fully
            set up for remote work, with 24/7 solar-powered electricity, stable
            high-speed internet and a reliable workspace.
          </p>
          <div
            style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 24 }}
          >
            {facts.map((f, i) => (
              <span key={f} style={{ display: "contents" }}>
                {i > 0 && (
                  <span style={{ color: "var(--color-divider)" }}>·</span>
                )}
                <span style={{ fontSize: 15, color: "var(--text-65)" }}>{f}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 72 }}>
        <SectionLabel>Skills &amp; tools</SectionLabel>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 28,
          }}
        >
          {skills.map((s) => (
            <div key={s.group} className="card" style={{ padding: 24 }}>
              <h3 className="card-kicker">{s.group}</h3>
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                {s.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 72 }}>
        <SectionLabel>Experience</SectionLabel>
        <div>
          {experiences.map((exp) => (
            <div key={exp.title} className="exp-row">
              <div className="exp-period">{exp.period}</div>
              <div>
                <h3
                  style={{
                    fontSize: 20,
                    margin: "0 0 12px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {exp.title}
                </h3>
                <ul className="exp-list">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 72 }}>
        <SectionLabel>Education</SectionLabel>
        <div>
          {education.map((ed) => (
            <div key={ed.title} className="exp-row">
              <div className="exp-period">{ed.period}</div>
              <h3
                style={{
                  fontSize: 20,
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                {ed.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 72 }}>
        <SectionLabel>Testimonials</SectionLabel>
        <div style={{ display: "grid", gap: 20 }}>
          {testimonials.map((t) => (
            <figure key={t.name} className="card testimonial">
              <figcaption
                style={{ display: "flex", flexDirection: "column", gap: 6 }}
              >
                <span
                  style={{
                    alignSelf: "start",
                    fontSize: 12,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    color:
                      t.relationship === "Client"
                        ? "var(--color-accent-700)"
                        : "var(--text-50)",
                  }}
                >
                  {t.relationship}
                </span>
                <div
                  style={{
                    fontSize: 20,
                    lineHeight: 1.2,
                    marginTop: 10,
                    fontWeight: 500,
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    lineHeight: 1.45,
                    color: "var(--text-60)",
                  }}
                >
                  {t.title}
                </div>
                <a
                  href={t.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: 14, marginTop: 10 }}
                >
                  LinkedIn →
                </a>
              </figcaption>
              <div className="testimonial-quotes">
                {t.quotes.map((q, i) => (
                  <blockquote key={i}>{q}</blockquote>
                ))}
              </div>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}

function ProjectsPage() {
  return (
    <section style={{ padding: "88px 0 72px" }}>
      <div className="eyebrow">Projects</div>
      <h1 className="page-title">Selected work</h1>
      <p className="lead" style={{ maxWidth: "60ch", marginBottom: 40 }}>
        Web, mobile and AI-powered products I&apos;ve built end to end, from
        data model and APIs to the interface.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
          gap: 24,
        }}
      >
        {projects.map((pr) => (
          <article key={pr.name} className="card card-hover" style={{ padding: 26, display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="card-kicker" style={{ margin: 0 }}>{pr.tag}</div>
            <h3 className="card-title" style={{ margin: 0 }}>{pr.name}</h3>
            <p className="card-body">{pr.body}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {pr.stack.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
            {(pr.live || pr.code) && (
              <div style={{ marginTop: "auto", display: "flex", gap: 18, flexWrap: "wrap", fontSize: 14 }}>
                {pr.live && (
                  <a href={pr.live} target="_blank" rel="noopener noreferrer">
                    Live demo →
                  </a>
                )}
                {pr.code && (
                  <a href={pr.code} target="_blank" rel="noopener noreferrer">
                    View code →
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <button type="button" onClick={copy} className="btn btn-primary">
      {copied ? "Email copied ✓" : "Copy email"}
    </button>
  );
}

function ContactPage() {
  const channels = [
    { label: "Book a call", value: "Schedule 30 minutes on Calendly", href: CALENDLY, external: true },
    { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, external: false },
  ];

  return (
    <section
      style={{
        padding: "88px 0 72px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
        gap: 64,
        alignItems: "start",
      }}
    >
      <div>
        <div className="eyebrow">Contact</div>
        <h1 className="page-title">Tell me what you are building</h1>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.65,
            margin: "0 0 32px",
            color: "var(--text-78)",
          }}
        >
          Open to remote roles in software engineering, AI-powered products
          and product design, as well as freelance projects. Fully set up for remote work with 24/7 solar-powered electricity and
          stable high-speed internet, and payments handled through RemotePass.
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <CopyEmailButton />
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            GitHub
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        {channels.map((c) => (
          <a
            key={c.label}
            href={c.href}
            {...(c.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="card contact-card"
          >
            <span>
              <span
                style={{
                  display: "block",
                  fontSize: 12,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--text-50)",
                  marginBottom: 6,
                }}
              >
                {c.label}
              </span>
              <span
                style={{ fontSize: 21, fontWeight: 500, overflowWrap: "anywhere" }}
              >
                {c.value}
              </span>
            </span>
            <span style={{ fontSize: 20, color: "var(--color-accent-700)" }}>
              →
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const [page, setPage] = useState<Page>("home");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("theme");
    } catch {}
    const initial =
      saved === "dark" || saved === "light"
        ? saved
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    setTheme(initial);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  const go = (next: Page) => () => {
    setPage(next);
    window.scrollTo(0, 0);
  };

  const tabs: { id: Page; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header className="site-header">
        <div
          className="container"
          style={{
            paddingBlock: 20,
            display: "flex",
            alignItems: "center",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          <div className="brand">{FULL_NAME}</div>
          <nav style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={go(t.id)}
                className="nav-tab"
                aria-current={page === t.id ? "page" : undefined}
              >
                {t.label}
              </button>
            ))}
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
          </nav>
        </div>
      </header>

      <main
        className="container"
        style={{ flex: 1, width: "100%", paddingBottom: 96 }}
      >
        {page === "home" && <HomePage onContact={go("contact")} />}
        {page === "about" && <AboutPage />}
        {page === "projects" && <ProjectsPage />}
        {page === "contact" && <ContactPage />}
      </main>

      <footer className="site-footer">
        <div
          className="container"
          style={{
            paddingBlock: 32,
            display: "flex",
            gap: 24,
            flexWrap: "wrap",
            alignItems: "center",
            fontSize: 14,
            color: "var(--text-55)",
          }}
        >
          <span style={{ marginRight: "auto" }}>
            © {new Date().getFullYear()} {FULL_NAME}
          </span>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </footer>
    </div>
  );
}
