import { useState, useMemo } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPhp,
  FaLaravel,
  FaGitAlt,
  FaGithub,
  FaGitlab,
  FaDatabase,
  FaServer,
  FaCode,
  FaCogs,
  FaCube,
  FaMobileAlt,
  FaCheckCircle,
  FaLayerGroup,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiJquery,
  SiMysql,
  SiCodeigniter,
  SiPostman,
  SiJson,
} from "react-icons/si";
import Reveal from "./Reveal";
import { PROJECTS, SKILL_CATEGORIES, SKILLS } from "../data/portfolioData";

const SKILL_ICONS = {
  html5: { icon: FaHtml5, color: "text-orange-500" },
  css3: { icon: FaCss3Alt, color: "text-sky-400" },
  js: { icon: FaJs, color: "text-yellow-400" },
  jquery: { icon: SiJquery, color: "text-blue-400" },
  ajax: { icon: FaServer, color: "text-cyan-400" },
  react: { icon: FaReact, color: "text-cyan-400" },
  nextjs: { icon: SiNextdotjs, color: "text-white" },
  nodejs: { icon: FaNodeJs, color: "text-emerald-400" },
  php: { icon: FaPhp, color: "text-indigo-400" },
  laravel: { icon: FaLaravel, color: "text-rose-500" },
  codeigniter: { icon: SiCodeigniter, color: "text-orange-400" },
  mysql: { icon: SiMysql, color: "text-sky-400" },
  mssql: { icon: FaDatabase, color: "text-rose-400" },
  vscode: { icon: FaCode, color: "text-blue-400" },
  postman: { icon: SiPostman, color: "text-orange-400" },
  git: { icon: FaGitAlt, color: "text-orange-500" },
  github: { icon: FaGithub, color: "text-slate-200" },
  gitlab: { icon: FaGitlab, color: "text-orange-400" },
  api: { icon: FaCogs, color: "text-emerald-400" },
  json: { icon: SiJson, color: "text-amber-300" },
  mvc: { icon: FaCube, color: "text-purple-400" },
  responsive: { icon: FaMobileAlt, color: "text-cyan-300" },
};

const PROJECT_ACCENTS = {
  cyan: {
    border: "hover:border-cyan-500/50",
    badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
    glow: "from-cyan-500/15 to-transparent",
  },
  indigo: {
    border: "hover:border-indigo-500/50",
    badge: "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
    glow: "from-indigo-500/15 to-transparent",
  },
  purple: {
    border: "hover:border-purple-500/50",
    badge: "bg-purple-500/10 text-purple-300 border-purple-500/30",
    glow: "from-purple-500/15 to-transparent",
  },
};

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSkills = useMemo(() => {
    if (selectedCategory === "All") return SKILLS;
    return SKILLS.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-16 py-8 md:py-10 space-y-12">
      {/* Featured Projects Section */}
      <section id="PROJECTS" className="scroll-mt-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                02. Production Work
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
                Featured <span className="text-cyan-400">Projects</span>
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              Real-world enterprise portals engineered with Next.js, Node.js,
              Laravel, MySQL, and MS SQL Server.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => {
            const style = PROJECT_ACCENTS[project.accent] || PROJECT_ACCENTS.cyan;
            return (
              <Reveal key={project.id} delay={index * 110}>
                <article
                  className={`relative h-full flex flex-col justify-between rounded-2xl bg-slate-900/65 border border-slate-800/90 p-6 backdrop-blur-xl shadow-xl transition-all duration-300 hover:-translate-y-1.5 ${style.border} group overflow-hidden`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${style.glow} opacity-60 pointer-events-none`}
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full border ${style.badge}`}
                      >
                        {project.badge}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {project.period}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 mb-4">
                      <FaLayerGroup className="text-cyan-400 shrink-0" />
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <ul className="space-y-2.5 mb-6">
                      {project.points.map((pt, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-slate-300/90 leading-relaxed"
                        >
                          <FaCheckCircle className="text-cyan-400/80 text-xs mt-1.5 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-950/80 text-slate-300 border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Technical Skills Section */}
      <section id="SKILLS" className="scroll-mt-24">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                03. Tech Stack
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
                Technical <span className="text-cyan-400">Skills</span>
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {SKILL_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                      active
                        ? "bg-cyan-500/20 text-cyan-300 border-cyan-400/50 shadow-sm shadow-cyan-500/20"
                        : "bg-slate-900/70 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredSkills.map((skill) => {
            const meta = SKILL_ICONS[skill.key] || {
              icon: FaCode,
              color: "text-cyan-400",
            };
            const Icon = meta.icon;
            return (
              <div
                key={skill.name}
                className="group relative rounded-2xl bg-slate-900/60 border border-slate-800/80 p-5 flex flex-col items-center justify-center text-center min-h-[144px] hover:border-cyan-500/45 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <div className="transition-all duration-300 group-hover:opacity-10 group-hover:scale-90 flex flex-col items-center">
                  <Icon className={`text-4xl mb-3 ${meta.color}`} />
                  <span className="font-semibold text-sm text-slate-100">
                    {skill.name}
                  </span>
                  <span className="text-[11px] font-mono text-slate-500 mt-1">
                    {skill.category}
                  </span>
                </div>

                {/* Hover description overlay */}
                <div className="absolute inset-0 p-4 flex flex-col items-center justify-center bg-[#090f20]/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs font-bold text-cyan-300 mb-1">
                    {skill.name}
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
