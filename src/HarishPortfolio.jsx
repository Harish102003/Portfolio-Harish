import { useState, useEffect } from "react";

const NAV_LINKS = ["Home", "About", "Projects", "Contact"];

const SKILLS = {
  Programming: ["Java", "JavaScript", "HTML", "CSS"],
  Frameworks: [
    "React.js v18",
    "Spring Boot 3",
    "Spring Security",
    "Spring Data JPA",
    "Hibernate",
    "Node.js",
  ],
  "Security & Auth": [
    "JWT Authentication",
    "CORS Configuration",
    "Stateless Session Management",
  ],
  Tools: ["Git", "GitHub", "VS Code", "Cursor", "Maven", "Vite"],
  "Tech Skills": [
    "RESTful API Design",
    "OOP",
    "N-Tier Architecture",
    "Responsive Design",
    "Prompt Engineering",
  ],
};

const PROJECTS = [
  {
    title: "The Fashion Dude",
    subtitle: "Full-Stack E-Commerce Platform",
    stack: [
      "React.js v18",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Spring Boot 3",
      "Spring Security",
      "JWT",
      "MySQL",
    ],
    points: [
      "Built a modern, responsive e-commerce platform with product browsing across Men, Women, Boys, and Girls categories.",
      "Implemented stateless JWT authentication with Spring Security; designed N-Tier REST API with Hibernate @OneToMany relational mapping.",
      "Developed a custom Dataset using Spring Boot CommandLineRunner to auto-generate 110 unique products; built global React Cart Context.",
      "Configured CORS for seamless React ↔ Spring Boot communication; localized currency display in Indian Rupees (₹).",
    ],
    icon: "🛍️",
  },
  {
    title: "Fusion Code Editor",
    subtitle: "AI-Powered Browser IDE",
    stack: [
      "React.js",
      "Node.js",
      "Firebase",
      "Google Gemini API",
      "HTML",
      "CSS",
    ],
    points: [
      "Built a browser-based code editor supporting Python, Java, C, C++, JavaScript, HTML, and CSS with import/export/download features.",
      "Integrated Google Gemini API as an AI chatbot for code explanations, debugging assistance, and snippet generation.",
      "Implemented Firebase authentication, dark mode UI, and React Toastify notifications; collaborated in a team of 4 via GitHub.",
    ],
    icon: "⚡",
  },
];

const EXPERIENCE = [
  {
    role: "Application Support Engineer",
    company: "Technospace i solutions Pvt Ltd",
    period: "Jan 2026 – Present",
    points: [
      "L1 Support Specialist dedicated to monitoring Oracle Data Integrator (ODI) Studio environments and maintaining stable ETL workflows.",
      "Proactively tracks load plans, restarts failed scenarios via the Operator tab, and triages ODI agent connectivity issues.",
      "Minimizes data reporting downtime by troubleshooting first-line integration faults and smoothly escalating complex mapping bugs to developers.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Eluag Technologies & Service Pvt Ltd",
    period: "Feb 2025 – May 2025",
    points: [
      "Developed a cross-platform conference meeting app using Flutter and Dart with calendar planning and reservation functionality.",
      "Integrated real-time data synchronization and contributed to low-latency optimization for critical systems.",
    ],
  },
  {
    role: "Front-End Development Intern",
    company: "TVK Technologies",
    period: "",
    points: [
      "Built seamless, responsive, and visually engaging user interfaces for modern web applications.",
    ],
  },
];

const EDUCATION = [
  {
    degree: "Master of Computer Application (MCA)",
    institution: "University of Madras (Correspondence), Chennai",
    year: "2025 – 2027",
  },
  {
    degree: "B.Sc. in Computer Science",
    institution: "Avichi College of Arts and Science, Chennai",
    year: "2022 – 2025",
    extra: "CGPA: 7.1 · Affiliated to University of Madras",
  },
];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --indigo: #6366f1;
    --indigo-light: #818cf8;
    --indigo-dim: rgba(99,102,241,0.12);
    --indigo-border: rgba(99,102,241,0.22);
    --emerald: #10b981;
    --surface: rgba(255,255,255,0.03);
    --border: rgba(255,255,255,0.08);
    --border-hover: rgba(99,102,241,0.35);
    --text-1: #f8fafc;
    --text-2: #cbd5e1;
    --text-3: #94a3b8;
    --text-4: #64748b;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Inter', sans-serif;
    background: #07090e;
    color: var(--text-2);
    overflow-x: hidden;
    font-size: 15px;
    line-height: 1.7;
  }

  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #334155; border-radius: 2px; }

  .grid-bg {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image:
      linear-gradient(rgba(99,102,241,0.035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(99,102,241,0.035) 1px, transparent 1px);
    background-size: 48px 48px;
  }

  .glow-a {
    position: fixed; pointer-events: none; z-index: 0;
    width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%);
    top: -250px; right: -150px;
  }
  .glow-b {
    position: fixed; pointer-events: none; z-index: 0;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%);
    bottom: 0; left: -150px;
  }

  /* ── NAV ─────────────────────────────────────────── */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.1rem 3rem;
    background: rgba(7,9,14,0.85);
    backdrop-filter: blur(24px);
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }

  .nav-logo {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 1.05rem; font-weight: 800;
    color: var(--text-1);
    letter-spacing: -0.02em;
  }
  .nav-logo em { color: var(--indigo-light); font-style: normal; }

  .nav-links { display: flex; gap: 0.15rem; }

  .nav-link {
    padding: 0.45rem 1rem; border-radius: 6px;
    font-family: 'Inter', sans-serif;
    font-size: 0.9rem; font-weight: 500; letter-spacing: 0.01em;
    color: var(--text-4); cursor: pointer; border: none; background: none;
    transition: color 0.2s, background 0.2s;
  }
  .nav-link:hover { color: var(--text-2); background: rgba(255,255,255,0.04); }
  .nav-link.active { color: var(--indigo-light); background: var(--indigo-dim); }

  /* ── SECTIONS ────────────────────────────────────── */
  section {
    position: relative; z-index: 1;
    min-height: 100vh;
    padding: 7rem 3rem 5rem;
    max-width: 1080px; margin: 0 auto;
  }

  .eyebrow {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.72rem; font-weight: 500;
    color: var(--indigo-light); letter-spacing: 0.2em;
    text-transform: uppercase; margin-bottom: 1.1rem;
    display: flex; align-items: center; gap: 0.6rem;
  }
  .eyebrow::before {
    content: ''; display: block;
    width: 28px; height: 1px; background: var(--indigo-light);
  }

  /* ── HOME ────────────────────────────────────────── */
  .hero-wrap { padding-top: 3rem; }

  .hero-name {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: clamp(2rem, 4.5vw, 2.8rem);
    font-weight: 800; line-height: 1.15;
    color: var(--text-1); letter-spacing: -0.02em;
    margin-bottom: 0.5rem;
  }

  .hero-name .accent { color: var(--indigo-light); }

  .hero-role {
    font-family: 'JetBrains Mono', monospace;
    font-size: clamp(0.85rem, 1.8vw, 1.05rem);
    color: var(--indigo-light);
    font-weight: 400; margin-bottom: 1.5rem;
    letter-spacing: 0.01em;
  }

  .hero-desc {
    font-size: 0.975rem; color: var(--text-3);
    max-width: 520px; line-height: 1.8;
    margin-bottom: 2rem; font-weight: 400;
  }

  .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }

  .btn-primary {
    padding: 0.65rem 1.6rem; border-radius: 8px;
    background: var(--indigo); color: #fff;
    font-family: 'Inter', sans-serif;
    font-size: 0.875rem; font-weight: 600;
    border: none; cursor: pointer;
    transition: background 0.2s, transform 0.15s;
    text-decoration: none; display: inline-block; letter-spacing: 0.01em;
  }
  .btn-primary:hover { background: var(--indigo-light); transform: translateY(-1px); }

  .btn-ghost {
    padding: 0.65rem 1.6rem; border-radius: 8px;
    background: transparent; color: var(--text-2);
    font-family: 'Inter', sans-serif;
    font-size: 0.875rem; font-weight: 500;
    border: 1px solid rgba(255,255,255,0.12); cursor: pointer;
    transition: border-color 0.2s, background 0.2s, transform 0.15s;
    text-decoration: none; display: inline-block;
  }
  .btn-ghost:hover { border-color: var(--indigo); background: var(--indigo-dim); transform: translateY(-1px); }

  .social-row { display: flex; gap: 0.65rem; margin-top: 2.5rem; align-items: center; }
  .social-divider { width: 1px; height: 20px; background: var(--border); margin: 0 0.25rem; }

  .social-icon {
    width: 42px; height: 42px; border-radius: 8px;
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    color: var(--text-4); cursor: pointer;
    transition: color 0.2s, border-color 0.2s, background 0.2s;
    text-decoration: none;
  }
  .social-icon:hover { color: var(--indigo-light); border-color: var(--indigo-border); background: var(--indigo-dim); }

  .hero-stats {
    display: flex; gap: 2.5rem; margin-top: 3rem;
    padding-top: 2rem;
    border-top: 1px solid var(--border);
  }
  .stat-num {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 1.65rem; font-weight: 800;
    color: var(--text-1); letter-spacing: -0.02em;
    line-height: 1;
  }
  .stat-num span { color: var(--indigo-light); }
  .stat-label {
    font-size: 0.8rem; color: var(--text-4);
    text-transform: uppercase; letter-spacing: 0.1em;
    margin-top: 0.3rem; font-family: 'JetBrains Mono', monospace;
  }

  /* ── ABOUT ───────────────────────────────────────── */
  .page-title {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: clamp(1.6rem, 3vw, 2.1rem);
    font-weight: 800; color: var(--text-1);
    letter-spacing: -0.02em; line-height: 1.2;
    margin-bottom: 0.5rem;
  }

  .title-underline {
    width: 52px; height: 3px; border-radius: 2px;
    background: var(--indigo); margin-bottom: 3rem;
  }

  .about-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 3rem; margin-bottom: 4rem; }
  @media (max-width: 700px) { .about-grid { grid-template-columns: 1fr; } }

  .about-text {
    font-size: 0.95rem; color: var(--text-3);
    line-height: 1.85; font-weight: 400;
  }
  .about-text p { margin-bottom: 1.2rem; }
  .about-text strong { color: var(--text-2); font-weight: 500; }

  .info-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px; padding: 1.5rem;
  }
  .info-card-title {
    font-family: 'Syne', sans-serif;
    font-size: 0.7rem; font-weight: 700;
    color: var(--text-4); text-transform: uppercase;
    letter-spacing: 0.15em; margin-bottom: 1rem;
    font-family: 'JetBrains Mono', monospace;
  }
  .info-row {
    display: flex; gap: 0.75rem; align-items: baseline;
    padding: 0.65rem 0;
    border-bottom: 1px solid rgba(255,255,255,0.04);
    font-size: 0.9rem;
  }
  .info-row:last-child { border-bottom: none; }
  .info-label { color: var(--text-4); min-width: 72px; font-size: 0.8rem; flex-shrink: 0; }
  .info-value { color: var(--text-2); word-break: break-all; }
  .info-value a { color: var(--indigo-light); text-decoration: none; }
  .info-value a:hover { text-decoration: underline; }

  .section-heading {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 1.15rem; font-weight: 700;
    color: var(--text-1); letter-spacing: -0.01em;
    margin-bottom: 1.25rem; margin-top: 2.5rem;
  }

  .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
  @media (max-width: 600px) { .skills-grid { grid-template-columns: 1fr; } }

  .skills-block {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px; padding: 1.25rem 1.4rem;
  }
  .skills-cat-name {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.7rem; font-weight: 500; color: var(--indigo-light);
    text-transform: uppercase; letter-spacing: 0.12em;
    margin-bottom: 0.85rem;
  }
  .skills-tags { display: flex; flex-wrap: wrap; gap: 0.45rem; }
  .skill-tag {
    padding: 0.32rem 0.75rem; border-radius: 5px;
    font-size: 0.82rem; font-weight: 500;
    background: var(--indigo-dim);
    border: 1px solid var(--indigo-border);
    color: #a5b4fc;
  }

  .timeline { margin-top: 1.5rem; }
  .exp-item {
    position: relative; padding-left: 2rem; margin-bottom: 2.5rem;
    border-left: 1px solid rgba(99,102,241,0.2);
  }
  .exp-dot {
    position: absolute; left: -5px; top: 8px;
    width: 9px; height: 9px; border-radius: 50%;
    background: var(--indigo); box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
  }
  .exp-role {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 1rem; font-weight: 700;
    color: var(--text-1); margin-bottom: 0.2rem; letter-spacing: -0.01em;
  }
  .exp-company { font-size: 0.9rem; color: var(--indigo-light); margin-bottom: 0.2rem; font-weight: 500; }
  .exp-period {
    font-size: 0.78rem; color: var(--text-4);
    font-family: 'JetBrains Mono', monospace;
    margin-bottom: 0.85rem;
  }
  .exp-points { list-style: none; }
  .exp-points li {
    font-size: 0.95rem; color: var(--text-3);
    line-height: 1.75; padding: 0.3rem 0 0.3rem 1.2rem; position: relative;
  }
  .exp-points li::before {
    content: '▸'; position: absolute; left: 0;
    color: var(--indigo); font-size: 0.7rem; top: 0.55rem;
  }

  .edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-top: 1.5rem; }
  @media (max-width: 600px) { .edu-grid { grid-template-columns: 1fr; } }

  .edu-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px; padding: 1.5rem;
    border-left: 3px solid var(--indigo);
  }
  .edu-degree {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 0.95rem; font-weight: 700;
    color: var(--text-1); margin-bottom: 0.4rem; letter-spacing: -0.01em;
  }
  .edu-inst { font-size: 0.875rem; color: var(--text-3); margin-bottom: 0.35rem; line-height: 1.5; }
  .edu-year {
    font-size: 0.78rem; color: var(--indigo-light);
    font-family: 'JetBrains Mono', monospace;
  }
  .edu-extra { font-size: 0.78rem; color: var(--text-4); margin-top: 0.3rem; }

  /* ── PROJECTS ────────────────────────────────────── */
  .projects-grid { display: grid; gap: 2rem; }

  .project-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px; padding: 1.75rem;
    transition: border-color 0.25s, background 0.25s, transform 0.2s;
  }
  .project-card:hover {
    border-color: var(--indigo-border);
    background: rgba(99,102,241,0.04);
    transform: translateY(-2px);
  }

  .project-header { display: flex; align-items: flex-start; gap: 1.25rem; margin-bottom: 1.25rem; }

  .project-icon {
    font-size: 2rem; width: 60px; height: 60px;
    border-radius: 14px; display: flex; align-items: center; justify-content: center;
    background: var(--indigo-dim);
    border: 1px solid var(--indigo-border); flex-shrink: 0;
  }

  .project-title {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 1.1rem; font-weight: 800;
    color: var(--text-1); margin-bottom: 0.2rem; letter-spacing: -0.01em;
  }
  .project-subtitle {
    font-size: 0.82rem; color: var(--indigo-light);
    font-family: 'JetBrains Mono', monospace; font-weight: 400;
  }

  .project-stack { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-bottom: 1.4rem; }
  .stack-tag {
    padding: 0.28rem 0.7rem; border-radius: 4px;
    font-size: 0.78rem; font-weight: 500;
    background: rgba(16,185,129,0.08);
    border: 1px solid rgba(16,185,129,0.18);
    color: #6ee7b7;
    font-family: 'JetBrains Mono', monospace;
  }

  .project-points { list-style: none; border-top: 1px solid var(--border); padding-top: 1.25rem; }
  .project-points li {
    font-size: 0.975rem; color: var(--text-3);
    line-height: 1.75; padding: 0.35rem 0 0.35rem 1.25rem; position: relative;
  }
  .project-points li::before {
    content: '—'; position: absolute; left: 0; color: var(--indigo); font-weight: 300;
  }

  /* ── CONTACT ─────────────────────────────────────── */
  .contact-layout { display: grid; grid-template-columns: 1fr 1.5fr; gap: 4rem; }
  @media (max-width: 700px) { .contact-layout { grid-template-columns: 1fr; gap: 2.5rem; } }

  .contact-lead {
    font-size: 0.95rem; color: var(--text-3); line-height: 1.8;
    margin-bottom: 2rem;
  }

  .contact-item {
    display: flex; gap: 1rem; align-items: flex-start; margin-bottom: 1.5rem;
  }
  .contact-item-icon {
    width: 42px; height: 42px; border-radius: 10px;
    background: var(--indigo-dim); border: 1px solid var(--indigo-border);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem; flex-shrink: 0;
  }
  .contact-item-label {
    font-size: 0.73rem; color: var(--text-4); margin-bottom: 0.2rem;
    text-transform: uppercase; letter-spacing: 0.1em;
    font-family: 'JetBrains Mono', monospace;
  }
  .contact-item-value { font-size: 0.95rem; color: var(--text-2); }
  .contact-item-value a { color: var(--indigo-light); text-decoration: none; }
  .contact-item-value a:hover { text-decoration: underline; }

  .form-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px; padding: 2rem;
  }
  .form-title {
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 1.05rem; font-weight: 700;
    color: var(--text-1); margin-bottom: 1.5rem; letter-spacing: -0.01em;
  }
  .form-group { margin-bottom: 1.35rem; }
  .form-label {
    display: block; font-size: 0.82rem;
    color: var(--text-3); margin-bottom: 0.45rem;
    font-weight: 500; letter-spacing: 0.02em;
  }
  .form-input, .form-textarea {
    width: 100%; padding: 0.8rem 1.1rem;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 9px; color: var(--text-1);
    font-family: 'Inter', sans-serif;
    font-size: 0.95rem; outline: none;
    transition: border-color 0.2s, background 0.2s;
  }
  .form-input:focus, .form-textarea:focus {
    border-color: var(--indigo);
    background: rgba(99,102,241,0.04);
  }
  .form-input::placeholder, .form-textarea::placeholder { color: #3d4f66; }
  .form-textarea { resize: vertical; min-height: 120px; }

  .form-submit {
    width: 100%; padding: 0.9rem;
    background: var(--indigo); color: #fff;
    border: none; border-radius: 9px; cursor: pointer;
    font-family: 'Inter', sans-serif;
    font-size: 1rem; font-weight: 600; letter-spacing: 0.01em;
    transition: background 0.2s, transform 0.15s;
  }
  .form-submit:hover:not(:disabled) { background: var(--indigo-light); transform: translateY(-1px); }
  .form-submit:disabled { opacity: 0.55; cursor: not-allowed; }

  .form-status {
    margin-top: 1rem; padding: 0.85rem 1.1rem; border-radius: 9px;
    font-size: 0.9rem; text-align: center; font-weight: 500;
  }
  .form-status.success { background: rgba(16,185,129,0.1); color: #6ee7b7; border: 1px solid rgba(16,185,129,0.2); }
  .form-status.error { background: rgba(239,68,68,0.1); color: #fca5a5; border: 1px solid rgba(239,68,68,0.2); }

  /* ── FOOTER ──────────────────────────────────────── */
  footer {
    position: relative; z-index: 1;
    border-top: 1px solid rgba(255,255,255,0.05);
    padding: 1.75rem 3rem; text-align: center;
    font-size: 0.82rem; color: var(--text-4);
    font-family: 'JetBrains Mono', monospace;
  }

  /* ── ANIMATIONS ──────────────────────────────────── */
  .cursor-dot {
    display: inline-block; width: 2px; height: 1.1em;
    background: var(--indigo-light); margin-left: 2px;
    animation: blink 1s step-end infinite; vertical-align: -3px;
  }
  @keyframes blink { 50% { opacity: 0; } }

  .fade-in { animation: fadeUp 0.55s ease forwards; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }

  @media (max-width: 768px) {
    nav { padding: 0.9rem 1.25rem; }
    .nav-links { gap: 0; }
    .nav-link { padding: 0.4rem 0.65rem; font-size: 0.82rem; }

    section { padding: 5.5rem 1.25rem 3rem; }

    .hero-wrap { padding-top: 1.5rem; }
    .hero-actions { flex-direction: column; align-items: flex-start; }
    .btn-primary, .btn-ghost { width: 100%; text-align: center; }
    .hero-stats { gap: 1.5rem; flex-wrap: wrap; margin-top: 2rem; padding-top: 1.5rem; }

    .about-grid { grid-template-columns: 1fr; gap: 1.75rem; margin-bottom: 2rem; }
    .skills-grid { grid-template-columns: 1fr; gap: 1rem; }
    .edu-grid { grid-template-columns: 1fr; gap: 1rem; }
    .contact-layout { grid-template-columns: 1fr; gap: 2rem; }

    .project-card { padding: 1.25rem; }
    .project-header { gap: 0.9rem; }
    .project-icon { width: 46px; height: 46px; font-size: 1.4rem; }

    .form-card { padding: 1.25rem; }
    .info-value { font-size: 0.82rem; }

    footer { padding: 1.25rem; font-size: 0.75rem; }
  }

  @media (max-width: 480px) {
    .nav-link { padding: 0.35rem 0.5rem; font-size: 0.78rem; }
    .nav-logo { font-size: 0.95rem; }

    .eyebrow { font-size: 0.68rem; }
    .page-title { font-size: 1.5rem; }
    .section-heading { font-size: 1.05rem; }

    .hero-stats { gap: 1.25rem; }
    .stat-num { font-size: 1.35rem; }
    .stat-label { font-size: 0.65rem; }

    .social-row { gap: 0.5rem; margin-top: 2rem; }
    .social-icon { width: 38px; height: 38px; }

    .skill-tag { font-size: 0.76rem; padding: 0.26rem 0.6rem; }
    .stack-tag { font-size: 0.72rem; }

    .exp-item { padding-left: 1.25rem; }
    .exp-role { font-size: 0.95rem; }
    .exp-company { font-size: 0.82rem; }
    .exp-points li { font-size: 0.875rem; }

    .project-points li { font-size: 0.875rem; }
    .project-title { font-size: 1rem; }

    .contact-item-icon { width: 36px; height: 36px; font-size: 1rem; }
    .contact-item-value { font-size: 0.875rem; }

    .form-input, .form-textarea { font-size: 0.9rem; padding: 0.7rem 0.9rem; }
    .form-submit { font-size: 0.925rem; }
  }
`;

export default function Portfolio() {
  const [activePage, setActivePage] = useState("Home");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [typedText, setTypedText] = useState("");
  const fullText = "Java · Spring Boot · React";

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else clearInterval(id);
    }, 55);
    return () => clearInterval(id);
  }, []);

  const handleContact = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormStatus(null);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setFormStatus({
          type: "success",
          msg: "Message sent! I'll get back to you soon.",
        });
        setForm({ name: "", email: "", subject: "", message: "" });
      } else throw new Error();
    } catch {
      setFormStatus({
        type: "error",
        msg: "Server unreachable. Please email me directly.",
      });
    }
    setSubmitting(false);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="grid-bg" />
      <div className="glow-a" />
      <div className="glow-b" />
      <nav>
        <div className="nav-logo">
          Harish<em>.dev</em>
        </div>
        <div className="nav-links">
          {NAV_LINKS.map((p) => (
            <button
              key={p}
              className={`nav-link${activePage === p ? " active" : ""}`}
              onClick={() => setActivePage(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </nav>
      //HOME
      {/* ── HOME ─────────────────────────────────────── */}
      {activePage === "Home" && (
        <section className="fade-in">
          <div className="hero-wrap">
            <div className="eyebrow">Available for opportunities</div>
            <h1 className="hero-name">Harish</h1>
            <div className="hero-role">
              {typedText}
              <span className="cursor-dot" />
            </div>
            <p className="hero-desc">
              Full-stack developer specializing in Java Spring Boot backends and
              React frontends. I build secure, scalable systems with clean
              N-Tier architecture and ship products people love.
            </p>
            <div className="hero-actions">
              <button
                className="btn-primary"
                onClick={() => setActivePage("Projects")}
              >
                View My Work
              </button>
              <button
                className="btn-ghost"
                onClick={() => setActivePage("Contact")}
              >
                Get In Touch
              </button>
            </div>
            <div className="social-row">
              <a
                href="https://github.com/Harish102003"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                title="GitHub"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/harish-m-5b9ba22ab/"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                title="LinkedIn"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <div className="social-divider" />
              <a
                href="mailto:harishmanimuthu10@gmail.com"
                className="social-icon"
                title="Email"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
              <a href="tel:+919342122254" className="social-icon" title="Phone">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.81a16 16 0 0 0 5.55 5.55l1.8-1.8a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      )}
      {/* ── ABOUT ────────────────────────────────────── */}
      {activePage === "About" && (
        <section className="fade-in">
          <div className="eyebrow">Who I am</div>
          <h2 className="page-title">About Me</h2>
          <div className="title-underline" />

          <div className="about-grid">
            <div className="about-text">
              <p>
                Hi, I'm <strong>Harish</strong> — a Java Spring Boot Developer
                based in <strong>Chennai, India</strong>. I specialize in
                building full-stack web applications with a strong focus on{" "}
                <strong>secure, scalable backend systems</strong>.
              </p>
              <p>
                I enjoy implementing clean N-Tier architectures, crafting
                JWT-secured REST APIs, and bridging robust Spring Boot backends
                with polished React frontends.
              </p>
              <p>
                Currently pursuing my{" "}
                <strong>MCA from University of Madras</strong> while actively
                shipping projects that push the boundaries of what's possible
                with Java and React.
              </p>
            </div>
            <div className="info-card">
              <div className="info-card-title">Quick Info</div>
              {[
                { label: "Location", val: "Chennai, India" },
                {
                  label: "Email",
                  val: "harishmanimuthu10@gmail.com",
                  href: "mailto:harishmanimuthu10@gmail.com",
                },
                { label: "Phone", val: "+91 93421 22254" },
                {
                  label: "GitHub",
                  val: "Harish102003",
                  href: "https://github.com/Harish102003",
                },
                {
                  label: "LinkedIn",
                  val: "harish-m",
                  href: "https://www.linkedin.com/in/harish-m-5b9ba22ab/",
                },
              ].map(({ label, val, href }) => (
                <div key={label} className="info-row">
                  <span className="info-label">{label}</span>
                  <span className="info-value">
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer">
                        {val}
                      </a>
                    ) : (
                      val
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="section-heading">Technical Skills</div>
          <div className="skills-grid">
            {Object.entries(SKILLS).map(([cat, tags]) => (
              <div key={cat} className="skills-block">
                <div className="skills-cat-name">{cat}</div>
                <div className="skills-tags">
                  {tags.map((t) => (
                    <span key={t} className="skill-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="section-heading">Experience</div>
          <div className="timeline">
            {EXPERIENCE.map((ex, i) => (
              <div key={i} className="exp-item">
                <div className="exp-dot" />
                <div className="exp-role">{ex.role}</div>
                <div className="exp-company">{ex.company}</div>
                {ex.period && <div className="exp-period">{ex.period}</div>}
                <ul className="exp-points">
                  {ex.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="section-heading">Education</div>
          <div className="edu-grid">
            {EDUCATION.map((ed, i) => (
              <div key={i} className="edu-card">
                <div className="edu-degree">{ed.degree}</div>
                <div className="edu-inst">{ed.institution}</div>
                <div className="edu-year">{ed.year}</div>
                {ed.extra && <div className="edu-extra">{ed.extra}</div>}
              </div>
            ))}
          </div>
        </section>
      )}
      {/* ── PROJECTS ─────────────────────────────────── */}
      {activePage === "Projects" && (
        <section className="fade-in">
          <div className="eyebrow">What I've built</div>
          <h2 className="page-title">Projects</h2>
          <div className="title-underline" />
          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <div key={i} className="project-card">
                <div className="project-header">
                  <div className="project-icon">{p.icon}</div>
                  <div>
                    <div className="project-title">{p.title}</div>
                    <div className="project-subtitle">{p.subtitle}</div>
                  </div>
                </div>
                <div className="project-stack">
                  {p.stack.map((s) => (
                    <span key={s} className="stack-tag">
                      {s}
                    </span>
                  ))}
                </div>
                <ul className="project-points">
                  {p.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
      {/* ── CONTACT ──────────────────────────────────── */}
      {activePage === "Contact" && (
        <section className="fade-in">
          <div className="eyebrow">Get in touch</div>
          <h2 className="page-title">Contact</h2>
          <div className="title-underline" />
          <div className="contact-layout">
            <div>
              <p className="contact-lead">
                Open to full-time roles,Let's build something great together.
              </p>
              {[
                { icon: "📍", label: "Location", val: "Chennai, India" },
                {
                  icon: "📧",
                  label: "Email",
                  val: "harishmanimuthu10@gmail.com",
                  href: "mailto:harishmanimuthu10@gmail.com",
                },
                {
                  icon: "📞",
                  label: "Phone",
                  val: "+91 93421 22254",
                  href: "tel:+919342122254",
                },
                {
                  icon: "💼",
                  label: "LinkedIn",
                  val: "harish-m-5b9ba22ab",
                  href: "https://www.linkedin.com/in/harish-m-5b9ba22ab/",
                },
                {
                  icon: "⚙️",
                  label: "GitHub",
                  val: "Harish102003",
                  href: "https://github.com/Harish102003",
                },
              ].map(({ icon, label, val, href }) => (
                <div key={label} className="contact-item">
                  <div className="contact-item-icon">{icon}</div>
                  <div>
                    <div className="contact-item-label">{label}</div>
                    <div className="contact-item-value">
                      {href ? (
                        <a href={href} target="_blank" rel="noreferrer">
                          {val}
                        </a>
                      ) : (
                        val
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="form-card">
              <div className="form-title">Send a message</div>
              <form onSubmit={handleContact}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    className="form-input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    className="form-input"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input
                    className="form-input"
                    placeholder="What's this about?"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Tell me about your project or opportunity..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    required
                  />
                </div>
                <button
                  className="form-submit"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "Sending..." : "Send Message →"}
                </button>
                {formStatus && (
                  <div className={`form-status ${formStatus.type}`}>
                    {formStatus.msg}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      )}
      <footer>
        Designed & built by Harish M.
        {new Date().getFullYear()}
      </footer>
    </>
  );
}
