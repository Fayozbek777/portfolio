import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
} from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  AnimatePresence,
} from "framer-motion";
import Lenis from "lenis";
import { FaGithub, FaTelegramPlane } from "react-icons/fa";
import {
  Mail,
  ArrowUpRight,
  Code2,
  Database,
  Layers,
  Globe,
  Monitor,
  ChevronDown,
  MapPin,
  Menu,
  X,
  Copy,
  Check,
  Clock,
  Rocket,
  Gauge,
  Smartphone,
  Shield,
  ShieldCheck,
  GraduationCap,
  Wrench,
  Send,
} from "lucide-react";

import { sendToTelegram } from "./services/send.js";
import { contactSchema, parseErrors } from "./shared/form";
import { formatUz } from "./shared/phone";

type Status = "idle" | "sending" | "success" | "error";
const EMPTY = {
  name: "",
  email: "",
  phone: "",
  telegram: "",
  message: "",
  website: "",
};

/* ============================ DATA ============================ */

const EMAIL = "fayozbekbaxromov9@gmail.com";
const GITHUB = "https://github.com/Fayozbek777";
const TELEGRAM = "https://t.me/fyzz_02";
const EASE = [0.22, 1, 0.36, 1] as const;

const NAV = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const STATS = [
  { v: "3", l: "Projects shipped" },
  { v: "2", l: "Sold to clients" },
  { v: "5", l: "Languages in one build" },
  { v: "3", l: "Languages spoken" },
];

const SERVICES = [
  {
    icon: Rocket,
    t: "Landing pages",
    d: "Fast lead-gen sites with validated forms and clean deployment.",
  },
  {
    icon: Smartphone,
    t: "Responsive UI",
    d: "Interfaces that hold up from 320px phones to ultrawide screens.",
  },
  {
    icon: Gauge,
    t: "Web apps",
    d: "React + TypeScript frontends, Django or Supabase on the back.",
  },
];

const PROJECTS = [
  {
    title: "Mustang Taxi",
    year: "Practice",
    desc: "Vehicle rental platform with 5 interface languages, a custom admin panel and hand-built localization.",
    stack: ["Python", "Django", "HTML", "CSS", "JS", "Jazzmin", "Rosetta"],
    url: "",
    status: "Practice",
  },
  {
    title: "SVO Contracts",
    year: "Sold",
    desc: "B2B lead generation landing page with deep lead validation and a dark, AI-native responsive UI. Deployed to production.",
    stack: ["HTML5", "CSS3", "JS", "Formspree", "Git", "TIMEWEB"],
    url: "https://실라-로디니.рф",
    status: "Sold",
  },
  {
    title: "MedVykup24",
    year: "Sold",
    desc: "Commercial platform for fast, secure sale of unused pharmaceuticals. Production-grade deployment.",
    stack: ["HTML5", "CSS3", "JS", "Git", "TIMEWEB"],
    url: "https://продатьлекарства.рф",
    status: "Sold",
  },
  {
    title: "CRM Training Center",
    year: "Practice",
    desc: "Commercial platform for fast, secure sale of unused pharmaceuticals. Production-grade deployment.",
    stack: ["React", "Typescript", "Zustand", "REST API", "Querys"],
    url: "",
    status: "Practice",
  },
];

const EXPERIENCE = [
  {
    role: "Frontend Developer / Webmaster",
    company: "Kwork (Freelance)",
    period: "Freelance",
    points: [
      "Built clean, responsive websites with HTML, CSS, JavaScript and React.",
      "Designed and configured commercial websites on Tilda.",
      "Integrated lead forms and third-party services; tuned interfaces for conversion.",
    ],
  },
  {
    role: "Frontend Development Instructor",
    company: "Ilmhub",
    period: "3 months",
    points: [
      "Taught HTML, CSS and JavaScript to beginners: layout and core logic.",
      "Wrote practical assignments and graded student work.",
      "Broke down common coding errors and guided students through real mini-projects.",
    ],
  },
];
const SKILLS = [
  {
    icon: Code2,
    label: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Zustand",
      "React Router",
      "Vite",
    ],
  },
  {
    icon: Layers,
    label: "UI libraries",
    items: [
      "Tailwind CSS",
      "Bootstrap",
      "MUI",
      "Framer Motion",
      "Radix UI",
      "shadcn/ui",
    ],
  },
  {
    icon: Database,
    label: "Backend & data",
    items: [
      "Python",
      "Django",
      "FastAPI",
      "REST API",
      "SQL",
      "PostgreSQL",
      "SQLite",
      "JWT Auth",
    ],
  },
  {
    icon: Shield,
    label: "Web Security",
    items: [
      "SQL Injection",
      "XSS",
      "Nmap",
      "Sqlmap",
      "Hydra",
      "ffuf",
      "dirb",
      "curl",
      "Linux",
      "Brute Force",
    ],
  },
  {
    icon: Wrench,
    label: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Figma"],
  },
  {
    icon: Monitor,
    label: "No-code",
    items: ["Tilda"],
  },
];

const LANGUAGES = [
  { name: "Uzbek", level: "Native", pct: 100 },
  { name: "Russian", level: "B1", pct: 55 },
  { name: "English", level: "B2 · Pre-IELTS", pct: 70 },
];

const MARQUEE = [
  "React",
  "TypeScript",
  "Zustand",
  "Tailwind",
  "Django",
  "Supabase",
  "Firebase",
  "Python",
  "REST API",
  "Framer Motion",
];

/* ============================ HELPERS ============================ */

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Card with a glow that follows the mouse */
function Spot({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div
      onMouseMove={onMove}
      className={`spot hair glass rounded-3xl transition-colors duration-500 hover:border-gold/35 ${className}`}
    >
      {children}
    </div>
  );
}

/** Button that gently pulls toward the cursor */
function Magnetic({ children }: { children: ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });
  return (
    <motion.div
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="font-mono text-xs text-gold">{kicker}</p>
      <h2 className="mt-3 font-serif text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="relative mx-auto w-full max-w-6xl scroll-mt-16 px-5 py-20 xs:px-8 md:py-32"
    >
      {children}
    </section>
  );
}

const btnGold =
  "group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-paper";
const btnGhost =
  "inline-flex items-center gap-2 rounded-full border border-paper/20 px-6 py-3.5 text-sm text-paper/85 transition hover:border-gold hover:text-gold";

/* ============================ CURSOR ============================ */

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 });

  // Slower follower for a subtle trailing ring
  const tx = useSpring(x, { stiffness: 180, damping: 30, mass: 0.5 });
  const ty = useSpring(y, { stiffness: 180, damping: 30, mass: 0.5 });

  const [big, setBig] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setFine(true);

    const move = (e: globalThis.MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setBig(
        !!(e.target as HTMLElement).closest("a,button,[data-cursor='hover']"),
      );
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [x, y]);

  if (!fine) return null;

  return (
    <>
      {/* Trailing ring — slower spring */}
      <motion.div
        style={{ x: tx, y: ty }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden md:block"
      >
        <motion.div
          animate={{
            scale: big ? 2.4 : 1,
            opacity: big ? 0.6 : 0.35,
          }}
          transition={{ type: "spring", stiffness: 250, damping: 24 }}
          className="-ml-4 -mt-4 h-8 w-8 rounded-full border border-gold/60"
        />
      </motion.div>

      {/* Core dot — fast spring */}
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      >
        <motion.div
          animate={{
            scale: pressed ? 0.6 : big ? 3 : 1,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="-ml-2 -mt-2 h-4 w-4 rounded-full bg-gold mix-blend-difference"
        />
      </motion.div>
    </>
  );
}

/* ============================ HEADER ============================ */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Track active section
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Progress bar — thicker with gradient */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-gold via-gold to-plum"
      />

      <div className="mx-auto max-w-6xl px-3 pt-3 xs:px-5">
        <div
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 ${
            scrolled
              ? "hair bg-ink/70 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)]"
              : "border border-transparent"
          }`}
        >
          {/* Logo */}

          {/* Desktop nav */}
          <nav className="hidden items-center md:flex">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  active === n.id
                    ? "text-gold"
                    : "text-paper/60 hover:text-gold"
                }`}
              >
                {n.label}
                {active === n.id && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${EMAIL}`}
              className="group hidden items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink transition hover:bg-gold sm:flex"
            >
              Hire me
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-paper/5 md:hidden"
              aria-label="Menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="hair mt-2 flex flex-col rounded-3xl bg-ink/95 p-3 backdrop-blur-xl md:hidden"
            >
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left font-serif text-2xl transition-colors ${
                    active === n.id
                      ? "text-gold"
                      : "text-paper/80 hover:text-gold"
                  }`}
                >
                  {n.label}
                  <span className="font-mono text-[10px] text-paper/30">
                    0{NAV.findIndex((x) => x.id === n.id) + 1}
                  </span>
                </button>
              ))}
              <a
                href={`mailto:${EMAIL}`}
                className="mt-2 rounded-full bg-gold py-3 text-center text-sm font-medium text-ink"
              >
                Hire me
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

/* ============================ HERO ============================ */

function TashkentClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Tashkent",
        }).format(new Date()),
      );
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="flex items-center gap-1.5">
      <Clock size={13} /> {t} Tashkent
    </span>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const mx = useMotionValue(0.7);
  const my = useMotionValue(0.3);
  const gx = useSpring(mx, { stiffness: 40, damping: 20 });
  const gy = useSpring(my, { stiffness: 40, damping: 20 });
  const glow = useTransform(
    [gx, gy],
    ([a, b]) =>
      `radial-gradient(600px circle at ${(a as number) * 100}% ${(b as number) * 100}%, rgb(216 185 138 / .16), transparent 60%)`,
  );

  return (
    <section
      id="hero"
      ref={ref}
      onMouseMove={(e) => {
        mx.set(e.clientX / window.innerWidth);
        my.set(e.clientY / window.innerHeight);
      }}
      className="relative flex min-h-dvh items-center overflow-hidden bg-ink"
    >
      {/* Animated glow following cursor */}
      <motion.div
        style={{ background: glow }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Deep ambient orbs */}
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-plum/25 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 top-0 h-[32rem] w-[32rem] rounded-full bg-gold/10 blur-[160px]" />

      {/* Grid with radial mask */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-paper) 1px, transparent 1px), linear-gradient(90deg, var(--color-paper) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 70%)",
        }}
      />

      {/* Top & bottom vignette for depth */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <motion.div
        style={{ y, opacity: fade }}
        className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 xs:px-8"
      >
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="hair glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs text-paper/70 shadow-[0_0_24px_-6px_rgba(52,211,153,0.4)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open to remote & hybrid roles
        </motion.div>

        {/* Name — gradient accent on second word */}
        <h1 className="mt-8 font-serif text-[clamp(3.2rem,13vw,10rem)] font-light leading-[0.92] tracking-[-0.03em]">
          {["Fayozbek", "Bakhromov"].map((w, i) => (
            <span key={w} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.1,
                  delay: 0.15 + i * 0.12,
                  ease: EASE,
                }}
                className={`block ${
                  i === 1
                    ? "italic bg-gradient-to-br from-gold via-gold/80 to-plum bg-clip-text text-transparent"
                    : ""
                }`}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Divider line with gradient */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.9, ease: EASE }}
          className="mt-6 h-px origin-left bg-gradient-to-r from-gold/60 via-paper/20 to-transparent"
        />

        {/* Bio + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
          className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end"
        >
          <div className="max-w-xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">
              Fullstack Developer | Web Security Enthusiast
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <a href="#projects" className={btnGold}>
                View work
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${EMAIL}`} className={btnGhost}>
                <Mail size={16} /> Contact
              </a>
            </Magnetic>
          </div>
        </motion.div>

        {/* Meta footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-paper/10 pt-6 font-mono text-xs text-paper/45"
        >
          <span className="flex items-center gap-1.5">
            <MapPin size={13} /> Tashkent, UZ
          </span>
          <TashkentClock />
          <span className="flex items-center gap-1.5">
            <Globe size={13} /> Hybrid / Remote
          </span>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-gold"
          >
            <FaGithub size={13} /> GitHub
          </a>
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-gold"
          >
            <FaTelegramPlane size={13} /> @fyzz_02
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator with label */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/30">
          Scroll
        </span>
        <ChevronDown size={18} className="animate-bounce text-paper/30" />
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="overflow-hidden border-y border-paper/10 py-6">
      <div className="marquee flex w-max gap-12 pr-12">
        {row.concat(row).map((m, i) => (
          <span
            key={i}
            className="text-stroke font-serif text-4xl font-light italic md:text-6xl"
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================ ABOUT ============================ */

function About() {
  return (
    <Section id="about">
      <Heading kicker="About" title="Motivated, curious, shipping." />

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <Reveal>
          {/* Lead — first sentence, larger */}
          <p className="font-serif text-xl font-light leading-relaxed text-paper md:text-2xl md:leading-relaxed">
            I am a goal-oriented Fullstack Web Developer with hands-on
            experience in building dynamic and responsive web applications using{" "}
            <span className="text-gold">React, TypeScript, Zustand</span>, and
            modern UI libraries.
          </p>

          {/* Body — two paragraphs, readable */}
          <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-paper/65 md:text-lg">
            <p>
              What sets me apart is the combination of strong frontend
              engineering skills, a proven track record in fast-paced commercial
              development using No-Code tools (Tilda), and deep expertise in
              backend development and databases (Python, Django, FastAPI, SQL,
              PostgreSQL, RESTful APIs). Additionally, I have a strong passion
              for web application security (Linux, Nmap, Sqlmap).
            </p>
            <p>
              I design and develop interfaces and backend logic that are not
              only visually clean and user-friendly, but also engineered with a
              focus on high performance, robust data architecture, and security.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-paper/10 sm:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.l}
                className="group bg-ink p-5 transition-colors hover:bg-paper/[0.03]"
              >
                <p className="font-serif text-4xl font-light text-gold">
                  {s.v}
                </p>
                <p className="mt-1 text-xs text-paper/50">{s.l}</p>
                <div className="mt-3 h-px w-6 bg-gold/40 transition-all duration-500 group-hover:w-full group-hover:bg-gold" />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Spot className="p-7">
            <p className="text-sm text-paper/50">Languages</p>
            <div className="mt-6 space-y-6">
              {LANGUAGES.map((l) => (
                <div key={l.name}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-xl">{l.name}</span>
                    <span className="font-mono text-xs text-gold">
                      {l.level}
                    </span>
                  </div>
                  <div className="mt-3 h-px bg-paper/10">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: l.pct / 100 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: EASE }}
                      className="h-px origin-left bg-gold"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Spot>
        </Reveal>
      </div>

      {/* Services */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.t} delay={i * 0.08}>
              <Spot className="group h-full p-6">
                <div className="flex items-start justify-between">
                  <Icon
                    size={20}
                    className="text-gold transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="font-mono text-[10px] text-paper/25">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/55">
                  {s.d}
                </p>
              </Spot>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* ============================ PROJECTS ============================ */

function Projects() {
  return (
    <Section id="projects">
      <Heading kicker="Selected work" title="Things I've built." />
      <div className="space-y-5">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <Spot className="group relative p-6 sm:p-8 md:p-10">
              {/* Index watermark */}
              <span className="pointer-events-none absolute right-6 top-6 font-mono text-[11px] text-paper/20 sm:right-8 sm:top-8">
                0{i + 1} / 0{PROJECTS.length}
              </span>

              <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:gap-12">
                <div>
                  {/* Title + status */}
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-serif text-3xl font-light tracking-tight transition-colors duration-500 group-hover:text-gold sm:text-4xl md:text-5xl">
                      {p.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/[0.06] px-3 py-1 text-xs text-gold">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                      {p.status}
                    </span>
                  </div>

                  <p className="mt-5 max-w-lg leading-relaxed text-paper/60">
                    {p.desc}
                  </p>

                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link mt-6 inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-2 text-sm text-gold transition-colors hover:bg-gold hover:text-ink"
                    >
                      Visit site
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                    </a>
                  )}
                </div>

                {/* Stack */}
                <div className="flex flex-wrap content-end gap-2 md:justify-end">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-paper/10 px-3 py-1 font-mono text-[11px] text-paper/55 transition-colors hover:border-gold/40 hover:text-gold"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom accent line — grows on hover */}
              <div className="mt-6 h-px w-12 bg-gold/40 transition-all duration-700 group-hover:w-full group-hover:bg-gold/70" />
            </Spot>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ============================ EXPERIENCE ============================ */

function Experience() {
  const WORK = [
    {
      period: "2024 — 2026",
      org: "Freelance / Commercial",
      role: "Fullstack Web Developer",
      icon: Code2,
      points: [
        "Built dynamic interfaces with React, TypeScript, Zustand and modern UI libraries.",
        "Delivered fast-paced commercial projects using No-Code tools (Tilda).",
        "Engineered backend logic with Python, Django, FastAPI, PostgreSQL and REST APIs.",
      ],
    },
    {
      period: "2025-2025",
      org: "Ilmhub",
      role: "Support Teacher",
      icon: ShieldCheck,
      points: [
        "Taught HTML, CSS, and JavaScript to beginners, explaining core web layout and logic concepts.",
        "Designed practical assignments and evaluated students' coursework.",
        "Analyzed common coding errors and helped students practice skills on real-world mini-projects.",
      ],
    },
    {
      period: "Ongoing",
      org: "TryHackMe",
      role: "Web Penetration Testing",
      icon: ShieldCheck,
      points: [
        "Hands-on labs: OWASP Top 10, XSS, SQLi, SSRF, auth bypass.",
        "Recon & exploitation with Linux, Nmap, Sqlmap, Burp Suite.",
        "Applied security-first mindset to every interface and API I build.",
      ],
    },
  ];

  const EDU = [
    {
      period: "2026 — 2027",
      org: "Fintech Hub",
      role: "Python Backend",
      icon: GraduationCap,
      points: [
        "Deep dive into Python, Django, FastAPI, PostgreSQL and REST architecture.",
        "Built secure APIs, authentication flows and data models for fintech scenarios.",
        "Focused on performance, scalability and clean backend architecture.",
      ],
    },

    {
      period: "2025 — 2026",
      org: "Ilmhub",
      role: "Frontend Development",
      icon: GraduationCap,
      points: [
        "Intensive Frontend program: HTML, CSS, JavaScript, React, TypeScript.",
        "Shipped production-grade UI projects with responsive, accessible layouts.",
        "Graduated with a portfolio of real-world applications.",
      ],
    },
  ];

  const Column = ({ title, items, accent }) => (
    <div>
      <div className="mb-8 flex items-center gap-3">
        <span className={`h-1.5 w-1.5 rounded-full ${accent}`} />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">
          {title}
        </p>
      </div>
      <div
        className={`relative space-y-12 border-l border-paper/15 pl-6 sm:pl-8`}
      >
        {items.map((e, i) => {
          const Icon = e.icon;
          return (
            <Reveal key={e.role} delay={i * 0.08} className="relative">
              <span
                className={`absolute -left-[1.85rem] top-2 grid h-6 w-6 place-items-center rounded-full ${accent} ring-4 ring-ink sm:-left-[2.35rem]`}
              >
                <Icon size={12} className="text-ink" />
              </span>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="text-paper/50">{e.period}</span>
                <span className="text-paper/30">·</span>
                <span className="text-paper/70">{e.org}</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl font-light sm:text-3xl">
                {e.role}
              </h3>

              <ul className="mt-5 space-y-2.5">
                {e.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex gap-3 text-sm leading-relaxed text-paper/60 sm:text-base"
                  >
                    <span className="mt-2.5 h-px w-4 shrink-0 bg-paper/20" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </div>
  );

  return (
    <Section id="experience">
      <Heading kicker="Experience" title="Where I've worked & learned." />

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Column title="Work" items={WORK} accent="bg-gold" />
        <Column title="Education" items={EDU} accent="bg-plum" />
      </div>
    </Section>
  );
}

/* ============================ SKILLS ============================ */
function Skills() {
  return (
    <Section id="skills">
      <Heading kicker="Skills" title="Tools I reach for." />

      <div className="grid gap-4 sm:grid-cols-2">
        {SKILLS.map((g, i) => {
          const Icon = g.icon;
          return (
            <Reveal key={g.label} delay={i * 0.06}>
              <Spot className="group relative h-full p-7">
                {/* Count badge */}
                <span className="absolute right-6 top-6 font-mono text-[10px] text-paper/25">
                  {String(g.items.length).padStart(2, "0")}
                </span>

                {/* Header */}
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gold/10 text-gold ring-1 ring-gold/20 transition-transform duration-500 group-hover:scale-110">
                    <Icon size={16} />
                  </span>
                  <h3 className="font-serif text-xl text-paper">{g.label}</h3>
                </div>

                {/* Divider */}
                <div className="mt-5 h-px w-full bg-gradient-to-r from-paper/15 via-paper/5 to-transparent" />

                {/* Items */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-paper/10 bg-ink/60 px-3.5 py-1.5 text-sm text-paper/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold hover:shadow-[0_4px_16px_-8px_rgba(212,175,55,0.5)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </Spot>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* ============================ CONTACT ============================ */

function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const next = name === "phone" ? formatUz(value) : value;
    setForm((f) => ({ ...f, [name]: next }));
    if (errors[name]) {
      setErrors((prev) => {
        const c = { ...prev };
        delete c[name];
        return c;
      });
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      setErrors(parseErrors(parsed.error));
      return;
    }

    setStatus("sending");
    try {
      await sendToTelegram(parsed.data);
      setStatus("success");
      setForm(EMPTY);
      setErrors({});
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const field =
    "hair w-full rounded-2xl bg-ink/60 px-4 py-3 text-sm text-paper placeholder:text-paper/40 outline-none focus:border-gold/50";
  const fieldErr =
    "hair w-full rounded-2xl bg-ink/60 px-4 py-3 text-sm text-paper placeholder:text-paper/40 outline-none border border-red-500/60";

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 xs:px-8">
        <div className="hair relative overflow-hidden rounded-[2rem] p-7 sm:p-12 md:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold/15 blur-[110px]" />

          <p className="font-mono text-xs text-gold">Contact</p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            Let's build something{" "}
            <span className="italic text-gold">clean and fast.</span>
          </h2>
          <p className="mt-6 max-w-md text-paper/60">
            Open to remote and hybrid roles. I usually reply within a day.
          </p>

          <form
            onSubmit={submit}
            noValidate
            className="mt-10 grid gap-3 sm:grid-cols-2"
          >
            {/* Name */}
            <div>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Your name *"
                className={errors.name ? fieldErr : field}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
              )}
            </div>

            {/* Email (optional) */}
            <div>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="Email (optional)"
                className={errors.email ? fieldErr : field}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
              )}
            </div>

            {/* Phone (optional) с +998 */}
            <div>
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 select-none text-sm text-paper/50">
                  +998
                </span>
                <input
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="55 555 55 55"
                  className={
                    (errors.phone ? fieldErr : field) + " pl-[3.75rem]"
                  }
                />
              </div>
              {errors.phone && (
                <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
              )}
            </div>

            {/* Telegram (optional) */}
            <div>
              <input
                name="telegram"
                value={form.telegram}
                onChange={onChange}
                placeholder="@username (optional)"
                className={errors.telegram ? fieldErr : field}
              />
              {errors.telegram && (
                <p className="mt-1.5 text-xs text-red-400">{errors.telegram}</p>
              )}
            </div>

            {/* Honeypot */}
            <input
              name="website"
              value={form.website}
              onChange={onChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {/* Message */}
            <div className="sm:col-span-2">
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                rows={4}
                placeholder="Tell me about the project... *"
                className={(errors.message ? fieldErr : field) + " resize-none"}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            <div className="col-span-full flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === "sending"}
                className={btnGold}
              >
                {status === "sending" ? (
                  "Sending..."
                ) : status === "success" ? (
                  <>
                    <Check size={16} /> Sent
                  </>
                ) : status === "error" ? (
                  "Try again"
                ) : (
                  <>
                    <Send size={16} /> Send message
                  </>
                )}
              </button>
              <span className="text-xs text-paper/40">
                Sent directly to my Telegram.
              </span>
            </div>
          </form>

          <div className="my-8 h-px w-full bg-paper/10" />

          <div className="flex flex-wrap items-center gap-3">
            <a href={`mailto:${EMAIL}`} className={btnGold}>
              <Mail size={16} />{" "}
              <span className="break-all text-left">{EMAIL}</span>
            </a>
            <button onClick={copy} className={btnGhost} aria-label="Copy email">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied" : "Copy email"}
            </button>
            <a
              href={TELEGRAM}
              target="_blank"
              rel="noreferrer"
              className={btnGhost}
            >
              <FaTelegramPlane size={16} /> Telegram
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className={btnGhost}
            >
              <FaGithub size={16} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ APP ============================ */

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="grain relative min-h-dvh bg-ink text-paper md:cursor-none">
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
