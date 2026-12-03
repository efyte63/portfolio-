import { useEffect, useRef, useState } from "react";

/*
  SETUP
  1. Put photo.png in your project's /public folder (served at "/photo.png").
  2. Requires Tailwind CSS. Everything else (animations) is in the <style> block below.
  3. Edit the data objects below.
*/

// ---------- DATA ----------
const profile = {
  name: "Dhruv Naina",
  photo: "../photo.png",
  roles: [
    "GenAI Developer",
    "AI Application Developer",
    "Full Stack Engineer",
    "Chess Gold Medalist",
  ],
  tagline:
    "I build AI-powered apps end to end: voice interviewers, real-time multiplayer platforms, and the secure backends behind them.",
  email: "dhruvnaina11@gmail.com",
  phone: "+91 91792 38611",
  github: "https://github.com/efyte63",
  linkedin: "https://www.linkedin.com/in/dhruv-naina-1b93a2329/", // TODO: paste your LinkedIn URL
};

const marquee = [
  "OpenAI Realtime API",
  "LangChain",
  "LangGraph",
  "RAG",
  "React.js",
  "TypeScript",
  "Node.js",
  "WebRTC",
  "Socket.IO",
  "MongoDB",
  "PostgreSQL",
  "Docker",
  "AWS EC2",
  "Tailwind CSS",
  "Zustand",
  "Core Java",
];

const skills = [
  {
    group: "GenAI",
    color: "from-fuchsia-500 to-pink-500",
    items: [
      "Agentic AI",
      "RAG",
      "LangChain",
      "LangGraph",
      "OpenAI Realtime API",
      "Prompt Engineering",
      "Speech-to-Speech",
      "Voice Activity Detection",
    ],
  },
  {
    group: "Frontend",
    color: "from-cyan-400 to-blue-500",
    items: [
      "React.js",
      "Tailwind CSS",
      "Zustand",
      "Redux",
      "Web Audio API",
      "HTML5 / CSS3",
    ],
  },
  {
    group: "Backend",
    color: "from-emerald-400 to-teal-500",
    items: [
      "Node.js",
      "Express.js",
      "Core Java",
      "REST APIs",
      "WebRTC",
      "Socket.IO",
      "JWT",
    ],
  },
  {
    group: "Languages",
    color: "from-amber-400 to-orange-500",
    items: ["Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    group: "Data",
    color: "from-violet-500 to-indigo-500",
    items: ["MongoDB", "PostgreSQL"],
  },
  {
    group: "Cloud & DevOps",
    color: "from-rose-400 to-red-500",
    items: ["Docker", "Docker Compose", "AWS EC2", "CI/CD", "Kubernetes"],
  },
];

const projects = [
  {
    title: "AI Interview App",
    sub: "Real-time voice AI interviewer",
    grad: "from-fuchsia-500 via-pink-500 to-orange-400",
    wave: true,
    stack: [
      "React.js",
      "OpenAI Realtime API",
      "WebRTC",
      "Web Audio API",
      "Node.js",
      "JWT",
    ],
    points: [
      "Role-based mock interviews with live speech-to-speech conversation and gpt-4o-transcribe transcripts shown in the UI.",
      "Secure session setup: the client sends its SDP offer to a JWT-protected Node.js backend, so API keys never reach the browser.",
      "Clean audio: 24 kHz mono input with echo cancellation, noise suppression, and a high-pass / low-pass / compressor chain.",
      "Tuned server-side VAD (0.7 threshold, 300 ms prefix padding, 900 ms silence) with barge-in support.",
    ],
    demo: "https://ai-interview-ten-gamma.vercel.app/",
    code: "https://github.com/efyte63/ai-interview-",
  },
  {
    title: "Chess Netflix",
    sub: "Real-time multiplayer chess platform",
    grad: "from-cyan-400 via-sky-500 to-indigo-500",
    wave: false,
    stack: [
      "React.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Socket.IO",
      "Zustand",
    ],
    points: [
      "Full-stack platform with opponent matchmaking, JWT authentication, and live gameplay over Socket.IO.",
      "7 responsive React pages: matchmaking, live game, learning resources, historical game picks, auth, and home.",
      "Modular, type-safe backend services built with Express.js, TypeScript, and MongoDB.",
    ],
    demo: "https://chessnetflix-chess.vercel.app/",
    code: "https://github.com/efyte63/ChessNetflix",
  },
];

const experience = {
  role: "Software Developer (Full Stack)",
  company: "Aurus Inc",
  period: "Sep 2025 – Mar 2026",
  points: [
    "Maintained Core Java components of a US-wide payment gateway, converting POS transaction requests from JSON to Chase ISO messages.",
    "Integrated Fleet Payment functionality with the Chase processor and fixed production payment failures through log analysis.",
    "Built employee activity tracking, attendance logs, and workflows in React.js for the Atman platform, used by ~10,000 employees.",
    "Worked inside a 70-member engineering team with backend developers and QA to ship stable releases.",
  ],
};

// ---------- HOOKS & SMALL PIECES ----------
function useTyping(words, speed = 70, pause = 1400) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(word.slice(0, text.length + 1));
          if (text.length + 1 === word.length)
            setTimeout(() => setDel(true), pause);
        } else {
          setText(word.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI(i + 1);
          }
        }
      },
      del ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);
  return text;
}

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Wave() {
  return (
    <div className="flex h-10 items-end gap-1" aria-hidden="true">
      {Array.from({ length: 24 }).map((_, i) => (
        <span
          key={i}
          className="wave-bar w-1 rounded-full bg-white/80"
          style={{ animationDelay: `${(i % 8) * 0.12}s`, height: "100%" }}
        />
      ))}
    </div>
  );
}

function Heading({ children, sub }) {
  return (
    <Reveal className="mb-10">
      <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
        <span className="grad-text">{children}</span>
      </h2>
      {sub && <p className="mt-2 text-slate-400">{sub}</p>}
    </Reveal>
  );
}

function ProjectCard({ p, delay }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={delay}>
      <article className="tilt group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur">
        <div
          className={`relative flex h-40 items-end justify-between bg-gradient-to-br ${p.grad} p-5`}
        >
          <div>
            <h3 className="text-2xl font-extrabold text-white">{p.title}</h3>
            <p className="text-sm text-white/85">{p.sub}</p>
          </div>
          {p.wave && <Wave />}
        </div>
        <div className="p-5">
          <div className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span
                key={s}
                className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200"
              >
                {s}
              </span>
            ))}
          </div>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {(open ? p.points : p.points.slice(0, 1)).map((pt) => (
              <li key={pt} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-400" />
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              className="rounded-full border border-white/20 px-4 py-1.5 text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
            >
              {open ? "Show less" : "Read more"}
            </button>
            <a
              href={p.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-4 py-1.5 font-medium text-slate-900 transition hover:scale-105"
            >
              Live demo
            </a>
            <a
              href={p.code}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 underline underline-offset-4 hover:text-white"
            >
              GitHub
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

// ---------- PAGE ----------
export default function Portfolio() {
  const typed = useTyping(profile.roles);
  const nav = [
    ["Projects", "#projects"],
    ["Experience", "#experience"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ];

  return (
    <div
      className="relative min-h-screen overflow-hidden text-slate-300"
      style={{
        background: "#0b0720",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      <style>{`
        @keyframes floaty { 0%,100% { transform: translate(0,0) scale(1);} 50% { transform: translate(30px,-40px) scale(1.15);} }
        @keyframes gradMove { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes marquee { to { transform: translateX(-50%); } }
        @keyframes wave { 0%,100% { transform: scaleY(.2);} 50% { transform: scaleY(1);} }
        @keyframes blink { 50% { opacity: 0; } }
        @keyframes heroIn { from { opacity: 0; transform: translateY(24px);} to { opacity: 1; transform: none;} }
        .blob { position: absolute; border-radius: 9999px; filter: blur(80px); opacity: .45; animation: floaty 14s ease-in-out infinite; pointer-events: none; }
        .grad-text { background: linear-gradient(90deg,#f0abfc,#fb7185,#fbbf24,#34d399,#22d3ee,#f0abfc); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: gradMove 6s linear infinite; }
        .marquee-track { display: flex; width: max-content; animation: marquee 30s linear infinite; }
        .wave-bar { transform-origin: bottom; animation: wave 1s ease-in-out infinite; }
        .caret { animation: blink 1s step-end infinite; }
        .hero-in { animation: heroIn .9s ease both; }
        .reveal { opacity: 0; transform: translateY(32px); transition: opacity .7s ease, transform .7s ease; }
        .reveal-in { opacity: 1; transform: none; }
        .tilt { transition: transform .3s ease, box-shadow .3s ease; }
        .tilt:hover { transform: translateY(-6px); box-shadow: 0 20px 50px -15px rgba(217,70,239,.45); }
        html { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) {
          .blob,.grad-text,.marquee-track,.wave-bar,.caret,.hero-in { animation: none !important; }
          .reveal { opacity: 1; transform: none; transition: none; }
          html { scroll-behavior: auto; }
        }
      `}</style>

      {/* background blobs */}
      <div className="blob -left-24 top-0 h-96 w-96 bg-fuchsia-600" />
      <div
        className="blob right-0 top-72 h-96 w-96 bg-cyan-500"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="blob bottom-40 left-1/3 h-96 w-96 bg-amber-500"
        style={{ animationDelay: "-9s", opacity: 0.25 }}
      />

      <header
        className="sticky top-0 z-20 border-b border-white/10 backdrop-blur"
        style={{ background: "rgba(11,7,32,0.7)" }}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <a href="#top" className="font-extrabold text-white">
            <span className="grad-text">DN</span>
          </a>
          <ul className="flex gap-5 text-sm">
            {nav.map(([l, h]) => (
              <li key={h}>
                <a href={h} className="transition hover:text-white">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="relative z-10">
        {/* HERO */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-16 md:grid-cols-[1.2fr_1fr] md:pt-24">
          <div className="hero-in order-2 md:order-1">
            <p className="text-lg text-slate-400">Hi, I'm</p>
            <h1 className="mt-1 text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
              <span className="grad-text">{profile.name}</span>
            </h1>
            <p className="mt-4 h-9 text-2xl font-semibold text-white">
              {typed}
              <span className="caret text-fuchsia-400">|</span>
            </p>
            <p className="mt-4 max-w-lg text-lg text-slate-300">
              {profile.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-400 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105"
              >
                View projects
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full border border-white/25 px-6 py-3 text-white transition hover:bg-white/10"
              >
                Email me
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-6 py-3 text-white transition hover:bg-white/10"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* PHOTO */}
          <div
            className="hero-in order-1 mx-auto md:order-2"
            style={{ animationDelay: ".2s" }}
          >
            <div className="group relative w-64 sm:w-72 md:w-80">
              {/* soft glow behind the photo */}
              <div className="absolute -inset-4 animate-pulse rounded-[2rem] bg-gradient-to-br from-fuchsia-500 via-amber-400 to-cyan-400 opacity-40 blur-2xl transition group-hover:opacity-70" />

              {/* gradient frame */}
              <div className="relative rotate-3 rounded-[2rem] bg-gradient-to-br from-fuchsia-500 via-pink-500 to-amber-400 p-1 shadow-2xl shadow-fuchsia-900/40 transition duration-500 group-hover:rotate-0 group-hover:scale-105">
                <div className="overflow-hidden rounded-[1.8rem] bg-[#120a2e]">
                  <img
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div
          className="overflow-hidden border-y border-white/10 bg-white/5 py-4"
          aria-hidden="true"
        >
          <div className="marquee-track">
            {[...marquee, ...marquee].map((m, i) => (
              <span
                key={i}
                className="mx-6 whitespace-nowrap text-lg font-semibold text-slate-200"
              >
                {m} <span className="ml-6 text-fuchsia-400">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-5xl px-6 py-14">
          <Heading sub="Two products I designed and built end to end.">
            Projects
          </Heading>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <ProjectCard key={p.title} p={p} delay={i * 150} />
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mx-auto max-w-5xl px-6 py-14">
          <Heading>Experience</Heading>
          <Reveal>
            <div className="relative rounded-2xl border border-white/10 bg-white/5 p-6 pl-8 backdrop-blur">
              <span className="absolute left-0 top-0 h-full w-1.5 rounded-l-2xl bg-gradient-to-b from-fuchsia-500 via-amber-400 to-cyan-400" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-white">
                  {experience.role} · {experience.company}
                </h3>
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">
                  {experience.period}
                </span>
              </div>
              <ul className="mt-4 space-y-3">
                {experience.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mx-auto max-w-5xl px-6 py-14">
          <Heading>Skills</Heading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 90}>
                <div className="tilt h-full rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <h3
                    className={`inline-block bg-gradient-to-r ${g.color} bg-clip-text text-lg font-bold text-transparent`}
                  >
                    {g.group}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200 transition hover:bg-white/20"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="mx-auto max-w-5xl px-6 py-14">
          <Heading>Education & Achievements</Heading>
          <div className="grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-bold text-white">
                  Chitkara University
                </h3>
                <p className="text-slate-300">
                  B.E. Computer Science Engineering
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Aug 2021 – Aug 2025
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-lg font-bold text-white">Achievements</h3>
                <ul className="mt-2 space-y-2">
                  <li>🥇 Gold medalist, CBSE Chess (Under-10 and Under-14)</li>
                  <li>🎤 Active member of DebSoc, Chitkara University</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-5xl px-6 pb-24 pt-14">
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-fuchsia-600 via-pink-500 to-amber-400 p-1">
              <div
                className="rounded-[22px] px-8 py-12 text-center"
                style={{ background: "#120a2e" }}
              >
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                  Let's build something together
                </h2>
                <p className="mx-auto mt-3 max-w-md text-slate-300">
                  Open to GenAI, AI application, and full stack roles.
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-6 inline-block rounded-full bg-white px-7 py-3 font-semibold text-slate-900 transition hover:scale-105"
                >
                  {profile.email}
                </a>
                <p className="mt-4 text-slate-400">{profile.phone}</p>
                <div className="mt-4 flex justify-center gap-5">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}
