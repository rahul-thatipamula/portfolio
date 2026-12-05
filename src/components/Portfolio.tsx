import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import {
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ChevronRight,
  Download,
  Smartphone,
  Server,
  Sparkles,
  ShieldCheck,
  GraduationCap,
  Award,
} from "lucide-react";
import profileImage from "@/assets/profile-image.png";
import caxIcon from "@/assets/apps/cax.png";
import expenseIcon from "@/assets/apps/expense.png";
import gameIcon from "@/assets/apps/game.png";

/* ────────────────────────────────────────────
   Data
──────────────────────────────────────────── */

const EMAIL = "rahulthatipamula6@gmail.com";
const PHONE = "+91 93926 92880";

const links = {
  github: "https://github.com/rahul-thatipamula",
  linkedin: "https://linkedin.com/in/rahul-thatipamula",
  leetcode: "https://leetcode.com/rahul-thatipamula-19",
  hackerrank: "https://hackerrank.com/rahulthatipamula",
  axivion: "https://axivion.in",
  play: "https://play.google.com/store/apps/developer?id=Caxone",
  resume: "/resume.pdf",
};

const stats: { to: number; decimals?: number; suffix?: string; label: string }[] = [
  { to: 3, label: "apps live on Google Play" },
  { to: 100, suffix: "+", label: "installs across CAX and Smart Expense" },
  { to: 2, label: "internships, at Infosys and Rablo" },
  { to: 8.79, decimals: 2, label: "CGPA in B.Tech CSE, Cybersecurity" },
];

type Tone = "brand" | "ai" | "live" | "warm";

const toneText: Record<Tone, string> = {
  brand: "text-brand",
  ai: "text-ai",
  live: "text-live",
  warm: "text-warm",
};

const capabilities: {
  icon: ComponentType<{ className?: string }>;
  tone: Tone;
  title: string;
  body: string;
  proof: string;
}[] = [
  {
    icon: Smartphone,
    tone: "live",
    title: "Mobile & product",
    body: "Cross-platform apps in Flutter, from first sketch to Play Store release and regular updates. I've shipped three to real users and led a small team through delivery.",
    proof: "CAX · Smart Expense · Business Game",
  },
  {
    icon: Server,
    tone: "brand",
    title: "Backend & cloud",
    body: "REST APIs in Spring Boot, serverless Cloud Functions on Firebase, and my own servers on AWS and Oracle Cloud. One person running the whole stack.",
    proof: "CAX · Smart Expense · Axivion",
  },
  {
    icon: Sparkles,
    tone: "ai",
    title: "AI that earns its place",
    body: "Voice-to-expense entry that turns a spoken sentence into clean records, and an AI finance coach backed by Gemini. Useful features, not demos.",
    proof: "Smart Expense",
  },
  {
    icon: ShieldCheck,
    tone: "warm",
    title: "Security by default",
    body: "My degree is in cybersecurity, so it shows up in the code: verified sign-ups, JWT auth, encrypted on-device storage and testing with OWASP ZAP and Burp Suite.",
    proof: "CAX · Smart Expense",
  },
];

type Chapter = {
  id: string;
  index: string;
  title: string;
  tagline: ReactNode;
  pitch: string;
  icon: string;
  accent: string;
  dark: boolean;
  href: string;
  tiles: { title: string; body: string; wide?: boolean }[];
  facts?: { value: string; label: string }[];
  tech: string[];
};

const chapters: Chapter[] = [
  {
    id: "cax",
    index: "01",
    title: "CAX",
    tagline: "Your campus life, simplified.",
    pitch:
      "A verified campus companion that brings clubs, events, a student feed and live multiplayer games into one trusted app for university communities. I built the Flutter app, the Spring Boot backend and the AWS deployment, and published it to Google Play.",
    icon: caxIcon,
    accent: "#7c5cff",
    dark: true,
    href: "https://play.google.com/store/apps/details?id=com.axiviontech.cax",
    tiles: [
      {
        title: "Verified by design",
        body: "Dual-path student verification through college email or ID-card checks keeps every interaction campus-only. Access is secured with JWT, and the API was tested with OWASP ZAP and Burp Suite.",
        wide: true,
      },
      {
        title: "Campus feed",
        body: "Rich posts with headings, images and links, plus likes, comments, bookmarks and subscriptions to students you follow.",
      },
      {
        title: "Clubs, properly managed",
        body: "Roles from President to Volunteer, granular access controls, join approvals and quick announcements to members.",
      },
      {
        title: "Events & registrations",
        body: "Individual or team sign-ups, free or paid entry, custom registration details and venue check-in for organisers.",
      },
      {
        title: "One backend, many colleges",
        body: "Spring Boot REST APIs on MongoDB, deployed on AWS, serve several college communities from a single system. A bulletin board for outside hackathons and live arcade games make it the place students open every day.",
        wide: true,
      },
    ],
    facts: [
      { value: "100+", label: "installs on Google Play" },
      { value: "50+", label: "active students" },
      { value: "3", label: "layers built solo: app, API, cloud" },
    ],
    tech: ["Flutter", "Spring Boot", "MongoDB", "AWS", "JWT", "OWASP ZAP", "Burp Suite"],
  },
  {
    id: "expense",
    index: "02",
    title: "Smart Expense",
    tagline: (
      <>
        Say <span className="chapter-accent">“petrol 500”.</span> It's added.
      </>
    ),
    pitch:
      "An AI expense tracker, budget planner and money manager made for India. Speak, shake your phone, or let payment notifications add entries for you, while your records stay encrypted on your device.",
    icon: expenseIcon,
    accent: "#0fae85",
    dark: false,
    href: "https://play.google.com/store/apps/details?id=com.axiviontech.finance_track",
    tiles: [
      {
        title: "Speak, don't type",
        body: "“chai 20, petrol 500, groceries 840” becomes three entries with the right amount, category and date, in English, Hinglish and Indian languages. Entries it is sure about go in automatically, with Undo.",
        wide: true,
      },
      {
        title: "Shake to add",
        body: "Paid at the shop? Shake the phone from any app, speak, done. No need to open the app.",
      },
      {
        title: "Private by default",
        body: "Entries live only on the phone in encrypted SQLite. Everything except AI voice works offline with no sign-up, and the voice audio never leaves the device.",
      },
      {
        title: "A budget that guides",
        body: "See what's safe to spend today, get alerts at 80% and 100% of your budget, and split bills with friends and roommates.",
      },
      {
        title: "A whole money toolkit",
        body: "Bills and subscriptions posted on their due dates, savings goals, lending ledgers, Family & Friends groups, PDF and CSV reports, and 18 calculators from EMI and SIP to Indian income tax.",
        wide: true,
      },
    ],
    facts: [
      { value: "12", label: "Cloud Functions live" },
      { value: "7", label: "store languages" },
      { value: "18", label: "money tools" },
      { value: "8.5", label: "current version" },
    ],
    tech: ["Flutter", "SQLite", "Firebase", "Cloud Functions", "FastAPI", "Gemini", "TensorFlow Lite", "Play Billing", "Shorebird"],
  },
  {
    id: "game",
    index: "03",
    title: "Business Game",
    tagline: "Trade cities. Build your empire.",
    pitch:
      "A multiplayer property-trading board game for mobile. Roll the dice, buy cities, collect rent, take bank loans and outsmart rivals, online, offline against AI bots, or on one device with friends.",
    icon: gameIcon,
    accent: "#ff7a45",
    dark: true,
    href: "https://play.google.com/store/apps/details?id=com.bg.business_game",
    tiles: [
      {
        title: "A real economy on 36 tiles",
        body: "Cities in different tiers, railways and utilities for passive income, Chance and Treasure cards, taxes and jail. Complete a property set to unlock upgrades and bigger rent multipliers.",
        wide: true,
      },
      {
        title: "Play your way",
        body: "Online quick match, private rooms, offline against AI bots, or pass-and-play on one device.",
      },
      {
        title: "Bank loans",
        body: "Borrow when cash is tight, manage the interest and survive aggressive buyouts.",
      },
      {
        title: "Custom rooms",
        body: "Set the rules for friends and family, including timed matches.",
      },
      {
        title: "Plus Chroma Rush",
        body: "A second game inside the app: race home and block rivals with walls. Quick, tactical and easy to pick up.",
        wide: true,
      },
    ],
    tech: ["Flutter", "Multiplayer", "Game logic", "AI bots", "Google Play"],
  },
];

const smallBuilds = [
  {
    title: "CraftMVP",
    body: "A Next.js business site paired with a Flutter admin app on one Firebase backend. Contact-form submissions trigger Cloud Functions that send deep-linked push notifications within seconds, behind strict Firestore security rules.",
    tech: "Flutter · Next.js · Firebase · TypeScript",
  },
  {
    title: "Student Bio Data System",
    body: "Java CLI on JDBC and PostgreSQL with a layered Model–DAO–Service design, parameterised queries against SQL injection and automatic schema setup.",
    tech: "Java · JDBC · PostgreSQL",
    href: "https://github.com/rahul-thatipamula/student-biodata-system",
  },
];

const experiences = [
  {
    id: 1,
    position: "Systems Engineer Intern — Big Data",
    company: "Infosys",
    location: "Mysore, India",
    period: "Jan 2026 — May 2026",
    summary: "Enterprise big-data training at the Infosys Global Education Centre.",
    details: [
      "Processed large datasets in a distributed environment with Python and PySpark.",
      "Built interactive Power BI dashboards, and used MongoDB for NoSQL storage and querying in enterprise data workflows.",
      "Worked with Unix shell scripting for data handling tasks.",
    ],
    tech: ["PySpark", "Python", "Power BI", "MongoDB", "Unix"],
  },
  {
    id: 2,
    position: "Mobile App Developer Intern & Team Lead",
    company: "Rablo",
    location: "Lucknow, India · Remote",
    period: "Oct 2024 — Jan 2025",
    summary: "Built features for two Flutter apps while leading the intern team.",
    details: [
      "Developed features for two Flutter applications and integrated their REST APIs for reliable client–server communication.",
      "Led a small team of developers, split the work across modules and delivered within project deadlines.",
      "Onboarded and mentored junior interns, which got new people contributing sooner and sped up the team.",
    ],
    tech: ["Flutter", "Dart", "REST APIs", "Team leadership"],
  },
];

const skills: { group: string; tone: Tone; items: string[] }[] = [
  { group: "Mobile & web", tone: "live", items: ["Flutter", "Dart", "Next.js", "React", "HTML / CSS"] },
  { group: "Backend & cloud", tone: "brand", items: ["Spring Boot", "REST APIs", "FastAPI", "Firebase", "Cloud Functions", "AWS", "Oracle Cloud", "nginx"] },
  { group: "Data", tone: "brand", items: ["PostgreSQL", "MongoDB", "Firestore", "SQLite", "PySpark", "Power BI"] },
  { group: "Languages", tone: "warm", items: ["Java", "Dart", "Python", "TypeScript", "SQL"] },
  { group: "AI features", tone: "ai", items: ["Gemini API", "Voice-to-entry", "TensorFlow Lite"] },
  { group: "Security & tools", tone: "warm", items: ["JWT", "OWASP ZAP", "Burp Suite", "Git", "Linux / shell"] },
];

const marquee = ["Flutter", "Dart", "Java", "Spring Boot", "Python", "FastAPI", "Firebase", "PostgreSQL", "MongoDB", "AWS", "Oracle Cloud", "Next.js", "PySpark", "Git"];

const education = [
  {
    school: "Sreenidhi Institute of Science and Technology",
    degree: "B.Tech, Computer Science & Engineering — Cybersecurity",
    period: "2022 — 2026",
    score: "CGPA 8.79 / 10",
    location: "Hyderabad",
  },
  {
    school: "Alphores Junior College",
    degree: "Intermediate, MPC",
    period: "2020 — 2022",
    score: "97.3%",
    location: "Karimnagar",
  },
];

const certifications = [
  { title: "Flutter & Dart — The Complete Development Bootcamp", issuer: "Udemy" },
  { title: "MySQL — The Complete Developer's Guide", issuer: "Udemy" },
  { title: "Java (Basic)", issuer: "HackerRank" },
  { title: "HTML & CSS Foundations · JavaScript Essential Training", issuer: "LinkedIn Learning" },
];

const navSections = [
  { id: "experience", label: "Experience" },
  { id: "about", label: "Education" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
];

/* ────────────────────────────────────────────
   Pieces
──────────────────────────────────────────── */

const Section = ({
  id,
  muted = false,
  children,
}: {
  id?: string;
  muted?: boolean;
  children: ReactNode;
}) => (
  <section
    id={id}
    className={`px-0 sm:px-6 py-20 md:py-28 ${muted ? "bg-surface-2" : "bg-canvas"}`}
  >
    <div className="max-w-[1280px] mx-auto">{children}</div>
  </section>
);

const SectionHeader = ({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
}) => (
  <div className="fade-up text-center max-w-[720px] mx-auto mb-12 md:mb-16 px-3 sm:px-0">
    {eyebrow && <p className="eyebrow text-ink-soft mb-3">{eyebrow}</p>}
    <h2 className="font-display text-[36px] md:text-[52px] leading-[1.08] font-semibold text-ink [text-wrap:balance]">
      {title}
    </h2>
    {intro && (
      <p className="mt-5 text-[17px] md:text-[21px] leading-[1.45] text-ink-soft">{intro}</p>
    )}
  </div>
);

const ExternalA = ({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
);

const MoreLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <ExternalA href={href} className="link-more text-[17px]">
    {children}
    <ChevronRight className="w-4 h-4" />
  </ExternalA>
);

const TechLine = ({ items }: { items: string[] }) => (
  <p className="text-[14px] text-ink-faint leading-relaxed">{items.join(" · ")}</p>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-2.5">
    {items.map((b) => (
      <li key={b} className="flex gap-3 text-[15px] leading-[1.55] text-ink-soft">
        <span className="mt-[9px] w-1 h-1 rounded-full bg-ink-faint shrink-0" />
        <span>{b}</span>
      </li>
    ))}
  </ul>
);

/** Counts up from 0 when scrolled into view. */
const CountUp = ({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400);
          setVal(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const ChapterSection = ({ c }: { c: Chapter }) => {
  const style = { "--c": c.accent } as CSSProperties;
  return (
    <article
      id={c.id}
      style={style}
      className={`chapter ${c.dark ? "chapter-dark" : "chapter-light"} px-0 sm:px-6 py-24 md:py-36`}
    >
      <div className="chapter-glow" aria-hidden="true" />
      <div className="relative max-w-[1280px] mx-auto">
        <div className="text-center max-w-[820px] mx-auto px-3 sm:px-0">
          <span className="fade-up chapter-accent block text-[13px] font-bold tracking-[0.3em] mb-6">{c.index}</span>
          <img
            src={c.icon}
            alt={`${c.title} app icon`}
            width={112}
            height={112}
            className="fade-up fade-up-delay-1 app-icon mx-auto mb-6 w-24 h-24 md:w-28 md:h-28 rounded-[26px]"
          />
          <h3 className="fade-up fade-up-delay-1 chapter-title font-display text-[56px] sm:text-[84px] md:text-[120px] leading-[0.98] font-bold">
            {c.title}
          </h3>
          <p className="fade-up fade-up-delay-2 font-display text-[22px] md:text-[34px] font-semibold mt-4 leading-tight">
            {c.tagline}
          </p>
          <p className="fade-up fade-up-delay-2 chapter-soft mt-6 text-[17px] md:text-[20px] leading-[1.5]">{c.pitch}</p>
          <div className="fade-up fade-up-delay-3 mt-9">
            <ExternalA href={c.href} className="chapter-btn">
              Get it on Google Play
            </ExternalA>
          </div>
        </div>

        <div className="mt-16 md:mt-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {c.tiles.map((t, i) => (
            <div
              key={t.title}
              className={`fade-up fade-up-delay-${(i % 3) + 1} spot chapter-tile p-7 md:p-8 ${t.wide ? "sm:col-span-2" : ""}`}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
            >
              <h4 className="font-display text-[20px] md:text-[22px] font-semibold mb-2.5">{t.title}</h4>
              <p className="chapter-soft text-[15px] md:text-[16px] leading-[1.55]">{t.body}</p>
            </div>
          ))}
        </div>

        {c.facts && (
          <dl className="fade-up mt-14 px-3 sm:px-0 flex flex-wrap justify-center gap-y-8 gap-x-12 md:gap-x-20 text-center">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dd className="chapter-accent font-display text-[40px] md:text-[56px] font-bold leading-none">{f.value}</dd>
                <dt className="chapter-soft mt-2 text-[14px]">{f.label}</dt>
              </div>
            ))}
          </dl>
        )}

        <div className="fade-up mt-12 flex flex-wrap justify-center gap-2.5 px-3 sm:px-0">
          {c.tech.map((t) => (
            <span key={t} className="chapter-chip">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

/* ────────────────────────────────────────────
   Portfolio
──────────────────────────────────────────── */

const Portfolio = () => {
  const progressRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.width = `${(y / h) * 100}%`;
      if (!reduce && heroRef.current && y < window.innerHeight * 1.2) {
        heroRef.current.style.setProperty("--py", `${y}px`);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-canvas text-ink overflow-x-hidden">
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      {/* ─── Nav ─── */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/75 backdrop-blur-xl backdrop-saturate-150 border-b border-black/[0.08]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
          <a href="#" className="text-[15px] font-semibold text-ink tracking-tight shrink-0">
            Rahul Thatipamula
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-[12.5px] text-ink/80 hover:text-ink transition-colors"
              >
                {s.label}
              </a>
            ))}
            <a href="#contact" className="text-[12.5px] text-ink/80 hover:text-ink transition-colors">
              Contact
            </a>
          </div>
          <ExternalA
            href={links.resume}
            className="inline-flex items-center rounded-full bg-brand text-brand-ink text-[12px] font-medium px-3.5 py-1 hover:bg-[#0077ed] transition-colors"
          >
            Résumé
          </ExternalA>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <header ref={heroRef} className="hero relative px-3 sm:px-6 pt-28 md:pt-36 pb-16 md:pb-20 text-center overflow-hidden">
        <div className="aurora" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="max-w-[1280px] mx-auto">
          <div className="fade-up flex justify-center mb-7">
            <img
              src={profileImage}
              alt="Portrait of Rahul Thatipamula"
              className="float-slow w-28 h-28 md:w-32 md:h-32 rounded-full object-cover shadow-[0_12px_32px_-12px_rgb(0_0_0/0.35)] ring-4 ring-white"
            />
          </div>

          <div className="fade-up fade-up-delay-1 inline-flex items-center gap-2 text-[14px] text-ink-soft mb-5">
            <span className="pulse-dot w-2 h-2 rounded-full bg-live" />
            Open to software engineering roles
          </div>

          <p className="fade-up fade-up-delay-1 font-display text-[21px] md:text-[28px] font-semibold text-ink mb-2">
            Rahul Thatipamula
          </p>
          <h1 className="fade-up fade-up-delay-2 font-display text-[44px] sm:text-[60px] md:text-[80px] leading-[1.04] font-semibold text-ink max-w-[900px] mx-auto [text-wrap:balance]">
            Three apps. One engineer. <span className="text-gradient">All live on Google Play.</span>
          </h1>

          <p className="fade-up fade-up-delay-3 mt-7 text-[19px] md:text-[23px] leading-[1.4] text-ink-soft max-w-[720px] mx-auto">
            I'm the founder of{" "}
            <ExternalA href={links.axivion} className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
              Axivion
            </ExternalA>
            . I design, build and run mobile apps, backends and AI features end to end. Cybersecurity graduate, based in Hyderabad.
          </p>

          <div className="fade-up fade-up-delay-4 mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="#work" className="btn-primary">
              See my work
            </a>
            <ExternalA href={links.resume} className="btn-secondary">
              <Download className="w-4 h-4" />
              Download résumé
            </ExternalA>
          </div>
          <div className="fade-up fade-up-delay-4 mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            <MoreLink href={links.github}>GitHub</MoreLink>
            <MoreLink href={links.linkedin}>LinkedIn</MoreLink>
            <MoreLink href={links.play}>Google Play</MoreLink>
            <a href={`mailto:${EMAIL}`} className="link-more text-[17px]">
              Email
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Spec row */}
          <dl className="fade-up mt-20 md:mt-24 pt-12 border-t border-line grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-[40px] md:text-[48px] font-semibold text-ink leading-none mb-2">
                    <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} />
                  </span>
                  <span className="block text-[14px] text-ink-soft leading-snug max-w-[200px] mx-auto">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* ─── Experience ─── */}
      <Section id="experience">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've worked."
          intro="Enterprise data engineering at Infosys. Shipping mobile features at a startup while leading its intern team."
        />
        <div className="space-y-5">
          {experiences.map((exp, i) => (
            <article
              key={exp.id}
              className={`fade-up fade-up-delay-${i + 1} tile exp-card p-8 md:p-10 grid md:grid-cols-[280px_1fr] gap-6 md:gap-12`}
            >
              <div className="flex md:flex-col items-center md:items-start gap-4">
                <span className="exp-badge" aria-hidden="true">
                  {exp.company[0]}
                </span>
                <div>
                  <h3 className="font-display text-[28px] font-semibold text-ink leading-tight">{exp.company}</h3>
                  <p className="inline-block mt-2 rounded-full bg-surface-2 px-3 py-1 text-[13px] font-medium text-ink-soft">
                    {exp.period}
                  </p>
                  <p className="flex items-center gap-1.5 text-[14px] text-ink-faint mt-2">
                    <MapPin className="w-3.5 h-3.5" />
                    {exp.location}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-[20px] font-semibold text-ink mb-1">{exp.position}</p>
                <p className="m-hide text-[17px] text-ink-soft mb-5">{exp.summary}</p>
                <div className="mb-6">
                  <Bullets items={exp.details} />
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span key={t} className="rounded-full bg-surface-2 px-3 py-1 text-[13px] text-ink-soft">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ─── Education & certifications ─── */}
      <Section id="about" muted>
        <SectionHeader eyebrow="Background" title="Education & certifications." />
        <div className="grid lg:grid-cols-2 gap-5">
          <div className="fade-up tile p-8 md:p-10">
            <h3 className="flex items-center gap-2 text-[19px] font-semibold text-ink mb-7">
              <GraduationCap className="w-5 h-5 text-brand" /> Education
            </h3>
            <div className="space-y-7">
              {education.map((e) => (
                <div key={e.school}>
                  <div className="flex justify-between items-baseline gap-4">
                    <p className="text-[17px] font-semibold text-ink leading-snug">{e.school}</p>
                    <span className="shrink-0 text-[15px] font-semibold text-brand">{e.score}</span>
                  </div>
                  <p className="text-[15px] text-ink-soft mt-1">{e.degree}</p>
                  <p className="text-[13px] text-ink-faint mt-1.5">
                    {e.period} · {e.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="fade-up fade-up-delay-1 tile p-8 md:p-10">
            <h3 className="flex items-center gap-2 text-[19px] font-semibold text-ink mb-7">
              <Award className="w-5 h-5 text-warm" /> Certifications
            </h3>
            <ul className="divide-y divide-line">
              {certifications.map((c) => (
                <li key={c.title} className="py-3.5 first:pt-0">
                  <p className="text-[15px] text-ink leading-snug">{c.title}</p>
                  <p className="text-[13px] text-ink-faint mt-1">{c.issuer}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <MoreLink href={links.leetcode}>LeetCode</MoreLink>
              <MoreLink href={links.hackerrank}>HackerRank</MoreLink>
            </div>
          </div>
        </div>
      </Section>

      {/* ─── What I do ─── */}
      <Section>
        <SectionHeader
          eyebrow="What I do"
          title="One engineer. The whole stack."
          intro="Each area below points to the work that backs it up."
        />
        <div className="space-y-4">
          {capabilities.map((c, i) => (
            <div
              key={c.title}
              className={`fade-up fade-up-delay-${(i % 3) + 1} tile-muted tile-hover cap-row p-6 md:p-8 grid md:grid-cols-[64px_240px_1fr_210px] items-center gap-4 md:gap-8`}
            >
              <span className="cap-icon">
                <c.icon className={`w-7 h-7 ${toneText[c.tone]}`} />
              </span>
              <h3 className="font-display text-[24px] md:text-[26px] font-semibold text-ink leading-tight">{c.title}</h3>
              <p className="m-hide text-[16px] md:text-[17px] leading-[1.5] text-ink-soft">{c.body}</p>
              <p className={`text-[14px] font-medium md:text-right ${toneText[c.tone]}`}>
                Seen in {c.proof.replace(/ · /g, ", ")}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ─── Work ─── */}
      <section id="work" className="px-0 sm:px-6 pt-24 md:pt-32 pb-16 md:pb-20 bg-canvas">
        <SectionHeader
          eyebrow="Selected work"
          title="Shipped, live and maintained."
          intro="Three products I built end to end. Each started as a real problem and each is on Google Play today."
        />
      </section>

      {chapters.map((c) => (
        <ChapterSection key={c.id} c={c} />
      ))}

      <Section>
        <div className="fade-up">
          <h3 className="font-display text-[24px] md:text-[28px] font-semibold text-ink text-center mb-8">
            Also built.
          </h3>
          <div className="grid md:grid-cols-2 gap-5">
            {smallBuilds.map((b) => (
              <div key={b.title} className="tile-muted tile-hover p-7 md:p-8 flex flex-col">
                <h4 className="text-[20px] font-semibold text-ink mb-2">{b.title}</h4>
                <p className="m-hide text-[15px] leading-[1.55] text-ink-soft mb-4 flex-1">{b.body}</p>
                <p className="text-[13px] text-ink-faint mb-4">{b.tech}</p>
                {b.href && <MoreLink href={b.href}>View on GitHub</MoreLink>}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── Skills ─── */}
      <Section id="skills">
        <SectionHeader
          eyebrow="Toolkit"
          title="What I work with."
          intro="Every tool here has been used in a project or role on this page."
        />
        <div className="marquee m-hide fade-up mb-10" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((s, i) => (
            <div key={s.group} className={`fade-up fade-up-delay-${(i % 3) + 1} tile-muted p-7`}>
              <h3 className={`eyebrow mb-4 ${toneText[s.tone]}`}>{s.group}</h3>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span key={item} className="bg-white rounded-full px-3.5 py-1.5 text-[14px] text-ink">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ─── Contact ─── */}
      <section id="contact" className="px-4 sm:px-6 py-24 md:py-32 text-center">
        <div className="fade-up max-w-[760px] mx-auto">
          <p className="eyebrow text-ink-soft mb-3">Contact</p>
          <h2 className="font-display text-[40px] md:text-[64px] leading-[1.05] font-semibold text-ink mb-6">
            Let's build something <span className="text-gradient">worth shipping.</span>
          </h2>
          <p className="text-[19px] md:text-[21px] leading-[1.45] text-ink-soft mb-10">
            Hiring for backend, full-stack or mobile engineering? I'm looking for a team that ships
            real products and cares how they're built. Email is the fastest way to reach me.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a href={`mailto:${EMAIL}`} className="btn-primary">
              <Mail className="w-4 h-4" />
              Email me
            </a>
            <ExternalA href={links.linkedin} className="btn-secondary">
              <Linkedin className="w-4 h-4" />
              Connect on LinkedIn
            </ExternalA>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-ink-soft">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> {EMAIL}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" /> {PHONE}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Hyderabad, India
            </span>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-surface-2 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto py-5 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-ink-soft">
          <span>Copyright © 2026 Rahul Thatipamula. All rights reserved.</span>
          <div className="flex items-center divide-x divide-line">
            {[
              { label: "Axivion", href: links.axivion },
              { label: "GitHub", href: links.github },
              { label: "LinkedIn", href: links.linkedin },
              { label: "LeetCode", href: links.leetcode },
              { label: "HackerRank", href: links.hackerrank },
            ].map((l) => (
              <ExternalA key={l.label} href={l.href} className="px-3 first:pl-0 last:pr-0 hover:text-ink hover:underline">
                {l.label}
              </ExternalA>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
