import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Terminal,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  FolderOpen,
  Folder,
  FileText,
  Cpu,
  GitBranch,
  Send,
  CornerDownLeft,
} from "lucide-react";

// ---- Design tokens (see design plan in accompanying notes) ----
const T = {
  bg: "#0F1420",
  bgAlt: "#0B0F18",
  panel: "#161D2B",
  panelAlt: "#1D2536",
  border: "#28324A",
  borderSoft: "#1F2739",
  amber: "#E8A33D",
  amberDim: "#8A6428",
  teal: "#4FB8B0",
  tealDim: "#2E6D68",
  green: "#6FCF97",
  text: "#E9EDF2",
  muted: "#93A0B4",
  dim: "#5A6478",
};

const EXPERIENCE = [
  {
    id: "tsukiden_2025",
    file: "tsukiden_global_2025.log",
    company: "Tsukiden Global Solutions Inc.",
    role: "Software Engineer",
    period: "Oct 2025 — Jan 2026",
    lines: [
      "Optimized system performance by identifying and resolving critical software bottlenecks and bugs.",
      "Refactored legacy SQL queries and Spring Boot components to improve long-term maintainability.",
      "Executed automated unit test suites to maintain high system stability and prevent regressions.",
    ],
  },
  {
    id: "nsp_2024",
    file: "nsp_partner_2024.log",
    company: "NSP (Partner of Tsukiden Global Solutions)",
    role: "Software Engineer",
    period: "Dec 2024 — Apr 2025",
    lines: [
      "Orchestrated and maintained Linux development environments for core internal projects.",
      "Mitigated technical debt by resolving deprecated Python dependency issues in legacy systems.",
      "Significantly improved system stability through rigorous debugging and enhanced unit testing procedures.",
    ],
  },
  {
    id: "tsukiden_2022",
    file: "tsukiden_global_2022.log",
    company: "Tsukiden Global Solutions Inc.",
    role: "Software Engineer",
    period: "Feb 2022 — Jan 2024",
    lines: [
      "Engineered high-performance embedded components in C++ and modeled architecture with UML/SysML.",
      "Developed full-stack web features using Java (Spring Boot), Thymeleaf, and Ajax.",
      "Deployed automated testing environments on AWS to accelerate the development lifecycle.",
      "Enhanced reporting capabilities and UI sorting features to improve user data management.",
    ],
  },
];

const SKILLS = [
  { group: "languages.json", items: ["Java (Spring Boot)", "C++", "Python", "JavaScript", "Shell", "PHP"] },
  { group: "platforms.json", items: ["Linux (Advanced)", "AWS", "Docker", "Git / GitHub", "SQL"] },
  { group: "quality.json", items: ["Google Test", "LCOV", "Unit / Integration Testing", "Agile"] },
  { group: "frontend.json", items: ["Thymeleaf", "Ajax", "Socket.io", "Bootstrap", "HTML / CSS"] },
];

const NAV = [
  { id: "about", label: "about.md", icon: FileText },
  { id: "experience", label: "experience/", icon: Folder, isDir: true },
  { id: "skills", label: "skills.json", icon: FileText },
  { id: "projects", label: "projects/", icon: Folder, isDir: true },
  { id: "education", label: "education.md", icon: FileText },
  { id: "contact", label: "contact.sh", icon: FileText },
];

function useTypedText(fullText, speed = 28, startDelay = 200) {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    let timer;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += 1;
        setOut(fullText.slice(0, i));
        if (i >= fullText.length) clearInterval(timer);
      }, speed);
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [fullText, speed, startDelay]);
  return out;
}

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function StatusBar({ activeSection }) {
  const now = useClock();
  const uptimeStart = new Date(2022, 1, 1); // Feb 2022, first engineering role
  const diffMs = now - uptimeStart;
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const years = Math.floor(totalDays / 365);
  const months = Math.floor((totalDays % 365) / 30);
  const timeStr = now.toLocaleTimeString("en-PH", { hour12: false });

  return (
    <div
      className="w-full flex items-center justify-between text-[11px] sm:text-xs px-3 sm:px-4 py-1.5 select-none"
      style={{ background: T.bgAlt, borderBottom: `1px solid ${T.borderSoft}`, fontFamily: "'JetBrains Mono', monospace" }}
    >
      <div className="flex items-center gap-2 sm:gap-4 overflow-hidden">
        <span style={{ color: T.green }} className="flex items-center gap-1 whitespace-nowrap">
          <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: T.green }} />
          AVAILABLE
        </span>
        <span style={{ color: T.dim }} className="hidden sm:inline">|</span>
        <span style={{ color: T.muted }} className="whitespace-nowrap">~/{activeSection}</span>
        <span style={{ color: T.dim }} className="hidden md:inline">|</span>
        <span style={{ color: T.muted }} className="hidden md:inline whitespace-nowrap">
          uptime {years}y {months}m
        </span>
      </div>
      <div className="flex items-center gap-2 sm:gap-4 whitespace-nowrap">
        <span style={{ color: T.muted }} className="hidden sm:inline">Calumpit, Bulacan, PH</span>
        <span style={{ color: T.amber }}>{timeStr}</span>
      </div>
    </div>
  );
}

function Sidebar({ active, onNavigate, open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 lg:hidden"
          style={{ background: "rgba(6,8,13,0.7)" }}
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen z-40 w-64 shrink-0 transform transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
        style={{ background: T.bgAlt, borderRight: `1px solid ${T.borderSoft}`, fontFamily: "'JetBrains Mono', monospace" }}
      >
        <div className="flex items-center justify-between px-4 py-4" style={{ borderBottom: `1px solid ${T.borderSoft}` }}>
          <div className="flex items-center gap-2">
            <Terminal size={16} style={{ color: T.amber }} />
            <span className="text-xs" style={{ color: T.text }}>aljon@portfolio</span>
          </div>
          <button onClick={onClose} className="lg:hidden" style={{ color: T.muted }}>
            <X size={18} />
          </button>
        </div>
        <div className="px-3 py-4">
          <div className="flex items-center gap-2 px-2 py-1 mb-2 text-xs" style={{ color: T.dim }}>
            <FolderOpen size={14} />
            <span>~</span>
          </div>
          <nav className="flex flex-col gap-0.5">
            {NAV.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="flex items-center gap-2 px-2 py-1.5 rounded text-left text-[13px] transition-colors"
                  style={{
                    background: isActive ? T.panelAlt : "transparent",
                    color: isActive ? T.amber : T.muted,
                    marginLeft: item.isDir ? 0 : "14px",
                  }}
                >
                  <Icon size={14} style={{ color: isActive ? T.amber : T.dim }} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="absolute bottom-0 left-0 right-0 px-4 py-3 text-[11px]" style={{ color: T.dim, borderTop: `1px solid ${T.borderSoft}` }}>
          BS Information Technology
          <br />
          Bulacan State University
        </div>
      </aside>
    </>
  );
}

function SectionHeader({ command, title }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 text-xs mb-2" style={{ color: T.dim, fontFamily: "'JetBrains Mono', monospace" }}>
        <ChevronRight size={12} style={{ color: T.teal }} />
        <span style={{ color: T.teal }}>$</span> {command}
      </div>
      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: T.text, fontFamily: "'Inter', sans-serif" }}>
        {title}
      </h2>
    </div>
  );
}

function ExperienceCard({ job }) {
  return (
    <div
      className="rounded-lg overflow-hidden"
      style={{ background: T.panel, border: `1px solid ${T.border}` }}
    >
      <div
        className="flex items-center justify-between px-4 py-2 text-[11px]"
        style={{ background: T.panelAlt, borderBottom: `1px solid ${T.border}`, fontFamily: "'JetBrains Mono', monospace", color: T.dim }}
      >
        <span className="flex items-center gap-1.5">
          <FileText size={12} style={{ color: T.teal }} />
          {job.file}
        </span>
        <span>{job.period}</span>
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="text-base sm:text-lg font-bold" style={{ color: T.text, fontFamily: "'Inter', sans-serif" }}>
          {job.role}
        </h3>
        <p className="text-sm mb-3" style={{ color: T.amber, fontFamily: "'Inter', sans-serif" }}>
          {job.company}
        </p>
        <ul className="space-y-2">
          {job.lines.map((line, idx) => (
            <li key={idx} className="flex gap-2 text-[13px] leading-relaxed" style={{ color: T.muted, fontFamily: "'Inter', sans-serif" }}>
              <span style={{ color: T.tealDim, fontFamily: "'JetBrains Mono', monospace" }} className="mt-0.5 select-none">
                {String(idx + 1).padStart(2, "0")}
              </span>
              {line}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SkillPanel({ group, items }) {
  return (
    <div className="rounded-lg p-4" style={{ background: T.panel, border: `1px solid ${T.border}` }}>
      <div className="text-[11px] mb-3 flex items-center gap-1.5" style={{ color: T.dim, fontFamily: "'JetBrains Mono', monospace" }}>
        <FileText size={12} style={{ color: T.teal }} />
        {group}
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((s) => (
          <span
            key={s}
            className="text-[12px] px-2.5 py-1 rounded"
            style={{
              background: T.bgAlt,
              border: `1px solid ${T.border}`,
              color: T.text,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

// ---- Interactive terminal signature element ----
function InteractiveTerminal() {
  const [lines, setLines] = useState([
    { type: "system", text: "aljon-portfolio v1.0 — type `help` to get started" },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  const COMMANDS = {
    help: () => [
      "available commands:",
      "  whoami      — quick summary",
      "  skills      — core skill set",
      "  experience  — work history overview",
      "  contact     — how to reach me",
      "  clear       — clear the screen",
    ],
    whoami: () => [
      "Aljon C. Acuña — Software Engineer",
      "4+ years across embedded systems (C++, UML/SysML) and",
      "backend web development (Java/Spring Boot, SQL, AWS).",
    ],
    skills: () => [
      "languages   : Java (Spring Boot), C++, Python, JavaScript, Shell, PHP",
      "platforms   : Linux (Advanced), AWS, Docker, Git/GitHub, SQL",
      "quality     : Google Test, LCOV, Unit/Integration Testing, Agile",
      "frontend    : Thymeleaf, Ajax, Socket.io, Bootstrap, HTML/CSS",
    ],
    experience: () => [
      "Tsukiden Global Solutions Inc.  — Software Engineer (Oct 2025–Jan 2026)",
      "NSP (Tsukiden partner)          — Software Engineer (Dec 2024–Apr 2025)",
      "Tsukiden Global Solutions Inc.  — Software Engineer (Feb 2022–Jan 2024)",
    ],
    contact: () => [
      "email : acuna.aljon.c.1256@gmail.com",
      "phone : 0963-227-4624",
      "based : Calumpit, Bulacan, Philippines",
    ],
  };

  const runCommand = useCallback((raw) => {
    const cmd = raw.trim().toLowerCase();
    if (cmd === "") return;
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    setLines((prev) => [...prev, { type: "input", text: raw }]);
    if (COMMANDS[cmd]) {
      setLines((prev) => [...prev, ...COMMANDS[cmd]().map((t) => ({ type: "output", text: t }))]);
    } else {
      setLines((prev) => [...prev, { type: "error", text: `command not found: ${raw} (try 'help')` }]);
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines]);

  return (
    <div className="rounded-lg overflow-hidden" style={{ background: "#090C13", border: `1px solid ${T.border}` }}>
      <div
        className="flex items-center gap-1.5 px-3 py-2"
        style={{ background: T.panelAlt, borderBottom: `1px solid ${T.border}` }}
      >
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#E8604C" }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: T.amber }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: T.green }} />
        <span className="ml-2 text-[11px]" style={{ color: T.dim, fontFamily: "'JetBrains Mono', monospace" }}>
          contact.sh — ask me something
        </span>
      </div>
      <div
        ref={scrollRef}
        className="px-4 py-3 h-56 overflow-y-auto text-[13px] leading-relaxed"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {lines.map((l, i) => (
          <div
            key={i}
            style={{
              color: l.type === "input" ? T.teal : l.type === "error" ? "#E8604C" : l.type === "system" ? T.dim : T.muted,
              whiteSpace: "pre-wrap",
            }}
          >
            {l.type === "input" ? `$ ${l.text}` : l.text}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput("");
        }}
        className="flex items-center gap-2 px-4 py-2.5"
        style={{ borderTop: `1px solid ${T.border}` }}
      >
        <span style={{ color: T.teal, fontFamily: "'JetBrains Mono', monospace" }}>$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help'"
          className="flex-1 bg-transparent outline-none text-[13px]"
          style={{ color: T.text, fontFamily: "'JetBrains Mono', monospace" }}
          spellCheck={false}
          autoComplete="off"
        />
        <button type="submit" style={{ color: T.dim }}>
          <CornerDownLeft size={14} />
        </button>
      </form>
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("about");
  const [navOpen, setNavOpen] = useState(false);
  const refs = {
    about: useRef(null),
    experience: useRef(null),
    skills: useRef(null),
    projects: useRef(null),
    education: useRef(null),
    contact: useRef(null),
  };

  const tagline = useTypedText("optimizing backends, refactoring legacy systems, shipping stable software.", 22, 500);

  const scrollTo = (id) => {
    setActive(id);
    setNavOpen(false);
    refs[id]?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.dataset.section);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    Object.entries(refs).forEach(([key, ref]) => {
      if (ref.current) {
        ref.current.dataset.section = key;
        observer.observe(ref.current);
      }
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ background: T.bg, minHeight: "100vh" }} className="flex">
      <Sidebar active={active} onNavigate={scrollTo} open={navOpen} onClose={() => setNavOpen(false)} />

      <div className="flex-1 min-w-0">
        <StatusBar activeSection={active} />

        {/* mobile top bar */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3" style={{ borderBottom: `1px solid ${T.borderSoft}` }}>
          <div className="flex items-center gap-2">
            <Terminal size={16} style={{ color: T.amber }} />
            <span className="text-sm" style={{ color: T.text, fontFamily: "'JetBrains Mono', monospace" }}>aljon@portfolio</span>
          </div>
          <button onClick={() => setNavOpen(true)} style={{ color: T.muted }}>
            <Menu size={20} />
          </button>
        </div>

        <main className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-16">
          {/* HERO / about */}
          <section ref={refs.about} className="mb-20 sm:mb-28">
            <div className="flex items-start gap-4 sm:gap-6 mb-6">
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg shrink-0 flex items-center justify-center text-xl font-extrabold"
                style={{ background: T.panelAlt, border: `1px solid ${T.border}`, color: T.amber, fontFamily: "'JetBrains Mono', monospace" }}
              >
                AA
              </div>
              <div>
                <h1
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight"
                  style={{ color: T.text, fontFamily: "'Inter', sans-serif" }}
                >
                  Aljon C. Acuña
                </h1>
                <p className="text-sm sm:text-base mt-1" style={{ color: T.teal, fontFamily: "'JetBrains Mono', monospace" }}>
                  Software Engineer
                </p>
              </div>
            </div>

            <div
              className="rounded-lg px-4 sm:px-5 py-4 mb-6"
              style={{ background: T.panel, border: `1px solid ${T.border}`, fontFamily: "'JetBrains Mono', monospace" }}
            >
              <div className="text-[13px] sm:text-sm" style={{ color: T.muted }}>
                <span style={{ color: T.teal }}>$</span> cat about.md
              </div>
              <div className="mt-2 text-[13px] sm:text-sm min-h-[1.5em]" style={{ color: T.text }}>
                {tagline}
                <span className="inline-block w-[7px] h-[1em] align-middle ml-0.5" style={{ background: T.amber }} />
              </div>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: T.muted, fontFamily: "'Inter', sans-serif" }}>
              Over 4 years delivering robust solutions across embedded systems and web
              applications — from performance tuning and legacy refactors to automated
              testing frameworks, inside high-velocity Agile teams.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <button
                onClick={() => scrollTo("contact")}
                className="flex items-center gap-2 text-[13px] font-medium px-4 py-2 rounded transition-transform hover:-translate-y-0.5"
                style={{ background: T.amber, color: T.bgAlt, fontFamily: "'Inter', sans-serif" }}
              >
                <Send size={14} /> Get in touch
              </button>
              <button
                onClick={() => scrollTo("experience")}
                className="flex items-center gap-2 text-[13px] font-medium px-4 py-2 rounded transition-transform hover:-translate-y-0.5"
                style={{ background: "transparent", border: `1px solid ${T.border}`, color: T.text, fontFamily: "'Inter', sans-serif" }}
              >
                <Cpu size={14} /> View experience
              </button>
            </div>
          </section>

          {/* EXPERIENCE */}
          <section ref={refs.experience} className="mb-20 sm:mb-28">
            <SectionHeader command="ls -la experience/" title="Professional Experience" />
            <div className="flex flex-col gap-4">
              {EXPERIENCE.map((job) => (
                <ExperienceCard key={job.id} job={job} />
              ))}
            </div>
          </section>

          {/* SKILLS */}
          <section ref={refs.skills} className="mb-20 sm:mb-28">
            <SectionHeader command="cat skills.json" title="Core Skills" />
            <div className="grid sm:grid-cols-2 gap-4">
              {SKILLS.map((s) => (
                <SkillPanel key={s.group} group={s.group} items={s.items} />
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section ref={refs.projects} className="mb-20 sm:mb-28">
            <SectionHeader command="ls projects/" title="Recent Technical Projects" />
            <div className="rounded-lg p-4 sm:p-5" style={{ background: T.panel, border: `1px solid ${T.border}` }}>
              <div className="flex items-center gap-2 mb-2">
                <GitBranch size={15} style={{ color: T.teal }} />
                <h3 className="text-base font-bold" style={{ color: T.text, fontFamily: "'Inter', sans-serif" }}>
                  Training & Local LLM Research
                </h3>
              </div>
              <p className="text-[13px] leading-relaxed" style={{ color: T.muted, fontFamily: "'Inter', sans-serif" }}>
                Building local AI automation tools leveraging NemoClaw and OpenShell for
                secure sandboxing.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {["Local LLMs", "Sandboxing", "Automation"].map((t) => (
                  <span
                    key={t}
                    className="text-[11px] px-2 py-0.5 rounded"
                    style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.amber, fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-lg p-4 sm:p-5" style={{ background: T.panel, border: `1px solid ${T.border}` }}>
              <div className="flex items-center gap-2 mb-2">
                <GitBranch size={15} style={{ color: T.teal }} />
                <h3 className="text-base font-bold" style={{ color: T.text, fontFamily: "'Inter', sans-serif" }}>
                  Customer Service AI Agent
                </h3>
              </div>
              <p className="text-[13px] leading-relaxed" style={{ color: T.muted, fontFamily: "'Inter', sans-serif" }}>
                Building an AI Agent using NVIDIA Blueprint and LangChain to automate customer service tasks, improving response times and user satisfaction.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {["NVIDIA Blueprint", "LangChain", "Customer Service"].map((t) => (
                  <span
                    key={t}
                    className="text-[11px] px-2 py-0.5 rounded"
                    style={{ background: T.bgAlt, border: `1px solid ${T.border}`, color: T.amber, fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* EDUCATION */}
          <section ref={refs.education} className="mb-20 sm:mb-28">
            <SectionHeader command="cat education.md" title="Education" />
            <div className="rounded-lg p-4 sm:p-5" style={{ background: T.panel, border: `1px solid ${T.border}` }}>
              <h3 className="text-base font-bold" style={{ color: T.text, fontFamily: "'Inter', sans-serif" }}>
                BS Information Technology
              </h3>
              <p className="text-[13px] mt-1" style={{ color: T.muted, fontFamily: "'Inter', sans-serif" }}>
                Bulacan State University · 2017 – 2021
              </p>
            </div>
          </section>

          {/* CONTACT */}
          <section ref={refs.contact} className="mb-10">
            <SectionHeader command="./contact.sh" title="Get In Touch" />
            <div className="grid sm:grid-cols-3 gap-3 mb-5">
              <a
                href="mailto:acuna.aljon.c.1256@gmail.com"
                className="flex items-center gap-2 text-[13px] px-3 py-2.5 rounded transition-colors"
                style={{ background: T.panel, border: `1px solid ${T.border}`, color: T.text, fontFamily: "'Inter', sans-serif" }}
              >
                <Mail size={14} style={{ color: T.teal }} /> acuna.aljon.c.1256@gmail.com
              </a>
              <a
                href="tel:+639632274624"
                className="flex items-center gap-2 text-[13px] px-3 py-2.5 rounded transition-colors"
                style={{ background: T.panel, border: `1px solid ${T.border}`, color: T.text, fontFamily: "'Inter', sans-serif" }}
              >
                <Phone size={14} style={{ color: T.teal }} /> 0963-227-4624
              </a>
              <div
                className="flex items-center gap-2 text-[13px] px-3 py-2.5 rounded"
                style={{ background: T.panel, border: `1px solid ${T.border}`, color: T.text, fontFamily: "'Inter', sans-serif" }}
              >
                <MapPin size={14} style={{ color: T.teal }} /> Calumpit, Bulacan, PH
              </div>
            </div>
            <InteractiveTerminal />
          </section>

          <footer className="text-center text-[11px] pt-6" style={{ color: T.dim, fontFamily: "'JetBrains Mono', monospace", borderTop: `1px solid ${T.borderSoft}` }}>
            © {new Date().getFullYear()} Aljon C. Acuña — Credentials.
          </footer>
        </main>
      </div>
    </div>
  );
}
