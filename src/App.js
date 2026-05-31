import { useState, useEffect, useRef } from "react";

const NAV = ["About", "Skills", "Experience", "Projects", "Achievements", "Contact"];

const SKILLS = {
  Backend: ["Java Spring Boot", "Node.js", "Express.js", "FastAPI", "REST APIs", "JWT Auth", "WebSockets", "Microservices", "RBAC"],
  "AI & LLM": ["LLM Integration", "RAG", "Prompt Engineering", "Vector Search", "OpenAI API", "Claude API", "NLP", "TF-IDF", "Scikit-learn", "Langchain"],
  "Distributed Systems": ["Kafka", "Redis", "Microservice Architecture", "Event-driven arch", "API Gateway", "Query Optimization", "Composite Indexing"],
  "DevOps & Cloud": ["Docker", "Kubernetes", "AWS EC2", "CI/CD", "Git", "GitHub"],
  Frontend: ["React.js", "React Native", "Redux Toolkit", "HTML5", "CSS3"],
  Databases: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Mongoose ODM"],
  Languages: ["Java", "JavaScript ES6+", "Python"],
};

const EXPERIENCE = [
  {
    role: "Software Developer",
    company: "BCV ClaimPro Assist Pvt. Ltd.",
    period: "Oct 2025 – Present",
    location: "Gurgaon",
    color: "#818CF8",
    bg: "rgba(129,140,248,0.08)",
    points: [
      "Built end-to-end insurance claim platform from scratch serving 4 user roles (Admin, Vendor, Customer, Driver)",
      "Shipped 10+ production REST APIs with JWT-based RBAC — zero unauthorized access incidents",
      "WebSocket real-time notifications & MySQL query optimization with composite indexes",
      "Integrated ZohoBooks API for automated invoice & payment tracking",
      "AWS EC2 deployment with separate staging & production environments",
    ],
  },
  {
    role: "Frontend Developer",
    company: "YES IT Labs",
    period: "Mar – Sep 2025",
    location: "Noida",
    color: "#34D399",
    bg: "rgba(52,211,153,0.08)",
    points: [
      "Reduced rendering time by 25% via React.memo, useCallback, lazy loading & FlatList virtualization",
      "Delivered 20+ reusable components with Redux Toolkit state management",
      "Eliminated 15% of user-facing crashes fixing Android/iOS cross-platform bugs",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Saffron Synaptiq Software Lab",
    period: "Aug 2024 – Jan 2025",
    location: "Greater Noida",
    color: "#F472B6",
    bg: "rgba(244,114,182,0.08)",
    points: [
      "Automated 5+ manual Excel workflows with Mendix pipelines & optimized SQL schemas",
      "Validated through unit, integration, and UAT test cycles",
    ],
  },
];

const PROJECTS = [
  {
    name: "Doctor Appointment Booking App",
    stack: ["Node.js", "MongoDB", "JWT", "React.js", "REST APIs"],
    desc: "Full-stack MERN app with doctor search, appointment booking/cancellation, 10+ REST APIs with JWT auth, bcrypt hashing, RBAC middleware, and slot-conflict detection across MVC layers.",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    icon: "🏥",
    github: "https://github.com/sonikumari231/Doctor-Appointment-Booking-Project.git",
  },
  {
    name: "Employee Management System",
    stack: ["Spring Boot", "Java", "MySQL", "Hibernate"],
    desc: "RESTful CRUD microservice with typed DTOs, Bean Validation, Spring Data JPA/Hibernate, and @ControllerAdvice global exception handler returning structured JSON payloads.",
    gradient: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
    icon: "👥",
    github: "https://github.com/sonikumari231/Employee_Management_System.git",
  },
  {
    name: "Blog Application",
    stack: ["Node.js", "Express.js", "MongoDB", "JWT"],
    desc: "Blog app with user authentication for secure login and registration. Full CRUD functionality for blog posts — users can create, read, update, and delete content effortlessly.",
    gradient: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
    icon: "✍️",
    github: "https://github.com/sonikumari231/BLOG-APP.git",
  },
  {
    name: "Real-Time Chat Application",
    stack: ["Node.js", "Socket.io", "JavaScript", "HTML/CSS"],
    desc: "Real-time chat app using Node.js and Socket.io for instant, bi-directional communication. Responsive UI designed for optimal usability across all devices.",
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    icon: "💬",
    github: "https://github.com/sonikumari231/chating.git",
  },
  {
    name: "Office Employees Management System",
    stack: ["Python", "Django", "HTML", "CSS", "Bootstrap"],
    desc: "Distributed application to maintain and manage employee details. Built with Django backend and Bootstrap frontend for a clean, responsive interface.",
    gradient: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
    icon: "🏢",
    github: "https://github.com/sonikumari231/Employee-Management-System.git",
  },
  {
    name: "Toxic Comments Classifier",
    stack: ["Python", "NLP", "Scikit-learn", "TF-IDF"],
    desc: "NLP pipeline with TF-IDF vectorization and Logistic Regression/Naive Bayes/SVM models; resolved class imbalance via stratified splits and benchmarked all 3 models using F1, precision, and recall.",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    icon: "🤖",
    github: "https://github.com/sonikumari231/Toxic-Comments-Classification.git",
  },
];

const ACHIEVEMENTS = [
  { text: "Code Jam to I/O for Women 2022 — Global Rank 1813", icon: "🏆", color: "#F59E0B" },
  { text: "Rank 1 — Diversity Hackathon", icon: "🥇", color: "#818CF8" },
  { text: "ACCIO-WARS Coding Contest — Rank 931 out of 11,000+ participants", icon: "⚔️", color: "#F472B6" },
  { text: "Google Kick Start 2022 Round-E — Global Rank 7051", icon: "🚀", color: "#34D399" },
  { text: "Google Kick Start 2021 Round-H — Global Rank 3868", icon: "🚀", color: "#34D399" },
  { text: "Newton Grand Coding Contest 2022 — Rank 1970 among 11,062 participants", icon: "💡", color: "#60A5FA" },
  { text: "Semi-Finalist — TechGig Geek Goddess 2022 (Open Round)", icon: "🌟", color: "#F59E0B" },
  { text: "Semi-Finalist — TechGig Geek Goddess 2021", icon: "🌟", color: "#F59E0B" },
  { text: "Winning Quiz Challenge — Devfest India 2021", icon: "🎯", color: "#818CF8" },
  { text: "Code Gladiators 2022 — Semifinalist", icon: "⚡", color: "#34D399" },
];

const CONTACT = [
  { label: "Email", value: "sonikumarinc@gmail.com", href: "mailto:sonikumarinc@gmail.com", icon: "✉️", color: "#818CF8" },
  { label: "Phone", value: "+91-7979022923", href: "tel:+917979022923", icon: "📱", color: "#34D399" },
  { label: "LinkedIn", value: "linkedin.com/in/soni-kumari", href: "https://www.linkedin.com/in/soni-kumari-0817bb203/", icon: "💼", color: "#60A5FA" },
  { label: "GitHub", value: "github.com/sonikumari231", href: "https://github.com/sonikumari231", icon: "🐙", color: "#F472B6" },
  { label: "LeetCode", value: "leetcode.com/sonikumarinc", href: "https://leetcode.com/u/sonikumarinc/", icon: "⚡", color: "#F59E0B" },
  { label: "GeeksForGeeks", value: "gfg/sonikumarinc", href: "https://www.geeksforgeeks.org/profile/sonikumarinc", icon: "🟢", color: "#34D399" },
];

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Section({ id, children }) {
  const [ref, visible] = useInView();
  return (
    <section id={id} ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(36px)",
      transition: "all 0.8s cubic-bezier(.16,1,.3,1)",
      padding: "90px 0"
    }}>
      {children}
    </section>
  );
}

const SKILL_COLORS = ["#818CF8","#34D399","#F472B6","#F59E0B","#60A5FA","#A78BFA","#FB923C"];

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [scrolled, setScrolled] = useState(false);
  const [typed, setTyped] = useState("");
  const [openExp, setOpenExp] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const roles = ["Full-Stack Developer", "Backend Engineer", "AI Integrator", "NIT Jamshedpur '23"];
  const roleIdx = useRef(0);
  const charIdx = useRef(0);

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 40); if (menuOpen) setMenuOpen(false); };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    let timeout;
    const type = () => {
      const role = roles[roleIdx.current];
      if (charIdx.current <= role.length) {
        setTyped(role.slice(0, charIdx.current));
        charIdx.current++;
        timeout = setTimeout(type, 75);
      } else {
        timeout = setTimeout(() => {
          roleIdx.current = (roleIdx.current + 1) % roles.length;
          charIdx.current = 0;
          type();
        }, 1800);
      }
    };
    type();
    return () => clearTimeout(timeout);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onScroll = () => {
      const sections = NAV.map(n => document.getElementById(n.toLowerCase()));
      let cur = "About";
      sections.forEach(s => { if (s && window.scrollY >= s.offsetTop - 140) cur = s.id.charAt(0).toUpperCase() + s.id.slice(1); });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: #070710; color: #E2E8F0; font-family: 'Space Grotesk', sans-serif; overflow-x: hidden; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: #070710; }
    ::-webkit-scrollbar-thumb { background: linear-gradient(#818CF8, #34D399); border-radius: 2px; }
    a { color: inherit; text-decoration: none; }
    .container { max-width: 1020px; margin: 0 auto; padding: 0 24px; }

    /* NAV */
    .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; transition: all 0.4s; }
    .nav-scrolled { background: rgba(7,7,16,0.85); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(129,140,248,0.12); }
    .nav-inner { max-width: 1020px; margin: 0 auto; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; height: 64px; }
    .nav-logo { font-family: 'Space Mono', monospace; font-size: 16px; font-weight: 700; cursor: pointer; background: linear-gradient(135deg, #818CF8, #34D399); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .nav-links { display: flex; gap: 6px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 40px; padding: 4px 8px; }
    .nav-link { font-size: 13px; font-weight: 500; color: #64748B; cursor: pointer; transition: all 0.2s; padding: 6px 14px; border-radius: 30px; }
    .nav-link:hover { color: #E2E8F0; }
    .nav-link.active { color: #fff; background: linear-gradient(135deg, #818CF8, #6366F1); box-shadow: 0 2px 12px rgba(129,140,248,0.4); }
    .hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: 4px; background: none; border: none; }
    .hamburger span { display: block; width: 22px; height: 2px; background: #E2E8F0; border-radius: 2px; transition: all 0.3s; }
    .mobile-menu { display: none; position: fixed; top: 64px; left: 0; right: 0; background: rgba(7,7,16,0.97); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(129,140,248,0.15); z-index: 999; padding: 12px 24px 20px; flex-direction: column; gap: 2px; }
    .mobile-menu.open { display: flex; }
    .mobile-nav-link { font-size: 15px; font-weight: 500; color: #64748B; cursor: pointer; padding: 13px 0; border-bottom: 1px solid rgba(255,255,255,0.05); transition: color 0.2s; }
    .mobile-nav-link:last-child { border-bottom: none; }
    .mobile-nav-link.active { color: #818CF8; }

    /* BUTTONS */
    .btn { display: inline-flex; align-items: center; gap: 8px; padding: 12px 26px; border-radius: 40px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.25s; border: none; font-family: 'Space Grotesk', sans-serif; letter-spacing: 0.3px; }
    .btn-primary { background: linear-gradient(135deg, #818CF8 0%, #6366F1 100%); color: #fff; box-shadow: 0 4px 20px rgba(129,140,248,0.35); }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(129,140,248,0.5); }
    .btn-outline { background: rgba(255,255,255,0.04); color: #E2E8F0; border: 1px solid rgba(255,255,255,0.12); }
    .btn-outline:hover { border-color: rgba(129,140,248,0.5); color: #818CF8; background: rgba(129,140,248,0.06); }
    .btn-sm { padding: 9px 20px; font-size: 13px; }

    /* SECTION LABELS */
    .section-label { font-family: 'Space Mono', monospace; font-size: 11px; color: #818CF8; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 10px; display: flex; align-items: center; gap: 10px; }
    .section-label::before { content: ''; display: block; width: 24px; height: 1px; background: #818CF8; }
    .section-title { font-size: clamp(26px, 4vw, 42px); font-weight: 700; margin-bottom: 48px; line-height: 1.15; }

    /* HERO */
    .gradient-text { background: linear-gradient(135deg, #818CF8 0%, #34D399 50%, #F472B6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .hero-badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(52,211,153,0.08); border: 1px solid rgba(52,211,153,0.25); border-radius: 40px; padding: 8px 18px; font-size: 12px; color: #34D399; margin-bottom: 28px; font-weight: 500; }
    .dot-green { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; background: #34D399; animation: pulse-green 2s ease-in-out infinite; }
    .hero-stats { display: flex; gap: 40px; margin-top: 56px; flex-wrap: wrap; }
    .stat-item { position: relative; }
    .stat-item::after { content: ''; position: absolute; right: -20px; top: 10%; height: 80%; width: 1px; background: rgba(255,255,255,0.07); }
    .stat-item:last-child::after { display: none; }
    .stat-num { font-size: 28px; font-weight: 700; font-family: 'Space Mono', monospace; background: linear-gradient(135deg, #818CF8, #34D399); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .stat-label { font-size: 11px; color: #475569; margin-top: 3px; letter-spacing: 0.5px; }
    .hero-btns { display: flex; gap: 14px; flex-wrap: wrap; }
    .cursor { display: inline-block; width: 2px; height: 0.9em; background: linear-gradient(#818CF8, #34D399); margin-left: 3px; animation: blink 1s step-end infinite; vertical-align: middle; border-radius: 1px; }
    .noise { position: absolute; inset: 0; opacity: 0.025; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); pointer-events: none; }
    .orb { position: absolute; border-radius: 50%; filter: blur(100px); pointer-events: none; }

    /* SKILLS */
    .skill-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 18px; }
    .skill-card { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07); border-radius: 18px; padding: 24px; transition: all 0.3s; position: relative; overflow: hidden; }
    .skill-card::before { content: ''; position: absolute; inset: 0; opacity: 0; transition: opacity 0.3s; border-radius: 18px; }
    .skill-card:hover { transform: translateY(-4px); border-color: rgba(129,140,248,0.25); box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
    .skill-cat { font-size: 11px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 14px; font-family: 'Space Mono', monospace; display: flex; align-items: center; gap: 8px; }
    .skill-cat::after { content: ''; flex: 1; height: 1px; background: currentColor; opacity: 0.15; }
    .skill-tags { display: flex; flex-wrap: wrap; gap: 7px; }
    .skill-tag { border-radius: 7px; padding: 4px 10px; font-size: 11px; font-family: 'Space Mono', monospace; transition: all 0.2s; cursor: default; font-weight: 400; }

    /* EXPERIENCE */
    .exp-wrapper { position: relative; padding-left: 28px; }
    .exp-line { position: absolute; left: 7px; top: 12px; bottom: 12px; width: 1px; background: linear-gradient(to bottom, rgba(129,140,248,0.4), rgba(52,211,153,0.2), transparent); }
    .exp-item { margin-bottom: 24px; position: relative; }
    .exp-dot { position: absolute; left: -24px; top: 8px; width: 14px; height: 14px; border-radius: 50%; border: 2px solid; transition: all 0.3s; z-index: 1; }
    .exp-card { border-radius: 16px; padding: 22px 24px; border: 1px solid rgba(255,255,255,0.07); cursor: pointer; transition: all 0.3s; }
    .exp-card:hover { border-color: rgba(129,140,248,0.2); }
    .exp-card.open { border-color: rgba(129,140,248,0.25); }
    .exp-role { font-size: 17px; font-weight: 700; margin-bottom: 4px; }
    .exp-meta { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 2px; }
    .exp-company { font-size: 13px; color: #64748B; }
    .exp-pill { font-size: 10px; font-family: 'Space Mono', monospace; padding: 2px 10px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1); color: #64748B; }
    .exp-period { font-size: 11px; font-family: 'Space Mono', monospace; color: #334155; margin-top: 2px; }
    .exp-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .exp-arrow { color: #334155; font-size: 12px; transition: transform 0.3s; flex-shrink: 0; margin-top: 6px; }
    .exp-points { margin-top: 16px; list-style: none; display: flex; flex-direction: column; gap: 10px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.05); }
    .exp-points li { font-size: 13.5px; color: #94A3B8; padding-left: 18px; position: relative; line-height: 1.65; }
    .exp-points li::before { content: '▸'; position: absolute; left: 0; font-size: 11px; top: 2px; }

    /* PROJECTS */
    .proj-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
    .proj-card { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07); border-radius: 20px; padding: 0; transition: all 0.3s; display: flex; flex-direction: column; overflow: hidden; }
    .proj-card:hover { transform: translateY(-6px); box-shadow: 0 24px 48px rgba(0,0,0,0.5); border-color: rgba(255,255,255,0.12); }
    .proj-header { padding: 28px 24px 20px; position: relative; overflow: hidden; }
    .proj-header-bg { position: absolute; inset: 0; opacity: 0.12; }
    .proj-icon { font-size: 32px; margin-bottom: 12px; position: relative; }
    .proj-name { font-size: 16px; font-weight: 700; line-height: 1.3; position: relative; }
    .proj-body { padding: 0 24px 24px; display: flex; flex-direction: column; gap: 14px; flex: 1; }
    .proj-desc { font-size: 13px; color: #64748B; line-height: 1.75; flex: 1; }
    .proj-tags { display: flex; flex-wrap: wrap; gap: 7px; }
    .proj-tag { font-size: 11px; font-family: 'Space Mono', monospace; padding: 3px 10px; border-radius: 6px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: #94A3B8; }

    /* ACHIEVEMENTS */
    .ach-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 14px; }
    .ach-card { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 18px 20px; display: flex; align-items: flex-start; gap: 14px; transition: all 0.25s; }
    .ach-card:hover { transform: translateY(-3px); border-color: rgba(255,255,255,0.12); box-shadow: 0 12px 32px rgba(0,0,0,0.3); }
    .ach-icon-wrap { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
    .ach-text { font-size: 13px; color: #94A3B8; line-height: 1.65; padding-top: 2px; }

    /* CONTACT */
    .contact-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; }
    .contact-card { background: rgba(255,255,255,0.025); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 18px 22px; display: flex; align-items: center; gap: 14px; transition: all 0.25s; }
    .contact-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.3); }
    .contact-icon-wrap { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
    .contact-label { font-size: 10px; color: #334155; letter-spacing: 1.5px; text-transform: uppercase; font-family: 'Space Mono', monospace; margin-bottom: 3px; }
    .contact-val { font-size: 13px; color: #E2E8F0; word-break: break-all; font-weight: 500; }

    /* DIVIDER */
    .divider { height: 1px; background: linear-gradient(to right, transparent, rgba(129,140,248,0.2), transparent); margin: 0; }

    /* ANIMATIONS */
    @keyframes blink { 50% { opacity: 0; } }
    @keyframes pulse-green { 0%,100% { box-shadow: 0 0 0 0 rgba(52,211,153,0.4); } 50% { box-shadow: 0 0 0 7px rgba(52,211,153,0); } }
    @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }

    /* RESPONSIVE */
    @media (max-width: 768px) {
      .nav-links { display: none; }
      .nav-hire-btn { display: none; }
      .hamburger { display: flex; }
      .skill-grid, .proj-grid, .ach-grid, .contact-grid { grid-template-columns: 1fr; }
      .hero-stats { gap: 24px; }
      .hero-btns { flex-direction: column; }
      .hero-btns .btn { width: 100%; justify-content: center; }
      .stat-item::after { display: none; }
    }
    @media (max-width: 480px) {
      .container { padding: 0 16px; }
      .section-title { margin-bottom: 32px; }
    }
  `;

  return (
    <>
      <style>{css}</style>

      {/* NAV */}
      <nav className={`nav${scrolled ? " nav-scrolled" : ""}`}>
        <div className="nav-inner">
          <span className="nav-logo" onClick={() => scrollTo("About")}>Soni <span style={{ color: "#E2E8F0" }}>Kumari</span></span>
          <div className="nav-links">
            {NAV.map(n => (
              <span key={n} className={`nav-link${active === n ? " active" : ""}`} onClick={() => scrollTo(n)}>{n}</span>
            ))}
          </div>
          <div className="nav-hire-btn">
            <a href="https://www.linkedin.com/in/soni-kumari-0817bb203/" target="_blank" rel="noreferrer">
              <button className="btn btn-primary btn-sm">Hire Me ✨</button>
            </a>
          </div>
          <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
            <span style={{ transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {NAV.map(n => (
          <span key={n} className={`mobile-nav-link${active === n ? " active" : ""}`} onClick={() => scrollTo(n)}>{n}</span>
        ))}
        <a href="https://www.linkedin.com/in/soni-kumari-0817bb203/" target="_blank" rel="noreferrer" style={{ marginTop: 12 }}>
          <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>Hire Me ✨</button>
        </a>
      </div>

      {/* HERO */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", paddingTop: 80, paddingBottom: 60 }}>
        <div className="noise" />
        <div className="orb" style={{ width: 500, height: 500, background: "radial-gradient(circle, #818CF8 0%, transparent 70%)", opacity: 0.07, top: -120, right: -80 }} />
        <div className="orb" style={{ width: 350, height: 350, background: "radial-gradient(circle, #34D399 0%, transparent 70%)", opacity: 0.06, bottom: 0, left: -60 }} />
        <div className="orb" style={{ width: 250, height: 250, background: "radial-gradient(circle, #F472B6 0%, transparent 70%)", opacity: 0.05, top: "40%", right: "20%" }} />
        <div className="container" style={{ position: "relative", width: "100%" }}>
          <div className="hero-badge"><div className="dot-green" /><span>Open to new opportunities</span></div>
          <h1 style={{ fontSize: "clamp(42px, 7.5vw, 80px)", fontWeight: 700, lineHeight: 1.05, marginBottom: 20, letterSpacing: "-1px" }}>
            Hi, I'm<br />
            <span className="gradient-text">Soni Kumari</span>
          </h1>
          <div style={{ fontSize: "clamp(16px, 2.2vw, 22px)", color: "#64748B", fontWeight: 400, marginBottom: 16, minHeight: 34 }}>
            <span style={{ fontFamily: "'Space Mono', monospace", color: "#94A3B8" }}>{typed}</span>
            <span className="cursor" />
          </div>
          <p style={{ fontSize: "clamp(14px, 1.4vw, 16px)", color: "#475569", maxWidth: 520, lineHeight: 1.85, marginBottom: 36 }}>
            MCA graduate from <strong style={{ color: "#94A3B8", fontWeight: 600 }}>NIT Jamshedpur</strong> with 1+ year of
            production experience building scalable backend systems, microservices, and AI-powered applications.
          </p>
          <div className="hero-btns">
            <button className="btn btn-primary" onClick={() => scrollTo("Projects")}>View My Work →</button>
            <button className="btn btn-outline" onClick={() => scrollTo("Contact")}>Let's Talk</button>
          </div>
          <div className="hero-stats">
            {[["1+", "Years Exp"], ["10+", "APIs Shipped"], ["LLM", "AI Skills"], ["10", "Achievements"]].map(([n, l]) => (
              <div key={l} className="stat-item">
                <div className="stat-num">{n}</div>
                <div className="stat-label">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* SKILLS */}
      <Section id="skills">
        <div className="container">
          <div className="section-label">Technologies</div>
          <h2 className="section-title">Technical Skills</h2>
          <div className="skill-grid">
            {Object.entries(SKILLS).map(([cat, tags], i) => {
              const c = SKILL_COLORS[i % SKILL_COLORS.length];
              return (
                <div className="skill-card" key={cat} style={{ background: `rgba(${c === "#818CF8" ? "129,140,248" : c === "#34D399" ? "52,211,153" : c === "#F472B6" ? "244,114,182" : c === "#F59E0B" ? "245,158,11" : c === "#60A5FA" ? "96,165,250" : c === "#A78BFA" ? "167,139,250" : "251,146,60"},0.03)` }}>
                  <div className="skill-cat" style={{ color: c }}>{cat}</div>
                  <div className="skill-tags">
                    {tags.map(t => (
                      <span className="skill-tag" key={t}
                        onMouseEnter={() => setHoveredSkill(t)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        style={{
                          background: hoveredSkill === t ? c + "18" : "rgba(255,255,255,0.04)",
                          border: `1px solid ${hoveredSkill === t ? c + "50" : "rgba(255,255,255,0.08)"}`,
                          color: hoveredSkill === t ? c : "#64748B"
                        }}>{t}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      <div className="divider" />

      {/* EXPERIENCE */}
      <Section id="experience">
        <div className="container">
          <div className="section-label">Career</div>
          <h2 className="section-title">Work Experience</h2>
          <div className="exp-wrapper">
            <div className="exp-line" />
            {EXPERIENCE.map((exp, i) => (
              <div className="exp-item" key={i}>
                <div className="exp-dot" style={{ borderColor: exp.color, background: openExp === i ? exp.color : "#070710", boxShadow: openExp === i ? `0 0 12px ${exp.color}60` : "none" }} />
                <div className={`exp-card${openExp === i ? " open" : ""}`}
                  style={{ background: openExp === i ? exp.bg : "rgba(255,255,255,0.02)" }}
                  onClick={() => setOpenExp(openExp === i ? -1 : i)}>
                  <div className="exp-header">
                    <div style={{ flex: 1 }}>
                      <div className="exp-role" style={{ color: openExp === i ? exp.color : "#E2E8F0" }}>{exp.role}</div>
                      <div className="exp-meta">
                        <span className="exp-company">{exp.company}</span>
                        <span className="exp-pill">{exp.location}</span>
                      </div>
                      <div className="exp-period">{exp.period}</div>
                    </div>
                    <span className="exp-arrow" style={{ transform: openExp === i ? "rotate(90deg)" : "none", color: openExp === i ? exp.color : "#334155" }}>▶</span>
                  </div>
                  {openExp === i && (
                    <ul className="exp-points">
                      {exp.points.map((p, j) => (
                        <li key={j} style={{ "--bullet-color": exp.color }}>
                          <span style={{ position: "absolute", left: 0, color: exp.color, fontSize: 11, top: 3 }}>▸</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div className="divider" />

      {/* PROJECTS */}
      <Section id="projects">
        <div className="container">
          <div className="section-label">Work</div>
          <h2 className="section-title">Featured Projects</h2>
          <div className="proj-grid">
            {PROJECTS.map((p, i) => (
              <div className="proj-card" key={i}>
                <div className="proj-header">
                  <div className="proj-header-bg" style={{ background: p.gradient }} />
                  <div className="proj-icon">{p.icon}</div>
                  <div className="proj-name" style={{ background: p.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{p.name}</div>
                </div>
                <div className="proj-body">
                  <div className="proj-desc">{p.desc}</div>
                  <div className="proj-tags">
                    {p.stack.map(s => <span className="proj-tag" key={s}>{s}</span>)}
                  </div>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, color: "#64748B", fontFamily: "'Space Mono', monospace", transition: "color 0.2s", marginTop: 4 }}
                      onMouseEnter={e => e.currentTarget.style.color = "#E2E8F0"}
                      onMouseLeave={e => e.currentTarget.style.color = "#64748B"}>
                      🐙 GitHub →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div className="divider" />

      {/* ACHIEVEMENTS */}
      <Section id="achievements">
        <div className="container">
          <div className="section-label">Recognition</div>
          <h2 className="section-title">Achievements</h2>
          <div className="ach-grid">
            {ACHIEVEMENTS.map((a, i) => (
              <div className="ach-card" key={i} style={{ borderColor: `${a.color}20` }}>
                <div className="ach-icon-wrap" style={{ background: a.color + "15" }}>{a.icon}</div>
                <div className="ach-text">{a.text}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div className="divider" />

      {/* CONTACT */}
      <Section id="contact">
        <div className="container">
          <div className="section-label">Connect</div>
          <h2 className="section-title">Get in Touch</h2>
          <p style={{ color: "#475569", marginBottom: 40, fontSize: 15, maxWidth: 480, lineHeight: 1.8 }}>
            Actively looking for backend & full-stack roles. Let's build something great together!
          </p>
          <div className="contact-grid">
            {CONTACT.map((c, i) => (
              <a href={c.href} key={i} target="_blank" rel="noreferrer" className="contact-card"
                style={{ borderColor: `${c.color}20` }}
                onMouseEnter={e => e.currentTarget.style.borderColor = c.color + "40"}
                onMouseLeave={e => e.currentTarget.style.borderColor = c.color + "20"}>
                <div className="contact-icon-wrap" style={{ background: c.color + "12" }}>{c.icon}</div>
                <div>
                  <div className="contact-label">{c.label}</div>
                  <div className="contact-val">{c.value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "32px 24px 40px", borderTop: "1px solid rgba(255,255,255,0.05)", color: "#1E293B", fontSize: 12, fontFamily: "'Space Mono', monospace" }}>
        <span style={{ background: "linear-gradient(135deg, #818CF8, #34D399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
          Designed & built by Soni Kumari
        </span>
        <span style={{ color: "#1E293B" }}> · {new Date().getFullYear()}</span>
      </footer>
    </>
  );
}
