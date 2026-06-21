import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  HardHat,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Mountain,
  Phone,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  UsersRound,
  Warehouse,
  X,
  ChevronDown,
  ChevronUp,
  Briefcase,
  Target,
  Eye,
  BookOpen
} from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import "./styles.css";

// ---------------------------------------------------------
// CONSTANTS & DATA
// ---------------------------------------------------------

const palette = {
  primary: "#C07050",
  secondary: "#2A2522",
  background: "#F8F6F0"
};

const images = {
  hero: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=85",
  about: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=85",
  bidkin: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1800&q=85",
  industrial: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1300&q=85",
  commercial: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1300&q=85",
  infrastructure: "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=1300&q=85",
  ongoing: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1300&q=85",
  galleryOne: "https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&w=1200&q=85",
  galleryTwo: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85",
  galleryThree: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
  galleryFour: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
  testimonial: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=85"
};

const heroMetrics = [
  { value: 15, suffix: "+", label: "Years of Experience" },
  { value: 42, suffix: "+", label: "Projects Delivered" },
  { value: 180, suffix: "+", label: "Acres Developed" },
  { value: 300, suffix: "+", label: "Skilled Workforce" }
];

const credibility = [
  "Industrial Corridor Projects",
  "Government Works Ready",
  "Civil Engineering Teams",
  "Safety-Led Execution",
  "Turnkey Delivery Partners"
];

const services = [
  {
    icon: Building2,
    title: "Commercial Construction",
    text: "Premium commercial buildings, offices, retail infrastructure, and support facilities built with durable engineering."
  },
  {
    icon: Factory,
    title: "Industrial Infrastructure",
    text: "Industrial plots, internal roads, drainage, utilities, platforms, and development works for manufacturing zones."
  },
  {
    icon: Mountain,
    title: "Civil Engineering Works",
    text: "Earthwork, RCC, roadwork, stormwater, boundary works, foundations, and structural civil execution."
  },
  {
    icon: ClipboardCheck,
    title: "Turnkey Project Execution",
    text: "Single-window coordination from planning through site mobilization, execution, quality checks, and handover."
  },
  {
    icon: CalendarCheck,
    title: "Project Management",
    text: "Schedule-driven coordination, vendor supervision, reporting, resource planning, and site governance."
  },
  {
    icon: Layers3,
    title: "Infrastructure Development",
    text: "Integrated development for industrial parks, warehousing clusters, commercial campuses, and public infrastructure."
  }
];

const usps = [
  { icon: Trophy, title: "Proven Execution Capability" },
  { icon: Award, title: "Quality Construction Standards" },
  { icon: Timer, title: "On-Time Project Delivery" },
  { icon: UsersRound, title: "Skilled Workforce" },
  { icon: ShieldCheck, title: "Safety-First Approach" },
  { icon: Factory, title: "Industrial Infrastructure Expertise" }
];

// Richly detailed projects database
const projectsData = [
  {
    id: "proj-1",
    image: "/Assests/img1.jpeg",
    name: "Site Supervision & Planning",
    location: "Bidkin Industrial Area",
    status: "Completed",
    category: "Infrastructure",
    scope: "Led the site survey, earthwork planning, and grading coordination for a 50-acre industrial plot development, ensuring full alignment with municipal stormwater guidelines.",
    area: "50 Acres",
    duration: "6 Months",
    specs: {
      client: "AURIC Manufacturing Partner",
      foundation: "Heavy compaction earthworks",
      materials: "Graded gravel, structural fill",
      workforce: "45 engineers and operators"
    }
  },
  {
    id: "proj-2",
    image: "/Assests/img2.jpeg",
    name: "Commercial Campus Fit-Out",
    location: "Chhatrapati Sambhajinagar",
    status: "Completed",
    category: "Commercial",
    scope: "Delivered shell-and-core construction, RCC frames, and comprehensive MEP (Mechanical, Electrical, Plumbing) coordination for a multi-tenant commercial complex.",
    area: "85,000 sq ft",
    duration: "14 Months",
    specs: {
      client: "Rudra Logistics & Retail",
      foundation: "RCC Raft Foundation",
      materials: "Grade M30 concrete, High-strength Fe500 TMT steel",
      workforce: "120 workers daily"
    }
  },
  {
    id: "proj-3",
    image: "/Assests/img3.jpeg",
    name: "Internal Roads & Stormwater Works",
    location: "Paithan Industrial Corridor",
    status: "Completed",
    category: "Infrastructure",
    scope: "Design and construction of internal pavement systems, concrete kerbs, and integrated stormwater drainage networks to manage seasonal monsoon runoffs.",
    area: "4.5 km roadway",
    duration: "8 Months",
    specs: {
      client: "Maharashtra Industrial Development",
      foundation: "Granular Sub-Base (GSB) & Wet Mix Macadam (WMM)",
      materials: "Pre-cast concrete storm pipes, asphalt topping",
      workforce: "60 operators"
    }
  },
  {
    id: "proj-4",
    image: "/Assests/img4.jpeg",
    name: "Industrial Platform & Pad Development",
    location: "Bidkin Industrial Area",
    status: "Completed",
    category: "Industrial",
    scope: "Platform preparation, mechanical compaction, and load-bearing concrete pad foundations designed for heavy machinery installation in a manufacturing warehouse.",
    area: "120,000 sq ft",
    duration: "5 Months",
    specs: {
      client: "Indo-German Auto Component Co.",
      foundation: "Steel-reinforced thick concrete pads",
      materials: "Fiber-reinforced concrete, heavy-duty rebar",
      workforce: "35 operators"
    }
  },
  {
    id: "proj-5",
    image: "/Assests/img5.jpeg",
    name: "Drone Survey & Topography Mapping",
    location: "AURIC Smart City, Bidkin",
    status: "Completed",
    category: "Infrastructure",
    scope: "Deploying high-precision RTK drones to capture high-resolution orthomosaics and digital elevation models (DEM) for pre-construction planning and volumetric earthworks calculations.",
    area: "180 Acres",
    duration: "Ongoing Service",
    specs: {
      client: "Rama Internal Engineering Team",
      foundation: "N/A (Geospatial survey)",
      materials: "RTK Drones, LiDAR sensors, Pix4D mapping suites",
      workforce: "3 survey engineers"
    }
  },
  {
    id: "proj-6",
    image: "/Assests/img7.jpeg",
    name: "Structural RCC Warehouse Frame",
    location: "Bidkin Industrial Corridor",
    status: "Completed",
    category: "Industrial",
    scope: "Construction of pre-engineered building (PEB) concrete sub-structures, RCC columns, grade beams, and retaining walls for a logistics hub.",
    area: "140,000 sq ft",
    duration: "10 Months",
    specs: {
      client: "Global Logistics Alliance",
      foundation: "Isolated RCC footings & tie beams",
      materials: "M25 concrete, corrosion-resistant steel",
      workforce: "85 builders"
    }
  },
  {
    id: "proj-7",
    image: "/Assests/img8.jpeg",
    name: "Multi-Phase Site Execution Packages",
    location: "Paithan Region Hub",
    status: "Ongoing",
    category: "Ongoing Projects",
    scope: "Ongoing development of utility lines, water tanks, boundary retaining walls, and site preparation for an upcoming heavy engineering plant.",
    area: "65 Acres",
    duration: "18 Months (In Progress)",
    specs: {
      client: "National Heavy Engineering Corp.",
      foundation: "Deep pile foundation works",
      materials: "Self-compacting concrete, high-tensile steel",
      workforce: "150 workers on rotation"
    }
  },
  {
    id: "proj-8",
    image: "/Assests/imng6.jpeg",
    name: "Project Quality Assurance & Site Reporting",
    location: "All Sites Region",
    status: "Completed",
    category: "Infrastructure",
    scope: "Implementing strict quality checks, concrete compressive testing, soil compaction certifications, and daily photo-documentation schedules for zero-defect handover.",
    area: "Corporate Wide",
    duration: "Continuous",
    specs: {
      client: "Rama Quality Control Dept",
      foundation: "N/A (Audit framework)",
      materials: "NDT testing equipment, soil density gauges",
      workforce: "8 QA inspectors"
    }
  }
];

const process = [
  "Consultation",
  "Planning",
  "Engineering",
  "Construction",
  "Quality Inspection",
  "Project Handover"
];

const impact = [
  { value: 180, suffix: "+", label: "Acres Developed" },
  { value: 42, suffix: "+", label: "Projects Completed" },
  { value: 300, suffix: "+", label: "Workforce Strength" },
  { value: 96, suffix: "%", label: "Client Satisfaction" }
];

const industries = [
  { icon: Factory, title: "Manufacturing" },
  { icon: Warehouse, title: "Logistics" },
  { icon: Layers3, title: "Warehousing" },
  { icon: Building2, title: "Commercial" },
  { icon: BadgeCheck, title: "Government Infrastructure" },
  { icon: MapPin, title: "Industrial Parks" }
];

const testimonials = [
  {
    name: "Amit Deshmukh",
    company: "Industrial Development Partner",
    feedback: "Rama Groups brings disciplined site execution, transparent coordination, and a practical understanding of industrial development timelines."
  },
  {
    name: "Priya Kulkarni",
    company: "Commercial Project Consultant",
    feedback: "Their team balances quality control with pace. The project communication stayed clear from planning through handover."
  },
  {
    name: "Sameer Patil",
    company: "Manufacturing Infrastructure Client",
    feedback: "A reliable partner for civil works and infrastructure development in the Bidkin and Paithan industrial region."
  }
];

const gallery = [
  { image: images.galleryOne, label: "Drone Survey" },
  { image: images.galleryTwo, label: "Site Execution" },
  { image: images.galleryThree, label: "Engineering Works" },
  { image: images.galleryFour, label: "Construction Progress" },
  { image: images.industrial, label: "Industrial Development" },
  { image: images.infrastructure, label: "Infrastructure Works" },
  { image: "/Assests/img1.jpeg", label: "Site Planning" },
  { image: "/Assests/img2.jpeg", label: "Commercial Site" },
  { image: "/Assests/img3.jpeg", label: "Drainage works" },
  { image: "/Assests/img4.jpeg", label: "Compaction Pads" },
  { image: "/Assests/img5.jpeg", label: "Topography Shot" },
  { image: "/Assests/imng6.jpeg", label: "Quality Checks" }
];

const blogPosts = [
  {
    id: "blog-1",
    title: "The Rise of Bidkin AURIC: Maharashtra's Next Industrial Powerhouse",
    category: "Industrial Development",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=85",
    date: "June 15, 2026",
    readTime: "5 min read",
    author: "Sagar Chavan",
    summary: "An inside look at how the Delhi-Mumbai Industrial Corridor (DMIC) and AURIC Smart City in Bidkin are transforming regional logistics, warehousing, and manufacturing.",
    content: [
      "Bidkin AURIC (Aurangabad Industrial City) is rapidly emerging as a crown jewel in India's Delhi-Mumbai Industrial Corridor. Spanning thousands of acres of planned industrial and commercial zones, this smart industrial city represents a massive leap forward for Maharashtra’s manufacturing sector.",
      "A key factor behind AURIC’s appeal is its world-class, pre-planned infrastructure. Unlike traditional industrial zones that develop organically, AURIC features pre-laid underground utilities, specialized stormwater disposal box culverts, robust high-tension power channels, and dedicated internal transport corridors. For manufacturers setting up plants, this translates to minimal site preparation delays.",
      "Rama Groups has been at the forefront of this regional transformation. By delivering heavy-duty site grading, custom machinery pads, structural RCC warehouse frameworks, and durable Granular Sub-Base internal roads, our teams ensure that industrial plots are transitioned to operational status rapidly and safely.",
      "With prominent conglomerates setting up hubs in Bidkin, the region is poised to dominate logistics, electronics, and automotive component exports over the next decade. Choosing a civil partner with deep local familiarity and compliance engineering knowledge is essential for capitalizing on this smart city corridor."
    ]
  },
  {
    id: "blog-2",
    title: "Engineering Heavy RCC Foundations for High-Load Manufacturing Units",
    category: "Civil Engineering",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
    date: "June 08, 2026",
    readTime: "7 min read",
    author: "Engineering Division",
    summary: "Key structural considerations when designing and pouring reinforced concrete isolated footings, Raft slabs, and machinery beds for high-vibration equipment.",
    content: [
      "In industrial construction, the foundation is literally the bedrock of operational success. Unlike residential or light commercial buildings, manufacturing units host massive machinery, cranes, and assembly lines that exert extreme static and dynamic loads.",
      "Designing foundations for heavy machinery requires deep geotechnical soil analysis. In the Paithan and Bidkin regions, soil profiles often contain black cotton clay which expands and contracts heavily. This makes heavy compaction, granular sub-base reinforcement, and pile/isolated footing tie-beams essential to prevent structural settling.",
      "When pouring concrete, Rama Groups enforces strict compression tests (cube tests on Day 7 and 28) and maintains the highest RCC grading specifications (using Grade M30 self-compacting concrete and high-tensile Fe500 steel). Curing duration and moisture control are strictly audited to guarantee load thresholds.",
      "Furthermore, vibration-isolation pads must be integrated directly into the concrete base for press shops or milling units. Ensuring isolated RCC rafts are decoupled from the main warehouse walls protects the structural frame from fatigue, ensuring a lifecycle that spans decades."
    ]
  },
  {
    id: "blog-3",
    title: "Commercial Construction Trends: Designing for Sustainability & Adaptability",
    category: "Commercial Trends",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
    date: "May 29, 2026",
    readTime: "4 min read",
    author: "Sagar Chavan",
    summary: "How green building standards, flexible shell-and-core fit-outs, and energy-efficient MEP design are reshaping commercial plazas in Chhatrapati Sambhajinagar.",
    content: [
      "The commercial real estate landscape in Maharashtra is witnessing a major shift. Corporate clients and retail developers are no longer looking for simple bricks-and-mortar buildings; they demand sustainable, adaptable, and energy-efficient office complexes.",
      "Modern commercial buildings must be built with future expansions in mind. Shell-and-core construction packages are increasingly utilizing flexible internal partitions and centralized MEP (Mechanical, Electrical, Plumbing) shafts. This allows future tenants to fit out office grids without altering structural masonry or core slab columns.",
      "Sustainability is another key driver. Features like integrated rainwater harvesting recharge pits, solar platform foundations, and fly-ash hollow bricks are standard specifications for premium plazas. These features reduce operating carbon footprint and lowering thermal intake, cutting seasonal HVAC air-conditioning bills.",
      "At Rama Groups, we combine our financial modeling expertise (guided by Sagar Chavan, MBA Finance) with green building standards to deliver office structures that are both economically viable and environmentally responsible."
    ]
  },
  {
    id: "blog-4",
    title: "Pre-Construction Surveys: Why Drone Topography is a Civil Engineering Game Changer",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
    date: "May 22, 2026",
    readTime: "6 min read",
    author: "Survey Division",
    summary: "Traditional site leveling measurements are slow and error-prone. Learn how RTK drone LiDAR mapping reduces earthworks planning budgets by up to 20%.",
    content: [
      "Before any excavator makes a cut, a site’s topography must be mapped down to the millimeter. Historically, this meant manual ground survey teams taking days to record individual grid coordinate points. Today, RTK-equipped survey drones map 50-acre plots in under an hour.",
      "Drone surveys capture high-resolution orthomosaics and generate Digital Elevation Models (DEM). This geospatial data is fed directly into CAD software, allowing civil planners to calculate precise cut-and-fill soil volumes. For logistics park pads, this prevents costly errors and avoids hauling excess soil off-site.",
      "At Rama Groups, our survey division deploys RTK drones with LiDAR sensors to perform volumetric checks and monitor grading slopes. This technological investment helps clients save up to 20% on pre-construction grading budgets.",
      "By utilizing digital survey twins, developers can monitor daily construction progress, audit contractor earthworks reports, and ensure slope drainage perimeters match the blueprint guidelines precisely."
    ]
  }
];

// Helper to determine the active page from the path
const getActivePage = () => {
  const path = window.location.pathname.toLowerCase();
  if (path.includes("about.html")) return "about";
  if (path.includes("projects.html")) return "projects";
  if (path.includes("services.html")) return "services";
  if (path.includes("contact.html")) return "contact";
  if (path.includes("blog.html")) return "blog";
  return "home";
};

// ---------------------------------------------------------
// COMMON ANIMATED COMPONENTS
// ---------------------------------------------------------

function Counter({ value, suffix = "", duration = 1400 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      setCount(value);
      return;
    }

    let frame;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, isInView, reduceMotion, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function Reveal({ children, delay = 0, className = "" }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------
// PAGE COMPONENT: HOME
// ---------------------------------------------------------

function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  return (
    <>
      <section className="hero section-dark" id="hero">
        <motion.div
          className="hero-bg"
          aria-hidden="true"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={reduceMotion ? false : { scale: 1 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container hero-content">
          <Reveal>
            <p className="eyebrow">Bidkin | Paithan | Chhatrapati Sambhajinagar</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1>Building the Future of Industrial & Commercial Infrastructure</h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="hero-copy">
              Delivering high-quality infrastructure solutions across Bidkin, Paithan, and
              Chhatrapati Sambhajinagar with a commitment to quality, safety, and timely
              execution.
            </p>
          </Reveal>
          <Reveal delay={0.24} className="hero-actions">
            <a className="btn btn-primary" href="/projects.html">
              Explore Projects <ArrowRight size={18} />
            </a>
            <a className="btn btn-secondary" href="/contact.html">
              Request Consultation
            </a>
          </Reveal>

          <Reveal delay={0.34} className="hero-metrics">
            {heroMetrics.map((metric) => (
              <div className="metric" key={metric.label}>
                <strong>
                  <Counter value={metric.value} suffix={metric.suffix} />
                </strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="credibility" aria-label="Trust and credibility">
        <div className="container credibility-track">
          {credibility.map((item) => (
            <div className="credibility-item" key={item}>
              <CheckCircle2 size={18} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Promoter Section on Homepage */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container split" style={{ alignItems: "center" }}>
          <Reveal className="about-profile-image">
            <img
              src="/Assests/about (1).png"
              alt="Sagar Chavan - Managing Director"
              loading="lazy"
              style={{ width: "100%", height: "auto", display: "block", border: "1px solid var(--border)", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
            />
          </Reveal>
          <Reveal className="about-narrative">
            <p className="eyebrow dark">Promoter & Leadership</p>
            <h2 style={{ fontSize: "2.5rem", margin: "10px 0" }}>Sagar Chavan</h2>
            <p style={{ fontWeight: "800", color: "var(--primary)", fontSize: "1.1rem", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px" }}>
              Managing Director, Rama Groups
            </p>
            <p>
              Sagar Chavan serves as the Managing Director of Rama Groups, steering the company’s vision, project feasibility, and commercial operations. Under his leadership, Rama Groups has established itself as a premier civil contracting partner in Maharashtra's AURIC/Bidkin industrial corridors.
            </p>
            <p>
              Holding a post-graduate MBA degree in Finance from MIT College, Sagar merges financial modeling, budgeting accuracy, and administrative planning with on-site construction supervision. He directly directs volumetric earthworks estimations, concrete grading compliance, and turnkey coordination.
            </p>
            <p>
              Sagar focuses on building schedule-driven, safe, and transparent construction perimeters, delivering excellence for logistics parks, manufacturing hubs, and public infrastructure.
            </p>
            <div style={{ marginTop: "24px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <a className="btn btn-primary" href="/about.html">
                Learn More About Us <ArrowRight size={18} />
              </a>
              <a
                className="btn btn-secondary"
                href="https://www.instagram.com/sagar_chavan72/?hl=en"
                target="_blank"
                rel="noreferrer"
                style={{ color: "var(--secondary)", borderColor: "var(--border)", display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                Follow on Instagram
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section featured-project" id="bidkin">
        <div className="container">
          <Reveal className="section-heading">
            <p className="eyebrow dark">Flagship Project Focus</p>
            <h2>Transforming Industrial Growth in Bidkin</h2>
            <p>
              Rama Groups contributes to the industrial development ecosystem around Bidkin,
              helping create dependable foundations for manufacturing, logistics, warehousing,
              and commercial expansion in the DMIC/AURIC region.
            </p>
          </Reveal>

          <Reveal className="case-study">
            <div className="case-image">
              <img src={images.bidkin} alt="Industrial development corridor and infrastructure" loading="lazy" />
            </div>
            <div className="case-content">
              <span className="status-pill">Bidkin Industrial Ecosystem</span>
              <h3>Integrated Infrastructure Works for Growth-Ready Industrial Land</h3>
              <p>
                From grading and roadworks to civil structures and utilities, Rama Groups
                supports development teams with execution capability designed for high-value
                industrial and commercial environments.
              </p>
              <div className="achievement-grid">
                <div>
                  <strong>180+ Acres</strong>
                  <span>Development support</span>
                </div>
                <div>
                  <strong>6-Phase</strong>
                  <span>Execution planning</span>
                </div>
                <div>
                  <strong>Regional</strong>
                  <span>Industrial impact</span>
                </div>
                <div>
                  <strong>Quality-Led</strong>
                  <span>Site governance</span>
                </div>
              </div>
              <div style={{ marginTop: "24px" }}>
                <a className="text-link" href="/projects.html">
                  View Full Projects Portfolio <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-heading">
            <p className="eyebrow dark">Core Services</p>
            <h2>Infrastructure Capabilities for Growth</h2>
          </Reveal>
          <div className="card-grid">
            {services.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <Reveal className="service-card" delay={i * 0.04} key={svc.title}>
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.text}</p>
                </Reveal>
              );
            })}
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <a className="btn btn-primary" href="/services.html">
              Explore Our Full Capabilities
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-heading">
            <p className="eyebrow dark">Why Choose Rama Groups</p>
            <h2>Trusted by Teams That Need Dependable Project Execution</h2>
          </Reveal>
          <div className="usp-grid">
            {usps.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal className="usp-card" delay={index * 0.04} key={item.title}>
                  <Icon size={24} />
                  <h3>{item.title}</h3>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="process">
        <div className="container">
          <Reveal className="section-heading">
            <p className="eyebrow dark">Project Execution Process</p>
            <h2>A Structured Path from Consultation to Handover</h2>
          </Reveal>
          <div className="timeline">
            {process.map((step, index) => (
              <Reveal className="timeline-step" delay={index * 0.04} key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="impact section-dark" aria-label="Impact in numbers">
        <div className="container impact-grid">
          {impact.map((item) => (
            <Reveal className="impact-item" key={item.label}>
              <strong>
                <Counter value={item.value} suffix={item.suffix} />
              </strong>
              <span>{item.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-heading">
            <p className="eyebrow dark">Industries We Serve</p>
            <h2>Infrastructure Support for High-Growth Sectors</h2>
          </Reveal>
          <div className="industry-grid">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <Reveal className="industry-card" delay={index * 0.04} key={industry.title}>
                  <Icon size={24} />
                  <span>{industry.title}</span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="container split">
          <Reveal className="section-copy">
            <p className="eyebrow dark">Testimonials</p>
            <h2>Professional Feedback from Project Stakeholders</h2>
            <p>
              Commercial and industrial infrastructure clients need clarity, pace, quality, and
              accountability. Rama Groups is built around those expectations.
            </p>
          </Reveal>
          <Reveal className="testimonial-card">
            <img src={images.testimonial} alt="Project stakeholder portrait" loading="lazy" />
            <blockquote>“{testimonials[activeTestimonial].feedback}”</blockquote>
            <div>
              <strong>{testimonials[activeTestimonial].name}</strong>
              <span>{testimonials[activeTestimonial].company}</span>
            </div>
            <div className="testimonial-dots" aria-label="Testimonial selector">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  className={activeTestimonial === index ? "active" : ""}
                  aria-label={`Show testimonial ${index + 1}`}
                  onClick={() => setActiveTestimonial(index)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <Reveal className="section-heading">
            <p className="eyebrow dark">Project Gallery</p>
            <h2>Drone Shots, Construction Progress, and Site Execution</h2>
          </Reveal>
          <div className="masonry-gallery">
            {gallery.slice(0, 6).map((item, index) => (
              <Reveal className="gallery-item" delay={index * 0.04} key={item.label}>
                <img src={item.image} alt={item.label} loading="lazy" />
                <span>{item.label}</span>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <a className="btn btn-secondary" href="/projects.html" style={{ color: "var(--secondary)", borderColor: "var(--border)" }}>
              View All Photos & Detail Specifications
            </a>
          </div>
        </div>
      </section>

      {/* Latest Blog & Insights Section */}
      <section className="section section-muted" id="home-blog">
        <div className="container">
          <Reveal className="section-heading">
            <p className="eyebrow dark">Latest Insights</p>
            <h2>News & Construction Blog</h2>
            <p>
              Stay updated with industry trends, expert civil engineering methodologies, and developmental milestones in Bidkin and the AURIC smart city.
            </p>
          </Reveal>

          <div className="card-grid" style={{ gap: "30px", marginTop: "40px" }}>
            {blogPosts.slice(0, 3).map((post, idx) => (
              <Reveal key={post.id} className="blog-card" delay={idx * 0.05}>
                <div className="blog-card-img-wrapper">
                  <img src={post.image} alt={post.title} className="blog-card-img" loading="lazy" />
                </div>
                <div className="blog-card-content">
                  <div className="blog-card-meta">
                    <span className="blog-category-badge">{post.category}</span>
                    <span className="blog-read-time">{post.readTime}</span>
                  </div>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-summary">{post.summary}</p>
                  <div className="blog-card-footer">
                    <span className="blog-author">By {post.author}</span>
                    <a href={`/blog.html?id=${post.id}`} className="blog-read-link">
                      Read Article <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <a className="btn btn-primary" href="/blog.html">
              View All Blog Articles
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

// ---------------------------------------------------------
// PAGE COMPONENT: ABOUT
// ---------------------------------------------------------

function AboutPage() {
  const reduceMotion = useReducedMotion();
  const milestones = [
    { year: "2011", title: "Incorporation & Foundations", desc: "Incorporated with a core focus on civil contracting and basic excavation works around Chhatrapati Sambhajinagar." },
    { year: "2015", title: "First Industrial Expansion", desc: "Secured structural foundation packages for multinational warehousing hubs, developing over 40 acres in the corridor." },
    { year: "2019", title: "AURIC / DMIC Corridor Entry", desc: "Mobilized teams in the high-tech Bidkin Industrial Area, establishing a permanent regional base and dedicated surveyors." },
    { year: "2023", title: "Turnkey Platform Leadership", desc: "Reaped client trust for comprehensive platform grading, mechanical compaction, and internal road networks in logistics zones." },
    { year: "2026", title: "Multi-Discipline Engineering Partner", desc: "Now operating with over 300 skilled workers, serving government ready infrastructure schemes and commercial projects." }
  ];

  const coreValues = [
    { icon: ShieldCheck, title: "Safety-First Culture", desc: "Continuous on-site training, safety gear compliance, and strict site fencing to ensure zero accidents." },
    { icon: Trophy, title: "Precision Quality", desc: "Adherence to highest RCC specifications, soil density checks, and standard materials testing." },
    { icon: Timer, title: "Time Commitment", desc: "Milestone-driven project trackers ensuring execution is completed as per commercial agreements." },
    { icon: UsersRound, title: "Ethical Operations", desc: "Fair wages, clear communication, and trusted relationships with subcontractors and clients." }
  ]; return (
    <div className="subpage-wrapper">
      <section className="subpage-header section-dark">
        <motion.div
          className="subpage-header-bg"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1800&q=85)" }}
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={reduceMotion ? false : { scale: 1 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
        />
        <div className="subpage-header-overlay" />
        <div className="container subpage-header-content">
          <Reveal>
            <p className="eyebrow">Who We Are</p>
            <h1>About Rama Groups</h1>
            <p className="subpage-lead">
              A trusted infrastructure and construction partner delivering high-value industrial,
              commercial, and civil engineering works across Maharashtra.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Profile Section 1: Sagar Chavan (MD) */}
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal className="about-profile-image">
            <img
              src="/Assests/about (1).png"
              alt="Sagar Chavan - Managing Director"
              loading="lazy"
              style={{ width: "100%", height: "auto", display: "block", border: "1px solid var(--border)", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
            />
          </Reveal>
          <Reveal className="about-narrative">
            <p className="eyebrow dark">Managing Director</p>
            <h2 style={{ fontSize: "2.5rem", margin: "10px 0" }}>Sagar Chavan</h2>
            <p style={{ fontWeight: "800", color: "var(--primary)", fontSize: "1.1rem", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px" }}>
              Managing Director, Rama Groups
            </p>
            <p>
              Sagar Chavan is the Managing Director and primary promoter guiding the growth of Rama Groups. He holds a post-graduate MBA degree in Finance from the prestigious MIT College, bringing a unique blend of financial strategy, administrative rigor, and modern planning to the construction sector.
            </p>
            <p>
              His background in financial management enables Rama Groups to structure large-scale industrial packages, calculate volumetric earthworks estimations, coordinate machinery procurement, and execute complex budget controls with zero compromise on quality. Sagar directly oversees project coordination from early site surveys to final handover dossiers.
            </p>
            <p>
              Under his direction, the company has scaled its capabilities to deliver heavy compaction pads, reinforced concrete structural foundations, and comprehensive storm utilities. He is dedicated to building long-term relationships with multinational manufacturers, logistics partners, and regional planners.
            </p>
            <p>
              Sagar’s commitment to safety standards, zero-accident logs, and transparent project communications ensures that every site is ready for commercial operations as per scheduled development goals.
            </p>
            <div style={{ marginTop: "24px" }}>
              <a
                className="btn btn-primary"
                href="https://www.instagram.com/sagar_chavan72/?hl=en"
                target="_blank"
                rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "46px" }}
              >
                Connect on Instagram
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Profile Section 2: Shri Krishna Chavan (BJP Leader) */}
      <section className="section" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal className="about-narrative">
            <p className="eyebrow dark">Patron & Legacy</p>
            <h2 style={{ fontSize: "2.5rem", margin: "10px 0" }}>Shri Krishna Chavan</h2>
            <p style={{ fontWeight: "800", color: "var(--primary)", fontSize: "1.1rem", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px" }}>
              Shiv Sena Leader & Regional Architect
            </p>
            <p>
              Guiding the foundational values and regional alignment of Rama Groups is Sagar’s father, Shri Krishna Chavan. A highly respected and prominent political leader representing the Shiv Sena party, Shri Krishna Chavan is a dominant force in the public infrastructure and socio-economic planning of the Bidkin and Paithan regions.
            </p>
            <p>
              His leadership has shaped the development of the AURIC Smart City corridor, championing regional road networks, municipal drainage connectivity, and industrial zone layouts that benefit the local populace. His political presence and dedication dominate the regional development landscape of Bidkin, ensuring growth is paired with public utility.
            </p>
            <p>
              Shri Krishna Chavan's mentorship infuses Rama Groups with an unyielding commitment to community safety, local employment generation, and strict environmental compliance.
            </p>
            <p>
              His legacy guides the company to deliver infrastructure projects that do not merely meet client specifications, but actively serve as structural pillars for Maharashtra's high-tech industrial future.
            </p>
          </Reveal>
          <Reveal className="about-profile-image">
            <img
              src="/Assests/about (2).png"
              alt="Sagar Chavan with his father, Shri Krishna Chavan"
              loading="lazy"
              style={{ width: "100%", height: "auto", display: "block", border: "1px solid var(--border)", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}
            />
          </Reveal>
        </div>
      </section>

      {/* Section 3: History */}
      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-heading" style={{ textAlign: "center", marginInline: "auto" }}>
            <p className="eyebrow dark">History</p>
            <h2>Milestones of Our Journey</h2>
          </Reveal>
          <div className="milestones-timeline" style={{ display: "flex", flexDirection: "column", gap: "30px", marginTop: "40px" }}>
            {milestones.map((m, idx) => (
              <Reveal key={m.year} className="milestone-card" delay={idx * 0.05} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "24px", alignItems: "start", borderBottom: "1px solid var(--border)", paddingBottom: "24px" }}>
                <div style={{ background: "var(--secondary)", color: "#fff", padding: "8px 16px", fontWeight: "900", textAlign: "center", fontSize: "1.2rem", letterSpacing: "1px" }}>
                  {m.year}
                </div>
                <div>
                  <h3 style={{ margin: "0 0 8px 0", fontSize: "1.25rem" }}>{m.title}</h3>
                  <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.6 }}>{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Core Values */}
      <section className="section">
        <div className="container">
          <Reveal className="section-heading">
            <p className="eyebrow dark">Core Values</p>
            <h2>The Principles Behind Every Shovel & Frame</h2>
          </Reveal>
          <div className="card-grid">
            {coreValues.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal className="service-card" delay={i * 0.04} key={v.title}>
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

// ---------------------------------------------------------
// PAGE COMPONENT: PROJECTS
// ---------------------------------------------------------

function ProjectsPage() {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ["All", "Industrial", "Commercial", "Infrastructure", "Ongoing Projects", "Gallery"];

  const filteredProjects = useMemo(() => {
    if (filter === "All") {
      // Exclude generic gallery categories from standard project lists unless clicked
      return projectsData.filter(p => p.category !== "Gallery");
    }
    if (filter === "Gallery") {
      return projectsData;
    }
    return projectsData.filter(p => p.category === filter);
  }, [filter]);

  return (
    <div className="subpage-wrapper">
      <section className="subpage-header section-dark">
        <motion.div
          className="subpage-header-bg"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=85)" }}
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={reduceMotion ? false : { scale: 1 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
        />
        <div className="subpage-header-overlay" />
        <div className="container subpage-header-content">
          <Reveal>
            <p className="eyebrow">Portfolio</p>
            <h1>Our Projects</h1>
            <p className="subpage-lead">
              A comprehensive showcase of civil achievements, site preparation works, and commercial construction.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Portfolio metrics */}
          <div className="about-stats-mini" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px", marginBottom: "48px" }}>
            <div style={{ borderLeft: "4px solid var(--primary)", paddingLeft: "16px" }}>
              <strong style={{ fontSize: "2rem", display: "block", color: "var(--secondary)" }}>42+</strong>
              <span style={{ fontSize: "0.9rem", color: "var(--muted)" }}>Projects Handled</span>
            </div>
            <div style={{ borderLeft: "4px solid var(--primary)", paddingLeft: "16px" }}>
              <strong style={{ fontSize: "2rem", display: "block", color: "var(--secondary)" }}>180+</strong>
              <span style={{ fontSize: "0.9rem", color: "var(--muted)" }}>Acres Developed</span>
            </div>
            <div style={{ borderLeft: "4px solid var(--primary)", paddingLeft: "16px" }}>
              <strong style={{ fontSize: "2rem", display: "block", color: "var(--secondary)" }}>100%</strong>
              <span style={{ fontSize: "0.9rem", color: "var(--muted)" }}>On-Time Schedule Ratio</span>
            </div>
            <div style={{ borderLeft: "4px solid var(--primary)", paddingLeft: "16px" }}>
              <strong style={{ fontSize: "2rem", display: "block", color: "var(--secondary)" }}>Zero</strong>
              <span style={{ fontSize: "0.9rem", color: "var(--muted)" }}>Reported Site Incidents</span>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="filter-bar" style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "40px", borderBottom: "1px solid var(--border)", paddingBottom: "16px" }}>
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${filter === cat ? "active" : ""}`}
                onClick={() => setFilter(cat)}
                style={{
                  padding: "10px 20px",
                  border: "1px solid var(--border)",
                  background: filter === cat ? "var(--secondary)" : "#fff",
                  color: filter === cat ? "#fff" : "var(--secondary)",
                  fontWeight: "800",
                  cursor: "pointer",
                  transition: "all 180ms ease"
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <div className="project-grid">
            {filteredProjects.map((p, idx) => (
              <Reveal key={p.id} className="project-card" delay={idx * 0.04} style={{ border: "1px solid var(--border)", cursor: "pointer" }}>
                <img src={p.image} alt={p.name} loading="lazy" style={{ width: "100%", height: "280px", objectFit: "cover" }} />
                <div className="project-overlay" style={{ background: "linear-gradient(0deg, rgba(23,20,18,0.92) 0%, rgba(23,20,18,0.3) 70%, rgba(23,20,18,0) 100%)" }}>
                  <span>{p.category} • {p.location}</span>
                  <h3 style={{ fontSize: "1.25rem", margin: "6px 0" }}>{p.name}</h3>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(p);
                    }}
                    style={{ background: "var(--primary)", border: "0", color: "#fff", padding: "6px 12px", fontSize: "0.85rem", fontWeight: "900", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "4px" }}
                  >
                    View Details <ArrowRight size={14} />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)} style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(23,20,18,0.85)", display: "grid", placeItems: "center", padding: "20px", backdropFilter: "blur(4px)" }}>
          <motion.div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            style={{ background: "#fff", maxWidth: "800px", width: "100%", maxHeight: "90vh", overflowY: "auto", border: "1px solid var(--border)", position: "relative" }}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              style={{ position: "absolute", right: "16px", top: "16px", background: "var(--secondary)", color: "#fff", border: "0", width: "40px", height: "40px", display: "grid", placeItems: "center", cursor: "pointer", zIndex: 10 }}
            >
              <X size={20} />
            </button>
            <img src={selectedProject.image} alt={selectedProject.name} style={{ width: "100%", height: "350px", objectFit: "cover" }} />
            <div style={{ padding: "32px" }}>
              <span style={{ color: "var(--primary)", fontWeight: "900", textTransform: "uppercase", fontSize: "0.8rem", letterSpacing: "1px" }}>
                {selectedProject.category} • {selectedProject.location}
              </span>
              <h2 style={{ fontSize: "2rem", margin: "8px 0 16px 0", color: "var(--secondary)" }}>{selectedProject.name}</h2>

              <h3 style={{ fontSize: "1.1rem", borderBottom: "2px solid var(--border)", paddingBottom: "8px", color: "var(--secondary)" }}>Project Scope</h3>
              <p style={{ color: "var(--muted)", lineHeight: 1.7, marginBottom: "24px" }}>
                {selectedProject.scope || "Comprehensive engineering execution including site mobilization, logistics planning, safety audits, and timely handover."}
              </p>

              <h3 style={{ fontSize: "1.1rem", borderBottom: "2px solid var(--border)", paddingBottom: "8px", color: "var(--secondary)", marginBottom: "12px" }}>Technical Specifications</h3>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem", marginBottom: "30px" }}>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "10px 0", fontWeight: "800", color: "var(--secondary)", width: "35%" }}>Client / Partner</td>
                    <td style={{ padding: "10px 0", color: "var(--muted)" }}>{selectedProject.specs?.client || "Industrial Enterprise"}</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "10px 0", fontWeight: "800", color: "var(--secondary)" }}>Scope Area</td>
                    <td style={{ padding: "10px 0", color: "var(--muted)" }}>{selectedProject.area || "N/A"}</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "10px 0", fontWeight: "800", color: "var(--secondary)" }}>Duration</td>
                    <td style={{ padding: "10px 0", color: "var(--muted)" }}>{selectedProject.duration || "N/A"}</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "10px 0", fontWeight: "800", color: "var(--secondary)" }}>Foundation / Site Prep</td>
                    <td style={{ padding: "10px 0", color: "var(--muted)" }}>{selectedProject.specs?.foundation || "RCC Foundations"}</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "10px 0", fontWeight: "800", color: "var(--secondary)" }}>Primary Materials</td>
                    <td style={{ padding: "10px 0", color: "var(--muted)" }}>{selectedProject.specs?.materials || "Concrete, TMT Steel"}</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "10px 0", fontWeight: "800", color: "var(--secondary)" }}>Workforce Allocated</td>
                    <td style={{ padding: "10px 0", color: "var(--muted)" }}>{selectedProject.specs?.workforce || "N/A"}</td>
                  </tr>
                </tbody>
              </table>

              <div style={{ display: "flex", gap: "12px" }}>
                <a className="btn btn-primary" href="/contact.html" style={{ minHeight: "46px" }}>
                  Inquire About Similar Works
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedProject(null)}
                  style={{ minHeight: "46px", color: "var(--secondary)", borderColor: "var(--border)" }}
                >
                  Close Window
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------
// PAGE COMPONENT: SERVICES
// ---------------------------------------------------------

function ServicesPage() {
  const reduceMotion = useReducedMotion();
  const serviceDetails = [
    {
      icon: Factory,
      title: "Industrial Infrastructure",
      desc: "Comprehensive civil preparation and utility engineering to transform raw land into growth-ready manufacturing blocks.",
      bullets: [
        "Site clearing, earthworks, and custom grading plans",
        "Load-bearing mechanical compaction and sub-grade testing",
        "Internal road layouts (WMM & asphalt finishing)",
        "Stormwater drainage systems, box culverts, and collection tanks",
        "Dedicated utility corridor lines (power, water, data routing)"
      ],
      img: images.industrial
    },
    {
      icon: Building2,
      title: "Commercial Construction",
      desc: "Delivering architectural structural systems, Raft RCC elements, and MEP integration for premium offices and commercial hubs.",
      bullets: [
        "Shell and core structural RCC frames (multistory projects)",
        "Structural slab casting and concrete grading audits",
        "MEP (Mechanical, Electrical, Plumbing) shaft clearances",
        "Interior layouts, masonry walls, and quality plastering finishes",
        "Fencing, parking infrastructure, and exterior landscape pavements"
      ],
      img: images.commercial
    },
    {
      icon: Mountain,
      title: "Civil & Structural Works",
      desc: "Professional heavy-duty concrete solutions engineered to withstand mechanical loads and structural stresses.",
      bullets: [
        "RCC isolated footings, Raft slabs, and tie-beam systems",
        "Retaining walls, boundary perimeters, and site guard perimeters",
        "Machinery mounting beds with vibration-isolation materials",
        "Compacted gravel sub-bases and flooring slabs",
        "Statutory engineering calculations and site certificates"
      ],
      img: images.infrastructure
    },
    {
      icon: ClipboardCheck,
      title: "Turnkey Project Execution",
      desc: "Single-window responsibility from mapping, machinery mobilization, materials supply, and day-to-day site execution.",
      bullets: [
        "Detailed site survey and engineering drawings review",
        "Fast-track mobilization (within 10-14 days)",
        "Integrated vendor oversight and material supply chains",
        "Dedicated on-site project coordinators and safety marshals",
        "Pre-commissioning quality testing and final dossier handovers"
      ],
      img: images.ongoing
    }
  ];

  return (
    <div className="subpage-wrapper">
      <section className="subpage-header section-dark">
        <motion.div
          className="subpage-header-bg"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=1800&q=85)" }}
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={reduceMotion ? false : { scale: 1 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
        />
        <div className="subpage-header-overlay" />
        <div className="container subpage-header-content">
          <Reveal>
            <p className="eyebrow">Capabilities</p>
            <h1>Our Services</h1>
            <p className="subpage-lead">
              From heavy machinery foundation pads to complete commercial shell structures, we deliver robust engineering solutions.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: "flex", flexDirection: "column", gap: "80px" }}>
          {serviceDetails.map((svc, idx) => {
            const Icon = svc.icon;
            const isEven = idx % 2 === 0;
            return (
              <Reveal key={svc.title} className="service-details-panel" style={{ display: "grid", gridTemplateColumns: isEven ? "1.1fr 0.9fr" : "0.9fr 1.1fr", gap: "48px", alignItems: "center" }}>
                <div style={{ order: isEven ? 1 : 2 }}>
                  <div style={{ display: "inline-flex", background: "var(--primary)", color: "#fff", padding: "12px", marginBottom: "20px" }}>
                    <Icon size={28} />
                  </div>
                  <h2 style={{ fontSize: "2rem", margin: "0 0 16px 0", color: "var(--secondary)" }}>{svc.title}</h2>
                  <p style={{ color: "var(--muted)", lineHeight: 1.7, fontSize: "1.05rem", marginBottom: "24px" }}>
                    {svc.desc}
                  </p>
                  <ul style={{ paddingLeft: "20px", color: "var(--secondary)", display: "grid", gap: "12px", margin: 0 }}>
                    {svc.bullets.map(b => (
                      <li key={b} style={{ lineHeight: 1.6, fontWeight: "700" }}>
                        <span style={{ color: "var(--primary)", marginRight: "8px", fontWeight: "900" }}>✓</span> {b}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ order: isEven ? 2 : 1, position: "relative", height: "400px", overflow: "hidden", border: "1px solid var(--border)" }}>
                  <img src={svc.img} alt={svc.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <Reveal className="section-heading" style={{ textAlign: "center", marginInline: "auto" }}>
            <p className="eyebrow dark">Engineering Quality Standards</p>
            <h2>How We Maintain Execution Excellence</h2>
          </Reveal>
          <div className="card-grid" style={{ marginTop: "40px" }}>
            <Reveal className="service-card" style={{ background: "#fff" }}>
              <div className="icon-box" style={{ background: "var(--secondary)" }}>
                <ShieldCheck size={24} />
              </div>
              <h3>ISO Safety Compliance</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                Every site layout has marked safety perimeters, emergency gates, fire extinguishers, and mandatory helmet/boot guidelines. Regular audits ensure 0-incident logs.
              </p>
            </Reveal>

            <Reveal className="service-card" style={{ background: "#fff" }}>
              <div className="icon-box" style={{ background: "var(--secondary)" }}>
                <CheckCircle2 size={24} />
              </div>
              <h3>Rigorous Material Testing</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                Compaction tests (Proctor soil tests), concrete cube compression testing on day 7 & 28, and steel certificates validation are executed for every foundation structural load.
              </p>
            </Reveal>

            <Reveal className="service-card" style={{ background: "#fff" }}>
              <div className="icon-box" style={{ background: "var(--secondary)" }}>
                <Timer size={24} />
              </div>
              <h3>Daily Schedule Tracking</h3>
              <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
                Using modern construction Gantt charts, our supervisors trace material arrivals, curing durations, structural completions, and share weekly logs with clients.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="careers">
        <div className="container careers-inner">
          <Reveal>
            <p className="eyebrow">Start Planning</p>
            <h2>Ready to Consult with Our Site Engineers?</h2>
          </Reveal>
          <a className="btn btn-primary" href="/contact.html">
            Schedule Technical Meeting <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}

// ---------------------------------------------------------
// PAGE COMPONENT: CONTACT
// ---------------------------------------------------------

function FAQAccordionItem({ question, answer, isOpen, toggleOpen }) {
  return (
    <div style={{ borderBottom: "1px solid var(--border)", padding: "16px 0" }}>
      <button
        type="button"
        onClick={toggleOpen}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "none",
          border: "none",
          textAlign: "left",
          fontSize: "1.1rem",
          fontWeight: "800",
          color: "var(--secondary)",
          cursor: "pointer",
          padding: 0
        }}
      >
        <span>{question}</span>
        {isOpen ? <ChevronUp size={20} style={{ color: "var(--primary)" }} /> : <ChevronDown size={20} style={{ color: "var(--primary)" }} />}
      </button>
      <div style={{
        maxHeight: isOpen ? "300px" : "0",
        overflow: "hidden",
        transition: "max-height 250ms ease-out",
        marginTop: isOpen ? "12px" : "0"
      }}>
        <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.6, fontSize: "0.95rem" }}>{answer}</p>
      </div>
    </div>
  );
}

function ContactPage() {
  const reduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Industrial Infrastructure",
    location: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [openFAQIndex, setOpenFAQIndex] = useState(null);

  const faqs = [
    {
      q: "What geographic regions do you serve?",
      a: "We primarily execute projects in Bidkin, Paithan, Chhatrapati Sambhajinagar (Aurangabad), and the wider DMIC/AURIC industrial growth corridor in Maharashtra."
    },
    {
      q: "What is your typical mobilization lead time?",
      a: "For standard civil works, we can mobilize our on-site team, earthwork machinery, and supervisors within 10 to 14 days following contract signature and technical approval."
    },
    {
      q: "Do you handle statutory and municipal clearances?",
      a: "Yes. As part of our turnkey execution service, we coordinate with regional municipal authorities to verify clearances, drainage approvals, and environmental site guidelines."
    },
    {
      q: "Can we request a detailed topographic and drone survey?",
      a: "Absolutely. We offer drone topography mapping and soil testing as standalone pre-construction packages. Get in touch to schedule a site survey."
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/[^0-9]/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }

    if (!formData.location.trim()) newErrors.location = "Project Location is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    setErrors({});

    // EmailJS configurations (Provided by the user)
    const serviceId = "service_f6h4ykd"; // User EmailJS Service ID
    const templateId = "template_38mq2gd"; // User EmailJS Template ID
    const publicKey = "kiVrghsSLvaOm-S0V"; // User EmailJS Public Key

    // Send payload using EmailJS REST API
    fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          from_name: formData.name,
          reply_to: formData.email,
          from_phone: formData.phone,
          project_type: formData.projectType,
          location: formData.location,
          message: formData.message,
          to_email: "ramagroup.org.in@gmail.com"
        }
      })
    })
      .then((response) => {
        setSubmitting(false);
        if (response.ok) {
          setSuccess(true);
          setFormData({
            name: "",
            email: "",
            phone: "",
            projectType: "Industrial Infrastructure",
            location: "",
            message: ""
          });
        } else {
          response.text().then((text) => {
            setErrors({ submit: `EmailJS Error: ${text || "Please verify Service ID, Template ID, and Public Key."}` });
          });
        }
      })
      .catch(() => {
        setSubmitting(false);
        setErrors({ submit: "A network error occurred. Please check your connection and try again." });
      });
  };

  return (
    <div className="subpage-wrapper">
      <section className="subpage-header section-dark">
        <motion.div
          className="subpage-header-bg"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85)" }}
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={reduceMotion ? false : { scale: 1 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
        />
        <div className="subpage-header-overlay" />
        <div className="container subpage-header-content">
          <Reveal>
            <p className="eyebrow">Get In Touch</p>
            <h1>Contact Us</h1>
            <p className="subpage-lead">
              Connect with our corporate office or schedule an on-site consultation with our engineering supervisors.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <h2>Start a Project With Rama Groups</h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.7, marginBottom: "28px" }}>
              Whether you need to grade a 20-acre industrial plot, construct a structural RCC commercial complex, or request a topographical drone survey, our team has the expertise and equipment to deliver.
            </p>

            <address style={{ fontStyle: "normal", display: "grid", gap: "16px", marginBottom: "32px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "start" }}>
                <MapPin size={22} style={{ color: "var(--primary)", flexShrink: 0 }} />
                <div>
                  <strong style={{ display: "block", color: "var(--secondary)" }}>Corporate Office</strong>
                  <span style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: 1.5 }}>
                    Plot 12, Industrial Sector 3,<br />
                    Bidkin AURIC City, Paithan Road,<br />
                    Chhatrapati Sambhajinagar, Maharashtra - 431105
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px", alignItems: "start" }}>
                <Phone size={20} style={{ color: "var(--primary)", flexShrink: 0 }} />
                <div>
                  <strong style={{ display: "block", color: "var(--secondary)" }}>Direct Contacts</strong>
                  <span style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
                    Tel: <a href="tel:+918888552147" style={{ fontWeight: "700" }}>+91 88885 52147</a></span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px", alignItems: "start" }}>
                <Mail size={20} style={{ color: "var(--primary)", flexShrink: 0 }} />
                <div>
                  <strong style={{ display: "block", color: "var(--secondary)" }}>Email Communications</strong>
                  <span style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
                    Inquiries: <a href="mailto:ramagroup.org.in@gmail.com" style={{ fontWeight: "700", color: "var(--primary)" }}>ramagroup.org.in@gmail.com</a><br />
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px", alignItems: "start" }}>
                <CalendarCheck size={20} style={{ color: "var(--primary)", flexShrink: 0 }} />
                <div>
                  <strong style={{ display: "block", color: "var(--secondary)" }}>Operating Hours</strong>
                  <span style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
                    Monday – Saturday: 09:00 AM – 06:00 PM IST<br />
                    Sunday: Closed (Site emergency teams active)
                  </span>
                </div>
              </div>
            </address>

            <h3 style={{ fontSize: "1.3rem", color: "var(--secondary)", borderBottom: "2px solid var(--border)", paddingBottom: "10px", marginBottom: "16px" }}>Frequently Asked Questions</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {faqs.map((faq, idx) => (
                <FAQAccordionItem
                  key={faq.q}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openFAQIndex === idx}
                  toggleOpen={() => setOpenFAQIndex(openFAQIndex === idx ? null : idx)}
                />
              ))}
            </div>
          </Reveal>

          <Reveal className="contact-form-panel">
            {success ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ width: "64px", height: "64px", background: "rgba(192,112,80,0.1)", borderRadius: "50%", display: "grid", placeItems: "center", marginInline: "auto", marginBottom: "20px" }}>
                  <CheckCircle2 size={36} style={{ color: "var(--primary)" }} />
                </div>
                <h3 style={{ fontSize: "1.5rem", marginBottom: "10px", color: "var(--secondary)" }}>Inquiry Sent Successfully!</h3>
                <p style={{ color: "var(--muted)", lineHeight: 1.6, marginBottom: "24px", fontSize: "0.95rem" }}>
                  Thank you for contacting Rama Groups. Our structural engineering team will review your specifications and get in touch with you within 24 business hours.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setSuccess(false)}
                  style={{ minHeight: "46px" }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ fontSize: "1.4rem", color: "var(--secondary)", marginBottom: "24px" }}>Schedule a Consultation</h3>
                <form className="contact-form" onSubmit={handleFormSubmit}>
                  <label>
                    Full Name *
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Rajesh Patil"
                      style={{ borderColor: errors.name ? "red" : "var(--border)" }}
                    />
                    {errors.name && <span style={{ color: "red", fontSize: "0.8rem", fontWeight: "700" }}>{errors.name}</span>}
                  </label>

                  <label>
                    Email Address *
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. name@company.com"
                      style={{ borderColor: errors.email ? "red" : "var(--border)" }}
                    />
                    {errors.email && <span style={{ color: "red", fontSize: "0.8rem", fontWeight: "700" }}>{errors.email}</span>}
                  </label>

                  <label>
                    Phone Number *
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 9876543210"
                      style={{ borderColor: errors.phone ? "red" : "var(--border)" }}
                    />
                    {errors.phone && <span style={{ color: "red", fontSize: "0.8rem", fontWeight: "700" }}>{errors.phone}</span>}
                  </label>

                  <label>
                    Project Type *
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                    >
                      <option>Industrial Infrastructure</option>
                      <option>Commercial Construction</option>
                      <option>Civil Engineering Works</option>
                      <option>Turnkey Project Execution</option>
                      <option>Topographic Survey & Drone Mapping</option>
                    </select>
                  </label>

                  <label style={{ gridColumn: "1 / -1" }}>
                    Project Location / Site Address *
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="e.g. Bidkin AURIC Sector 2"
                      style={{ borderColor: errors.location ? "red" : "var(--border)" }}
                    />
                    {errors.location && <span style={{ color: "red", fontSize: "0.8rem", fontWeight: "700" }}>{errors.location}</span>}
                  </label>

                  <label style={{ gridColumn: "1 / -1" }}>
                    Project Details & Technical Specifications
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      placeholder="Describe site dimensions, heavy RCC requirements, soil compaction history, scheduling milestones, etc."
                    />
                  </label>

                  {errors.submit && (
                    <div style={{ color: "red", gridColumn: "1 / -1", fontWeight: "800", fontSize: "0.9rem", padding: "12px", background: "rgba(255, 0, 0, 0.05)", border: "1px solid red", marginBlock: "10px" }}>
                      {errors.submit}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submitting}
                    style={{ gridColumn: "1 / -1", minHeight: "52px" }}
                  >
                    {submitting ? "Processing Inquiry..." : "Submit Technical Request"}
                  </button>
                </form>
              </>
            )}
          </Reveal>
        </div>
      </section>

      {/* Map Section */}
      <section style={{ borderTop: "1px solid var(--border)" }}>
        <div style={{ width: "100%", height: "450px" }}>
          <iframe
            title="Google Map showing Bidkin AURIC City region Maharashtra"
            src="https://www.google.com/maps?q=Bidkin%2C%20Paithan%2C%20Chhatrapati%20Sambhajinagar%2C%20Maharashtra&output=embed"
            loading="lazy"
            style={{ width: "100%", height: "100%", border: "0", display: "block" }}
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}

// ---------------------------------------------------------
// PAGE COMPONENT: BLOG
// ---------------------------------------------------------

function BlogPage() {
  const reduceMotion = useReducedMotion();
  const [selectedPost, setSelectedPost] = useState(null);

  // Auto-open blog post if id query param exists
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const blogId = params.get("id");
    if (blogId) {
      const matched = blogPosts.find((p) => p.id === blogId);
      if (matched) {
        setSelectedPost(matched);
      }
    }
  }, []);

  // Clear query parameter on close
  const handleCloseModal = () => {
    setSelectedPost(null);
    // Clear URL query parameters
    const url = new URL(window.location);
    url.search = "";
    window.history.pushState({}, "", url);
  };

  return (
    <div className="subpage-wrapper">
      <section className="subpage-header section-dark">
        <motion.div
          className="subpage-header-bg"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&w=1800&q=85)" }}
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={reduceMotion ? false : { scale: 1 }}
          transition={{ duration: 2.4, ease: "easeOut" }}
        />
        <div className="subpage-header-overlay" />
        <div className="container subpage-header-content">
          <Reveal>
            <p className="eyebrow">News & Insights</p>
            <h1>Our Blog</h1>
            <p className="subpage-lead">
              Expert articles on industrial smart corridors, geotechnical RCC engineering, and construction planning.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid" style={{ gap: "30px" }}>
            {blogPosts.map((post, idx) => (
              <Reveal key={post.id} className="blog-card" delay={idx * 0.05}>
                <div className="blog-card-img-wrapper">
                  <img src={post.image} alt={post.title} className="blog-card-img" loading="lazy" />
                </div>
                <div className="blog-card-content">
                  <div className="blog-card-meta">
                    <span className="blog-category-badge">
                      {post.category}
                    </span>
                    <span className="blog-read-time">{post.readTime}</span>
                  </div>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-summary">{post.summary}</p>
                  <div className="blog-card-footer">
                    <span className="blog-author">By {post.author}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="blog-read-link"
                    >
                      Read Article <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Article Reader Modal */}
      {selectedPost && (
        <div className="modal-backdrop" onClick={handleCloseModal} style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(23,20,18,0.85)", display: "grid", placeItems: "center", padding: "20px", backdropFilter: "blur(4px)" }}>
          <motion.div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            style={{ background: "#fff", maxWidth: "800px", width: "100%", maxHeight: "90vh", overflowY: "auto", border: "1px solid var(--border)", position: "relative" }}
          >
            <button
              type="button"
              onClick={handleCloseModal}
              style={{ position: "absolute", right: "16px", top: "16px", background: "var(--secondary)", color: "#fff", border: "0", width: "40px", height: "40px", display: "grid", placeItems: "center", cursor: "pointer", zIndex: 10 }}
            >
              <X size={20} />
            </button>
            <img src={selectedPost.image} alt={selectedPost.title} style={{ width: "100%", height: "350px", objectFit: "cover" }} />
            <div style={{ padding: "36px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ background: "rgba(192, 112, 80, 0.1)", color: "var(--primary)", fontSize: "0.8rem", fontWeight: "900", padding: "4px 8px", textTransform: "uppercase" }}>
                  {selectedPost.category}
                </span>
                <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{selectedPost.date} • {selectedPost.readTime}</span>
              </div>

              <h2 style={{ fontSize: "2.2rem", lineHeight: "1.2", margin: "0 0 20px 0", color: "var(--secondary)" }}>{selectedPost.title}</h2>
              <div style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "28px", borderBottom: "1px solid var(--border)", paddingBottom: "16px", fontWeight: "700" }}>
                Written by: {selectedPost.author} | Special Contributor
              </div>

              <div style={{ display: "grid", gap: "18px", color: "var(--secondary)", fontSize: "1.05rem", lineHeight: "1.75" }}>
                {selectedPost.content.map((p, index) => (
                  <p key={index} style={{ margin: 0 }}>{p}</p>
                ))}
              </div>

              <div style={{ display: "flex", gap: "12px", marginTop: "36px", borderTop: "1px solid var(--border)", paddingTop: "24px" }}>
                <a className="btn btn-primary" href="/contact.html" style={{ minHeight: "46px" }}>
                  Consult Our Team
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCloseModal}
                  style={{ minHeight: "46px", color: "var(--secondary)", borderColor: "var(--border)" }}
                >
                  Close Article
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------
// MAIN APPLICATION LAYOUT & ROUTING
// ---------------------------------------------------------

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activePage = useMemo(() => getActivePage(), []);

  // Sync window.location.hash or scrolling for anchor links on homepage
  useEffect(() => {
    if (activePage === "home" && window.location.hash) {
      const hash = window.location.hash;
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  }, [activePage]);

  const navItems = useMemo(
    () => [
      ["Home", "/"],
      ["About", "/about.html"],
      ["Projects", "/projects.html"],
      ["Services", "/services.html"],
      ["Blog", "/blog.html"],
      ["Process", "/index.html#process"],
      ["Contact", "/contact.html"]
    ],
    []
  );

  const handleNavClick = (e, label, href) => {
    setMenuOpen(false);
    // If it's an anchor link and we are on the home page, scroll smooth
    if (href.includes("#process")) {
      if (activePage === "home") {
        e.preventDefault();
        const el = document.querySelector("#process");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <header className="site-header" aria-label="Primary navigation">
        <a className="brand" href="/" aria-label="Rama Groups home">
          <img className="brand-logo" src="/Assests/logo.png" alt="Rama Groups Logo" />
          <span>
            <strong>Rama Groups</strong>
            <small>Infrastructure & Construction</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main menu">
          {navItems.map(([label, href]) => {
            const isCurrent =
              (href === "/" && activePage === "home") ||
              (href.includes("about.html") && activePage === "about") ||
              (href.includes("projects.html") && activePage === "projects") ||
              (href.includes("services.html") && activePage === "services") ||
              (href.includes("blog.html") && activePage === "blog") ||
              (href.includes("contact.html") && activePage === "contact");

            return (
              <a
                key={label}
                href={href}
                className={isCurrent ? "active-link" : ""}
                onClick={(e) => handleNavClick(e, label, href)}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <a className="header-cta" href="/contact.html">
          Request Consultation
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        {activePage === "home" && <HomePage />}
        {activePage === "about" && <AboutPage />}
        {activePage === "projects" && <ProjectsPage />}
        {activePage === "services" && <ServicesPage />}
        {activePage === "blog" && <BlogPage />}
        {activePage === "contact" && <ContactPage />}
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a className="brand footer-brand" href="/">
              <img className="brand-logo" src="/Assests/logo.png" alt="Rama Groups Logo" loading="lazy" />
              <span>
                <strong>Rama Groups</strong>
                <small>Infrastructure & Construction</small>
              </span>
            </a>
            <p>
              Industrial infrastructure, commercial construction, and civil engineering execution
              across Maharashtra's high-growth industrial corridor.
            </p>
          </div>
          <div>
            <h3>Company</h3>
            <a href="/">Home</a>
            <a href="/about.html">About Us</a>
            <a href="/services.html">Capabilities</a>
            <a href="/projects.html">Our Projects</a>
            <a href="/blog.html">Blog & Insights</a>
            <a href="/contact.html">Contact Us</a>
          </div>
          <div>
            <h3>Services</h3>
            <a href="/services.html">Industrial Infrastructure</a>
            <a href="/services.html">Commercial Construction</a>
            <a href="/services.html">Civil Engineering</a>
            <a href="/services.html">Turnkey Execution</a>
          </div>
          <div>
            <h3>Connect</h3>
            <a href="mailto:ramagroup.org.in@gmail.com">ramagroup.org.in@gmail.com</a>
            <a href="tel:+918888552147">+91 88885 52147</a>
            <a className="social-link" href="https://www.instagram.com/sagar_chavan72/?hl=en" target="_blank" rel="noreferrer" aria-label="Instagram">
              Follow on Instagram
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Rama Groups. All rights reserved. Registered ISO 9001:2015 Corporation.</span>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
