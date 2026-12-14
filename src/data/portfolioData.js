export const PROFILE = {
  name: "Vikash Kumar",
  initials: "VK",
  title: "Full-Stack Developer",
  typedRoles: [
    "Full-Stack Developer",
    "React & Next.js Engineer",
    "Node.js & Laravel Developer",
    "Database & REST API Architect",
  ],
  phone: "+91 7668160587",
  phoneHref: "tel:+917668160587",
  email: "vk643478@gmail.com",
  emailHref: "mailto:vk643478@gmail.com",
  linkedin: "https://www.linkedin.com/in/vikash-chaudhary-3b3926285/",
  gitlab: "https://gitlab.com/vk643478",
  location: "Noida / Ghaziabad, India",
  experienceYears: "2+ Years",
  resumeUrl: "/Vikash_Kumar_Resume.pdf",
  resumeFileName: "Vikash_Kumar_Resume.pdf",
  summary:
    "Full-Stack Developer with 2+ years of experience building scalable web applications using React.js, Next.js, Node.js, PHP (Laravel), and MySQL. Proficient in both frontend and backend development, REST API integration, and responsive UI design.",
  highlights: [
    { label: "Experience", value: "2+ Years" },
    { label: "Enterprise Portals", value: "3+ Live" },
    { label: "Core Stack", value: "MERN / Next / Laravel" },
  ],
};

export const EXPERIENCES = [
  {
    id: "inexterp",
    role: "Software Developer",
    company: "iNextErp Solutions Pvt. Ltd.",
    location: "Noida Sector - 63",
    period: "January 2025 – Present",
    current: true,
    points: [
      "Engineer full-stack web applications using React.js on the frontend and Node.js with MySQL on the backend.",
      "Deliver scalable, dynamic features with a focus on performance, maintainability, and code reusability.",
      "Integrate REST APIs, form validations, and backend business logic for complex enterprise modules.",
    ],
    tech: ["React.js", "Next.js", "Node.js", "MySQL", "MS SQL", "REST APIs"],
  },
  {
    id: "maxtra",
    role: "Web Developer",
    company: "Maxtra Technologies",
    location: "Noida Sector - 67",
    period: "June 2024 – December 2024",
    current: false,
    points: [
      "Built web applications using PHP, Laravel, and phpMyAdmin for database management.",
      "Designed and maintained backend APIs while handling MySQL database operations.",
      "Created responsive user interfaces and managed asynchronous requests using AJAX and jQuery.",
    ],
    tech: ["PHP", "Laravel", "MySQL", "AJAX", "jQuery", "phpMyAdmin"],
  },
];

export const PROJECTS = [
  {
    id: "inext-online-portal",
    title: "iNext Online Portal",
    period: "January 2025 – Present",
    badge: "Enterprise ERP",
    accent: "cyan",
    tech: ["Next.js", "JavaScript", "Node.js", "MS SQL"],
    points: [
      "Architected complex stored procedures in MS SQL Server to handle business logic at the database level, reducing API response overhead.",
      "Exposed RESTful APIs consuming MS SQL stored procedures and wired them into the Next.js frontend.",
      "Engineered a reporting system for the ERP platform enabling dynamic, filterable, and paginated business report views.",
    ],
  },
  {
    id: "inhouse-crm-portal",
    title: "In-House CRM Portal",
    period: "January 2025 – Present",
    badge: "CRM & RBAC",
    accent: "indigo",
    tech: ["Next.js", "JavaScript", "Node.js", "MySQL"],
    points: [
      "Constructed a comprehensive CRM portal to manage customers, sales pipelines, purchases, payments, and user permissions in one platform.",
      "Enforced role-based access control (RBAC) across modules and departments to secure data and workflows.",
      "Delivered dynamic data tables and tracking workflows for customer interactions, sales orders, and payment statuses via real-time API integration.",
    ],
  },
  {
    id: "hr-management-portal",
    title: "HR Management Portal",
    period: "June 2024 – November 2024",
    badge: "HR & Payroll Engine",
    accent: "purple",
    tech: ["PHP", "Laravel", "AJAX", "jQuery", "MySQL"],
    points: [
      "Built an end-to-end HR system covering the full employee lifecycle — onboarding, attendance, payroll, and exit management.",
      "Automated attendance tracking by wiring biometric/punching machine data imports directly into MySQL.",
      "Configured a cron job-based payroll engine to dynamically calculate salaries, deductions, and disbursements on schedule.",
    ],
  },
];

export const SKILL_CATEGORIES = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Tools & Concepts",
];

export const SKILLS = [
  // Frontend
  { name: "HTML5", category: "Frontend", key: "html5", desc: "Semantic markup, accessibility, and modern web standards." },
  { name: "CSS3", category: "Frontend", key: "css3", desc: "Responsive layouts, Flexbox, Grid, and Tailwind styling." },
  { name: "JavaScript", category: "Frontend", key: "js", desc: "ES6+, asynchronous workflows, and modular frontend logic." },
  { name: "jQuery", category: "Frontend", key: "jquery", desc: "DOM utilities and dynamic interactive form enhancements." },
  { name: "AJAX", category: "Frontend", key: "ajax", desc: "Asynchronous data fetching and seamless partial UI updates." },
  { name: "React.js", category: "Frontend", key: "react", desc: "Component-driven SPAs, hooks, and reusable state patterns." },
  { name: "Next.js", category: "Frontend", key: "nextjs", desc: "Production React apps for ERP and CRM enterprise portals." },
  // Backend
  { name: "Node.js", category: "Backend", key: "nodejs", desc: "Scalable RESTful APIs and server-side business logic." },
  { name: "PHP", category: "Backend", key: "php", desc: "Server-side web engineering and enterprise portal backends." },
  { name: "Laravel", category: "Backend", key: "laravel", desc: "MVC applications, cron payroll engines, and auth workflows." },
  { name: "CodeIgniter", category: "Backend", key: "codeigniter", desc: "Lightweight PHP MVC backend services and modules." },
  // Database
  { name: "MySQL", category: "Database", key: "mysql", desc: "Schema design, relational queries, and biometric data pipelines." },
  { name: "MS SQL", category: "Database", key: "mssql", desc: "Complex stored procedures and high-throughput ERP reporting." },
  // Tools & IDEs + Concepts
  { name: "VS Code", category: "Tools & Concepts", key: "vscode", desc: "Primary IDE configured for rapid full-stack debugging." },
  { name: "Postman", category: "Tools & Concepts", key: "postman", desc: "REST API testing, payload verification, and collections." },
  { name: "Git", category: "Tools & Concepts", key: "git", desc: "Branching workflows, code reviews, and version control." },
  { name: "GitHub", category: "Tools & Concepts", key: "github", desc: "Repository management and collaborative open-source hosting." },
  { name: "GitLab", category: "Tools & Concepts", key: "gitlab", desc: "Enterprise source control and team project delivery." },
  { name: "REST APIs", category: "Tools & Concepts", key: "api", desc: "Clean API contracts, validation, and real-time integration." },
  { name: "JSON", category: "Tools & Concepts", key: "json", desc: "Structured data exchange across frontend and backend." },
  { name: "MVC Architecture", category: "Tools & Concepts", key: "mvc", desc: "Maintainable separation of models, views, and controllers." },
  { name: "Responsive Design", category: "Tools & Concepts", key: "responsive", desc: "Adaptive mobile-first interfaces across all viewports." },
];

export const EDUCATION = [
  {
    id: "btech",
    degree: "Bachelor of Technology — Computer Science & Engineering",
    institution: "Maharaja Agrasen Himalayan Garhwal University, Uttarakhand",
    period: "2024 – 2027",
    score: "70% (Ongoing)",
    status: "Ongoing",
  },
  {
    id: "diploma",
    degree: "Diploma — Computer Science Engineering",
    institution: "PK University, Mathura",
    period: "2021 – 2024",
    score: "72%",
    status: "Completed",
  },
];

export const RESUME_SKILL_GROUPS = [
  { label: "Frontend", items: "HTML5, CSS3, JavaScript, jQuery, AJAX, React.js, Next.js" },
  { label: "Backend", items: "Node.js, PHP, Laravel, CodeIgniter" },
  { label: "Database", items: "MySQL, MS SQL" },
  { label: "Tools & IDEs", items: "VS Code, Postman, Git, GitHub, GitLab" },
  { label: "Concepts", items: "REST APIs, JSON, MVC Architecture, Responsive Design" },
];
