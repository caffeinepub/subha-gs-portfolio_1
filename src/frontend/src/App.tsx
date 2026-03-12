import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Award,
  Briefcase,
  ChevronDown,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Lock,
  Mail,
  Menu,
  Phone,
  Shield,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── useInView hook ──────────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ─── AnimatedSection wrapper ─────────────────────────────────────────────────
function AnimSection({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: React.ElementType;
}) {
  const { ref, visible } = useInView();
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={`fade-in-up${visible ? " visible" : ""} ${delay ? `delay-${delay}` : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "About", href: "#about", ocid: "nav.about.link" },
  { label: "Skills", href: "#skills", ocid: "nav.skills.link" },
  { label: "Projects", href: "#projects", ocid: "nav.projects.link" },
  { label: "Education", href: "#education", ocid: "nav.education.link" },
  { label: "Experience", href: "#experience", ocid: "nav.experience.link" },
  {
    label: "Certifications",
    href: "#certifications",
    ocid: "nav.certifications.link",
  },
  { label: "Contact", href: "#contact", ocid: "nav.contact.link" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-sm shadow-lg border-b" : "bg-transparent"
      }`}
      style={
        scrolled
          ? {
              backgroundColor: "oklch(0.10 0.012 260 / 0.95)",
              borderColor: "oklch(0.28 0.05 260)",
            }
          : {}
      }
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNav("#hero")}
          className="font-display font-bold text-lg tracking-tight"
          style={{ color: "oklch(0.65 0.22 255)" }}
        >
          Subha<span> G S</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                data-ocid={link.ocid}
                onClick={() => handleNav(link.href)}
                className="px-3 py-2 rounded-md text-sm font-medium transition-colors text-white/70 hover:text-white hover:bg-white/5"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-md transition-colors text-white"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="lg:hidden border-b shadow-xl"
          style={{
            backgroundColor: "oklch(0.10 0.012 260 / 0.98)",
            borderColor: "oklch(0.28 0.05 260)",
          }}
        >
          <ul className="max-w-6xl mx-auto px-6 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  type="button"
                  data-ocid={link.ocid}
                  onClick={() => handleNav(link.href)}
                  className="w-full text-left px-3 py-2.5 rounded-md text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg dot-grid"
    >
      {/* Electric orbs */}
      <div
        className="absolute top-1/4 left-10 w-72 h-72 rounded-full opacity-20 blur-3xl"
        style={{ background: "oklch(0.60 0.22 255)" }}
      />
      <div
        className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full opacity-15 blur-3xl"
        style={{ background: "oklch(0.55 0.18 280)" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl"
        style={{ background: "oklch(0.65 0.22 255)" }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-8 backdrop-blur-sm"
          style={{
            borderColor: "oklch(0.55 0.16 255 / 0.4)",
            backgroundColor: "oklch(0.55 0.16 255 / 0.08)",
          }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span
            className="text-sm font-medium"
            style={{ color: "oklch(0.80 0.08 255)" }}
          >
            Available for opportunities
          </span>
        </div>

        {/* Name */}
        <h1
          className="font-display text-5xl md:text-7xl font-bold mb-4 tracking-tight leading-none"
          style={{
            color: "oklch(0.65 0.22 255)",
            textShadow: "0 0 40px oklch(0.65 0.22 255 / 0.5)",
          }}
        >
          Subha G S
        </h1>

        {/* Title */}
        <p
          className="text-xl md:text-2xl font-medium mb-6"
          style={{ color: "oklch(0.78 0.10 255)" }}
        >
          Full Stack Developer
          <span className="mx-2 opacity-40">|</span>
          Cybersecurity Enthusiast
        </p>

        {/* Tagline */}
        <p
          className="text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "oklch(0.68 0.05 260)" }}
        >
          Building secure, scalable, and efficient web applications with a
          strong foundation in programming and cybersecurity.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            data-ocid="hero.view_projects.primary_button"
            size="lg"
            onClick={() => handleScroll("#projects")}
            className="px-8 py-6 text-base font-semibold rounded-xl transition-all hover:scale-105 electric-glow"
            style={{
              background: "oklch(0.60 0.22 255)",
              color: "white",
              boxShadow: "0 0 30px oklch(0.60 0.22 255 / 0.4)",
            }}
          >
            View Projects
          </Button>
          {/* Contact Me button + scroll arrow below it */}
          <div className="flex flex-col items-center gap-2">
            <Button
              data-ocid="hero.contact.secondary_button"
              variant="outline"
              size="lg"
              onClick={() => handleScroll("#contact")}
              className="px-8 py-6 text-base font-semibold rounded-xl text-white bg-transparent transition-all hover:scale-105"
              style={{
                borderColor: "oklch(0.55 0.16 255 / 0.5)",
                backgroundColor: "oklch(0.55 0.16 255 / 0.08)",
              }}
            >
              Contact Me
            </Button>
            <div className="animate-bounce opacity-50">
              <ChevronDown size={24} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Section Heading ──────────────────────────────────────────────────────────
function SectionHeading({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <AnimSection className="text-center mb-14">
      <span
        className="text-xs font-bold uppercase tracking-widest"
        style={{ color: "oklch(0.62 0.18 255)" }}
      >
        {label}
      </span>
      <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 text-white">
        {title}
      </h2>
      <div
        className="mx-auto mt-4 h-1 w-16 rounded-full"
        style={{
          background: "oklch(0.62 0.20 255)",
          boxShadow: "0 0 12px oklch(0.62 0.20 255 / 0.6)",
        }}
      />
    </AnimSection>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-24 section-mid">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading label="Who I Am" title="About Me" />
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <AnimSection delay={100}>
            <p
              className="text-lg leading-relaxed mb-6"
              style={{ color: "oklch(0.75 0.05 260)" }}
            >
              Subha G S is a dedicated Computer Science Engineering student with
              a strong interest in software development, full stack
              technologies, and cybersecurity. Passionate about solving
              real-world problems through technology, Subha continuously
              improves technical skills in programming, systems administration,
              and secure application development.
            </p>
            <p
              className="text-lg leading-relaxed"
              style={{ color: "oklch(0.75 0.05 260)" }}
            >
              Known for curiosity, problem solving, and a commitment to building
              efficient and reliable software solutions.
            </p>
          </AnimSection>

          {/* Info cards */}
          <div className="flex flex-col gap-4">
            {[
              {
                icon: <GraduationCap size={20} />,
                title: "Education",
                content:
                  "B.E. Computer Science Engineering\nRMD Engineering College (2022–2026)",
                delay: 200,
              },
              {
                icon: <Globe size={20} />,
                title: "Languages",
                badges: [
                  { label: "English", value: "Fluent" },
                  { label: "Tamil", value: "Fluent" },
                ],
                delay: 300,
              },
              {
                icon: <Briefcase size={20} />,
                title: "Focus Areas",
                content:
                  "Full Stack Development · Cybersecurity · Database Management · System Design",
                delay: 400,
              },
            ].map((card) => (
              <AnimSection
                key={card.title}
                delay={card.delay as 100 | 200 | 300 | 400}
                className="dark-card rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.60 0.20 255 / 0.15)" }}
                  >
                    <span style={{ color: "oklch(0.65 0.20 255)" }}>
                      {card.icon}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-white">
                    {card.title}
                  </h3>
                </div>
                {card.content && (
                  <p
                    className="text-sm whitespace-pre-line"
                    style={{ color: "oklch(0.65 0.06 260)" }}
                  >
                    {card.content}
                  </p>
                )}
                {card.badges && (
                  <div className="flex flex-col gap-2">
                    {card.badges.map((b) => (
                      <div
                        key={b.label}
                        className="flex justify-between text-sm"
                      >
                        <span style={{ color: "oklch(0.75 0.05 260)" }}>
                          {b.label}
                        </span>
                        <Badge
                          variant="secondary"
                          className="text-xs"
                          style={{
                            background: "oklch(0.60 0.18 255 / 0.15)",
                            color: "oklch(0.75 0.12 255)",
                            border: "1px solid oklch(0.55 0.14 255 / 0.3)",
                          }}
                        >
                          {b.value}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </AnimSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────
const SKILLS = [
  {
    category: "Programming Languages",
    icon: <Code2 size={18} />,
    items: ["Python", "C++", "C", "Java", "SQL"],
  },
  {
    category: "Web Technologies",
    icon: <Globe size={18} />,
    items: ["HTML", "CSS"],
  },
  {
    category: "Core Areas",
    icon: <Cpu size={18} />,
    items: [
      "Full Stack Development",
      "Cybersecurity Fundamentals",
      "Database Management",
      "Problem Solving",
      "System Design Basics",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="py-24 section-dark">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading label="What I Know" title="Skills & Technologies" />
        <div className="grid md:grid-cols-3 gap-6">
          {SKILLS.map((group, i) => (
            <AnimSection
              key={group.category}
              delay={(i * 100) as 100 | 200 | 300}
              className="dark-card rounded-xl p-6"
            >
              <div className="flex items-center gap-2 mb-5">
                <span style={{ color: "oklch(0.65 0.20 255)" }}>
                  {group.icon}
                </span>
                <h3
                  className="font-display font-semibold text-sm uppercase tracking-wider"
                  style={{ color: "oklch(0.65 0.18 255)" }}
                >
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    icon: <Shield size={28} />,
    title: "Caesar Cipher",
    subtitle: "Text Encryption & Decryption Tool",
    description:
      "A system that encrypts and decrypts text using a shifted letter algorithm based on a secret key. Demonstrates understanding of cryptographic fundamentals and secure data handling.",
    tag: "Cryptography",
    tagColor: "oklch(0.60 0.20 255)",
    href: "https://www.linkedin.com/posts/subha-g-s-8211a0270_internship-caesarcipher-cryptography-activity-7277727832993099776-j71m?utm_source=share&utm_medium=member_desktop",
    ocid: "projects.caesar_cipher.card",
  },
  {
    icon: <Users size={28} />,
    title: "Student Attendance Management",
    subtitle: "Face Recognition Attendance",
    description:
      "A system that uses face capture and recognition to automatically mark student attendance. Includes automated attendance marking, secure data storage, and easy record access for teachers and administrators.",
    tag: "Computer Vision",
    tagColor: "oklch(0.55 0.18 160)",
    href: "https://github.com/gssubha/SmartAttendance",
    ocid: "projects.attendance.card",
  },
  {
    icon: <Lock size={28} />,
    title: "Passwordless Login",
    subtitle: "OTP & Magic Link Login",
    description:
      "A secure authentication system that allows users to log in without traditional passwords using OTP or magic link verification. Includes secure user verification, authentication logic, and safe login session management.",
    tag: "Security",
    tagColor: "oklch(0.58 0.20 30)",
    href: "https://github.com/gssubha/SmartAttendance",
    ocid: "projects.passwordless.card",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24 section-mid">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading label="What I've Built" title="Projects" />
        <div className="grid md:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <AnimSection key={p.title} delay={(i * 100) as 100 | 200 | 300}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid={p.ocid}
                className="project-card dark-card rounded-xl p-6 flex flex-col h-full cursor-pointer block"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: `${p.tagColor.replace(")", " / 0.15)")}`,
                  }}
                >
                  <span style={{ color: p.tagColor }}>{p.icon}</span>
                </div>
                <Badge
                  className="mb-3 text-xs font-semibold w-fit"
                  style={{
                    background: `${p.tagColor.replace(")", " / 0.12)")}`,
                    color: p.tagColor,
                    border: `1px solid ${p.tagColor.replace(")", " / 0.30)")}`,
                  }}
                >
                  {p.tag}
                </Badge>
                <h3 className="font-display font-bold text-lg text-white mb-1">
                  {p.title}
                </h3>
                <p
                  className="text-sm font-medium mb-3"
                  style={{ color: "oklch(0.60 0.10 255)" }}
                >
                  {p.subtitle}
                </p>
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: "oklch(0.68 0.05 260)" }}
                >
                  {p.description}
                </p>
                <div
                  className="flex items-center gap-1.5 mt-4 text-xs font-medium"
                  style={{ color: "oklch(0.62 0.16 255)" }}
                >
                  <ExternalLink size={12} />
                  View Project
                </div>
              </a>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Education ────────────────────────────────────────────────────────────────
const EDUCATION = [
  {
    institution: "RMD Engineering College",
    degree: "Bachelor of Engineering in Computer Science",
    score: "CGPA: 8.0",
    period: "2022 – 2026",
  },
  {
    institution: "Velammal Matric Higher Secondary School",
    degree: "12th Grade – Computer Science",
    score: "Score: 89%",
    period: "2021 – 2022",
  },
  {
    institution: "Velammal Matric Higher Secondary School",
    degree: "10th Grade",
    score: "Score: 72.8%",
    period: "2019 – 2020",
  },
];

function Education() {
  return (
    <section id="education" className="py-24 section-dark">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading label="Academic Background" title="Education" />
        <div className="relative">
          <div
            className="absolute left-5 top-2 bottom-2 w-0.5 hidden md:block"
            style={{ background: "oklch(0.35 0.10 255 / 0.5)" }}
          />
          <div className="flex flex-col gap-6">
            {EDUCATION.map((edu, i) => (
              <AnimSection
                key={edu.degree}
                delay={(i * 100) as 100 | 200 | 300}
                className="md:pl-16 relative"
              >
                <div
                  className="absolute left-3.5 top-6 w-3 h-3 rounded-full hidden md:block"
                  style={{
                    background: "oklch(0.60 0.20 255)",
                    boxShadow: "0 0 10px oklch(0.60 0.20 255 / 0.6)",
                  }}
                />
                <div className="dark-card rounded-xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-display font-bold text-white">
                        {edu.institution}
                      </h3>
                      <p
                        className="text-sm mt-0.5"
                        style={{ color: "oklch(0.68 0.06 260)" }}
                      >
                        {edu.degree}
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="text-xs shrink-0"
                      style={{
                        background: "oklch(0.60 0.18 255 / 0.15)",
                        color: "oklch(0.72 0.10 255)",
                        border: "1px solid oklch(0.55 0.14 255 / 0.3)",
                      }}
                    >
                      {edu.period}
                    </Badge>
                  </div>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "oklch(0.62 0.18 255)" }}
                  >
                    {edu.score}
                  </span>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Internships ──────────────────────────────────────────────────────────────
const INTERNSHIPS = [
  {
    company: "Prodigy Infotech",
    role: "Software Development Intern",
    period: "June 2024",
    desc: "Gained hands-on experience in software development practices and project workflows.",
  },
  {
    company: "Eagle Tech IT Solutions",
    role: "IT Intern",
    period: "November 2023 – December 2023",
    desc: "Worked on IT infrastructure support and development projects within the organization.",
  },
  {
    company: "Technohacks Education",
    role: "Technology Intern",
    period: "December 2024 – January 2025",
    desc: "Contributed to educational technology initiatives and hands-on coding projects.",
  },
];

function Experience() {
  return (
    <section id="experience" className="py-24 section-mid">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading label="Work Experience" title="Internships" />
        <div className="flex flex-col gap-5">
          {INTERNSHIPS.map((intern, i) => (
            <AnimSection
              key={intern.company}
              delay={(i * 100) as 100 | 200 | 300}
              className="dark-card rounded-xl p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.60 0.20 255 / 0.15)" }}
                  >
                    <Briefcase
                      size={18}
                      style={{ color: "oklch(0.65 0.18 255)" }}
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white">
                      {intern.company}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: "oklch(0.62 0.16 255)" }}
                    >
                      {intern.role}
                    </p>
                  </div>
                </div>
                <span
                  className="text-xs font-medium px-3 py-1.5 rounded-full shrink-0"
                  style={{
                    background: "oklch(0.60 0.18 255 / 0.12)",
                    color: "oklch(0.72 0.12 255)",
                    border: "1px solid oklch(0.55 0.14 255 / 0.25)",
                  }}
                >
                  {intern.period}
                </span>
              </div>
              <p
                className="text-sm pl-13"
                style={{ color: "oklch(0.68 0.05 260)" }}
              >
                {intern.desc}
              </p>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Certifications ───────────────────────────────────────────────────────────
const CERTS = [
  {
    provider: "Infosys Springboard",
    certs: ["Python Foundation Certificate", "Introduction to Cyber Security"],
  },
  {
    provider: "Udemy",
    certs: [
      "Ethical Hacking: AI Chatbots",
      "Cyber Security's Frontier: Emerging Trends and Technology",
    ],
  },
  {
    provider: "Cisco",
    certs: ["Introduction to Cybersecurity"],
  },
];

function Certifications() {
  return (
    <section id="certifications" className="py-24 section-dark">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading label="Credentials" title="Certifications" />
        <div className="grid md:grid-cols-3 gap-6">
          {CERTS.map((group, i) => (
            <AnimSection
              key={group.provider}
              delay={(i * 100) as 100 | 200 | 300}
              className="dark-card rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: "oklch(0.60 0.20 255 / 0.15)" }}
                >
                  <Award size={18} style={{ color: "oklch(0.65 0.20 255)" }} />
                </div>
                <h3 className="font-display font-bold text-white">
                  {group.provider}
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5">
                {group.certs.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-2 text-sm"
                    style={{ color: "oklch(0.70 0.05 260)" }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                      style={{
                        background: "oklch(0.62 0.20 255)",
                        boxShadow: "0 0 6px oklch(0.62 0.20 255 / 0.5)",
                      }}
                    />
                    {cert}
                  </li>
                ))}
              </ul>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" className="py-24 section-mid">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <SectionHeading label="Get In Touch" title="Contact Me" />
        <AnimSection
          delay={100}
          className="grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto"
        >
          {/* Phone */}
          <div className="dark-card rounded-xl p-5 flex items-center gap-4">
            <div
              className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: "oklch(0.60 0.20 255 / 0.15)" }}
            >
              <Phone size={20} style={{ color: "oklch(0.65 0.18 255)" }} />
            </div>
            <div className="text-left">
              <p
                className="text-xs font-medium"
                style={{ color: "oklch(0.55 0.10 255)" }}
              >
                Phone
              </p>
              <p className="text-white text-sm font-medium mt-0.5">
                +91 7904979101
              </p>
            </div>
          </div>

          {/* Email */}
          <a
            data-ocid="contact.email.link"
            href="mailto:subhags3314@gmail.com"
            className="dark-card rounded-xl p-5 flex items-center gap-4 group transition-all hover:border-blue-500/50"
          >
            <div
              className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
              style={{ background: "oklch(0.60 0.20 255 / 0.15)" }}
            >
              <Mail size={20} style={{ color: "oklch(0.65 0.18 255)" }} />
            </div>
            <div className="text-left">
              <p
                className="text-xs font-medium"
                style={{ color: "oklch(0.55 0.10 255)" }}
              >
                Email
              </p>
              <p className="text-white text-sm font-medium mt-0.5">
                subhags3314@gmail.com
              </p>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            data-ocid="contact.linkedin.link"
            href="https://linkedin.com/in/subha-g-s"
            target="_blank"
            rel="noopener noreferrer"
            className="dark-card rounded-xl p-5 flex items-center gap-4 group transition-all hover:border-blue-500/50"
          >
            <div
              className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
              style={{ background: "oklch(0.60 0.20 255 / 0.15)" }}
            >
              <Linkedin size={20} style={{ color: "oklch(0.65 0.18 255)" }} />
            </div>
            <div className="text-left">
              <p
                className="text-xs font-medium"
                style={{ color: "oklch(0.55 0.10 255)" }}
              >
                LinkedIn
              </p>
              <p className="text-white text-sm font-medium mt-0.5">Subha G S</p>
            </div>
          </a>

          {/* GitHub */}
          <a
            data-ocid="contact.github.link"
            href="https://github.com/gssubha"
            target="_blank"
            rel="noopener noreferrer"
            className="dark-card rounded-xl p-5 flex items-center gap-4 group transition-all hover:border-blue-500/50"
          >
            <div
              className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform"
              style={{ background: "oklch(0.60 0.20 255 / 0.15)" }}
            >
              <Github size={20} style={{ color: "oklch(0.65 0.18 255)" }} />
            </div>
            <div className="text-left">
              <p
                className="text-xs font-medium"
                style={{ color: "oklch(0.55 0.10 255)" }}
              >
                GitHub
              </p>
              <p className="text-white text-sm font-medium mt-0.5">gssubha</p>
            </div>
          </a>
        </AnimSection>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const host = typeof window !== "undefined" ? window.location.hostname : "";
  return (
    <footer
      className="py-6 text-center text-sm border-t"
      style={{
        background: "oklch(0.07 0.012 260)",
        borderColor: "oklch(0.22 0.04 260)",
        color: "oklch(0.48 0.06 255)",
      }}
    >
      © {year}.{" "}
      <a
        href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(host)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-white transition-colors"
      >
        Built with ❤️ using caffeine.ai
      </a>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
