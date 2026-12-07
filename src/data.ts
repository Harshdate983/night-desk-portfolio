/* =====================================================================
   YOUR CONTENT LIVES HERE. This is the only source file you need to edit.
   Everything below is SAMPLE data about a made-up person. Replace it all.
   Files to replace are listed in SETUP-GUIDE.md (public/ folder).
   ===================================================================== */

export const profile = {
  name: "Harsh Vinod Date",
  first: "Harsh",
  role: "Full-Stack Developer",
  stack: ["Java", "Python", "Node.js", "JavaScript", "Flask"],
  location: "Mumbai, India",
  /** IANA time zone, e.g. "Asia/Kolkata", "Europe/London", "America/New_York" */
  timezone: "Asia/Kolkata",
  /** Short label shown after the clock, e.g. "IST", "GMT", "EST" */
  timezoneLabel: "IST",
  intro:
    "Information Technology student (graduating 2028) who builds full-stack applications using Python, Java, and Node.js, with experience building security scanning tools and backend services. Trained in Generative AI and Machine Learning. Interested in full-stack development, backend engineering, and AI-driven applications.",
  links: {
    github: "https://github.com/Harshdate983",
    linkedin: "https://www.linkedin.com/in/harshdate",
    email: "Dateharsh61@gmail.com",
    /** A PDF inside public/. Also replace public/images/resume-page.png */
    resume: "/resume.pdf",
  },
};

/** Meta tags (browser tab, search results, link previews). */
export const site = {
  url: "https://harshdate.dev",
  title: "Harsh Vinod Date · Full-Stack Developer",
  description: "Information Technology student building full-stack applications with Java, Python, and Node.js. Experience in security scanning tools, backend services, and Generative AI.",
};

/** Signature shown in the header, loading screen and book covers.
    It is drawn automatically from `text`. */
export const signature = {
  text: "Harsh Date",
};

/** Headings and short sentences across the page. */
export const copy = {
  status: "Open to work",
  headline: "I build secure, scalable systems from the ground up.",
  work: {
    heading: "Three problems I owned end to end.",
    intro: "From security scanning pipelines to emergency coordination platforms — here's what I built and the results.",
  },
  projects: {
    heading: "Things I build to learn and solve real problems.",
    moreTitle: "More on GitHub.",
  },
  roadmapHeading: "How I got here.",
  skillsHeading: "What I reach for.",
  contactIntro:
    "Everything about me is on this desk. Drag things around, open the résumé, take my card or stamp your way to LinkedIn.",
  deskNote: "Open to Full Stack, Backend & Software Engineer roles",
  deskNoteSmall: "Remote · Mumbai, India",
  photoCaption: "Mumbai, 2026",
  year: "2026",
};

/** Text inside the book pages. Keep it short so it fits on a page. */
export const about = {
  paragraphs: [
    "Information Technology student (graduating 2028) building full-stack applications with Java, Python, and Node.js. I focus on writing clean, observable code and understanding the business context behind every feature.",
    "My experience spans security tooling, real-time coordination platforms, and AI-powered applications. I enjoy the challenge of turning messy requirements into reliable systems that people can trust.",
  ],
  values: [
    "Measure first. Start with a number and end with a better one.",
    "Own it end to end: UI, API, database, deploys and alerts.",
    "Leave things easier for the next person: logs, docs, readable code.",
    "Understand the business: know why a feature matters, not just how.",
  ],
  /** Set to "" to hide */
  award: "Generative AI & ML Training, Test Gard Solutions (2026)",
};

/** The code that types itself on the 3D monitor. Keep values short. */
export const screenCode = {
  shipped: [
    { key: "secrets", value: "Auto-detected secrets in CI/CD" },
    { key: "speed", value: "Real-time ambulance tracking" },
    { key: "scale", value: "Trained on GenAI workflows" },
  ],
};

/** The 4 big numbers under the hero. */
export const metrics = [
  { value: "High/Critical", label: "secrets classified by severity" },
  { value: "2+", label: "full-stack projects deployed" },
  { value: "3 months", label: "GenAI & ML training completed" },
  { value: "2028", label: "graduation target" },
];

export type CaseStudy = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: { value: string; label: string }[];
  stack: string[];
  diagram: { label: string; kind: "in" | "aws" | "ai" | "db" | "out" }[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "secretguard",
    tag: "Security · DevOps",
    title: "SecretGuard – Security Scanning Platform",
    summary: "A web-based platform that detects hardcoded secrets and sensitive credentials in GitHub repositories through an automated CI/CD pipeline.",
    problem: "Developers accidentally committed secrets (API keys, passwords) to repositories, and there was no automated way to catch them before they reached production.",
    approach: [
      "Built a Python security scanner to detect hardcoded secrets in code",
      "Integrated the scanner with Jenkins for automated CI/CD pipeline scanning",
      "Classified findings by severity (High and Critical) to prioritize fixes",
      "Implemented a security gate that blocks unsafe repositories from advancing",
      "Automated Docker image build and smoke testing for repositories that pass",
    ],
    result: [
      { value: "High/Critical", label: "severity classification" },
      { value: "Automated", label: "secret detection in pipeline" },
      { value: "Blocked", label: "unsafe repos from deploying" },
    ],
    stack: ["Python", "Flask", "Jenkins", "Docker", "GitHub"],
    diagram: [
      { label: "Code Push", kind: "in" },
      { label: "Jenkins Pipeline", kind: "aws" },
      { label: "Python Scanner", kind: "ai" },
      { label: "Severity Check", kind: "aws" },
      { label: "Deploy / Block", kind: "out" },
    ],
  },
  {
    id: "smart-ambulance",
    tag: "Full-Stack · Real-time",
    title: "Smart Ambulance & Emergency Hospital Locator",
    summary: "A web-based emergency coordination platform connecting patients, ambulance drivers, and hospitals with real-time tracking and bed availability.",
    problem: "No centralized system existed for patients to find available ambulances and hospitals with bed capacity in real-time during emergencies.",
    approach: [
      "Built Node.js backend services with PostgreSQL for emergency and hospital data",
      "Implemented real-time ambulance tracking on the frontend",
      "Developed hospital bed availability management system",
      "Created responsive web interface for patients, drivers, and hospital staff",
    ],
    result: [
      { value: "Real-time", label: "ambulance tracking" },
      { value: "Live", label: "bed availability updates" },
      { value: "3 user roles", label: "patient, driver, hospital" },
    ],
    stack: ["Node.js", "PostgreSQL", "HTML", "CSS", "JavaScript"],
    diagram: [
      { label: "Patient Request", kind: "in" },
      { label: "Node.js API", kind: "aws" },
      { label: "PostgreSQL", kind: "db" },
      { label: "Real-time Track", kind: "ai" },
      { label: "Driver/Hospital", kind: "out" },
    ],
  },
  {
    id: "dept-website",
    tag: "Frontend · Collaboration",
    title: "Department Website Contribution",
    summary: "Contributed to the departmental website using modern Git workflows and pull-request-based collaboration.",
    problem: "The department website needed updates to academic timetables and syllabus content, with proper version control and review process.",
    approach: [
      "Used Git branches and pull-request-based collaboration workflow",
      "Added and updated academic timetable and syllabus content",
      "Ensured code quality through peer review process",
    ],
    result: [
      { value: "PR-based", label: "collaboration workflow" },
      { value: "Updated", label: "timetable & syllabus content" },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Git", "GitHub"],
    diagram: [
      { label: "Content Update", kind: "in" },
      { label: "Git Branch", kind: "aws" },
      { label: "Pull Request", kind: "db" },
      { label: "Review & Merge", kind: "aws" },
      { label: "Live Site", kind: "out" },
    ],
  },
];

/** First entry = your current/main job. The rest = education and courses. */
export const experience = [
  {
    role: "Generative AI & Machine Learning Trainee",
    company: "Test Gard Solutions",
    period: "Jun 2026 – Aug 2026",
    place: "Remote",
    points: [
      "Completed training in Generative AI and Machine Learning fundamentals",
      "Covered ML workflows, model training concepts, and AI-powered applications",
      "Built hands-on projects applying GenAI concepts to real problems",
    ],
  },
  {
    role: "Bachelor of Engineering (B.E.) in Information Technology",
    company: "Don Bosco Institute of Technology, Mumbai",
    period: "Expected 2028",
    place: "Mumbai, India",
    points: [
      "Core coursework: Java & OOP, Data Structures & Algorithms, DBMS",
      "Full-Stack Web Development, Backend Development",
      "Generative AI & Machine Learning electives",
    ],
  },
];

/** The first project gets the large card. image: "" shows a built-in chat mock-up. */
export const projects = [
  {
    title: "SecretGuard",
    tag: "Featured · Security · DevOps",
    description: "A web-based platform that detects hardcoded secrets and sensitive credentials in GitHub repositories through an automated CI/CD pipeline with Jenkins, Docker, and a Python security scanner.",
    stack: ["Python", "Flask", "Jenkins", "Docker", "GitHub"],
    repo: "https://github.com/Harshdate983/SecretGuard",
    live: "",
    image: "",
  },
  {
    title: "Smart Ambulance & Emergency Hospital Locator",
    tag: "Full-Stack · Real-time · Emergency Tech",
    description: "A web-based emergency coordination platform connecting patients, ambulance drivers, and hospitals with real-time ambulance tracking and hospital bed availability management.",
    stack: ["Node.js", "PostgreSQL", "HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Harshdate983/Smart-Ambulance",
    live: "",
    image: "/images/project-sample.png",
  },
];

/** One look per book: the 3D book on the desk and the reader's cover share it.
    Keep the keys; change titles, subtitles and colours. */
export const bookCovers: Record<string, { title: string; sub: string; color: string }> = {
  resume: { title: "Harsh Vinod Date", sub: "Full-Stack Developer", color: "#1c2a5c" },
  about: { title: "About me", sub: "Who I am and how I work", color: "#22396e" },
  work: { title: "Selected work", sub: "Problems I owned", color: "#8a6420" },
  projects: { title: "Projects", sub: "Built to learn", color: "#7a2a22" },
  journey: { title: "My journey", sub: "How I got here", color: "#1f4a5e" },
  skills: { title: "Skills", sub: "The toolbox", color: "#6b2433" },
  contact: { title: "Contact", sub: "Let's build something", color: "#8f5a1e" },
};

/** The roadmap. 8 entries looks best. The first 4 and the rest fill two book pages. */
export const journey = [
  { year: "2024", title: "Started B.E. in IT", place: "Don Bosco Institute of Technology", text: "Began formal education in Information Technology, learning core CS fundamentals.", tag: "Education" },
  { year: "2025", title: "First full-stack projects", place: "Personal & Coursework", text: "Built SecretGuard security scanner and Smart Ambulance platform — first real applications.", tag: "First projects" },
  { year: "2026", title: "GenAI & ML Training", place: "Test Gard Solutions", text: "Completed 3-month training in Generative AI and Machine Learning workflows.", tag: "AI Training" },
  { year: "2026", title: "Department website contributor", place: "Don Bosco Institute of Technology", text: "Contributed to official department website using Git/PR workflow.", tag: "Open Source" },
  { year: "2027", title: "Advanced coursework", place: "Don Bosco Institute of Technology", text: "Deepened knowledge in backend development, distributed systems, and AI applications.", tag: "Engineering" },
  { year: "2028", title: "Graduation target", place: "Don Bosco Institute of Technology", text: "Expected graduation with B.E. in Information Technology.", tag: "Milestone" },
  { year: "2028+", title: "Full Stack / Backend Engineer", place: "Open to opportunities", text: "Seeking roles in full-stack development, backend engineering, and AI-driven applications.", tag: "Open to work" },
  { year: "Next", title: "Your team?", place: "Full Stack · Backend · AI", text: "Ready to build secure, scalable systems that solve real problems.", tag: "Future" },
];

export const moreRepos = [
  { name: "SecretGuard", note: "Security scanner with Jenkins CI/CD integration" },
  { name: "Smart-Ambulance", note: "Real-time emergency coordination platform" },
  { name: "Dept-Website", note: "Department website with Git/PR workflow" },
  { name: "GenAI-Projects", note: "Projects from Generative AI & ML training" },
];

export const skills = [
  { group: "Programming Languages", items: ["Java", "Python", "JavaScript", "C"] },
  { group: "Web Technologies", items: ["HTML", "CSS", "Tailwind CSS", "Bootstrap", "Node.js", "Flask"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB"] },
  { group: "Tools & Platforms", items: ["Git", "GitHub", "Linux", "Jenkins", "Docker"] },
  { group: "Core Concepts", items: ["Object-Oriented Programming", "Data Structures & Algorithms", "DBMS", "REST APIs", "Generative AI", "Machine Learning"] },
];