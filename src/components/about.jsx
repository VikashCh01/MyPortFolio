import {
  FaGraduationCap,
  FaLayerGroup,
  FaServer,
  FaDatabase,
} from "react-icons/fa";
import Reveal from "./Reveal";
import { EDUCATION, PROFILE } from "../data/portfolioData";

const PILLARS = [
  {
    icon: FaLayerGroup,
    title: "Frontend Engineering",
    desc: "Responsive, dynamic UIs built with React.js, Next.js, JavaScript, AJAX, and jQuery.",
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  },
  {
    icon: FaServer,
    title: "Backend & REST APIs",
    desc: "Scalable business logic, RBAC, and scheduled cron engines using Node.js and PHP (Laravel).",
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  },
  {
    icon: FaDatabase,
    title: "Database Architecture",
    desc: "Optimized MySQL schemas, biometric data ingestion, and MS SQL Server stored procedures.",
    accent: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  },
];

export default function About() {
  return (
    <section
      id="ABOUT"
      className="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-16 py-14 md:py-20"
    >
      <Reveal>
        <div className="mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            01. Overview &amp; Academics
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
            About <span className="text-cyan-400">Me</span>
          </h2>
        </div>
      </Reveal>

      {/* Summary Glass Card */}
      <Reveal delay={80}>
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl p-6 sm:p-8 shadow-xl mb-10 hover:border-slate-700 transition-colors">
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            I&apos;m <span className="text-white font-semibold">{PROFILE.name}</span>, a{" "}
            <span className="text-cyan-300 font-semibold">{PROFILE.title}</span> with{" "}
            <span className="text-white font-semibold">{PROFILE.experienceYears}</span> of hands-on
            industry experience engineering enterprise ERP, CRM, and HR platforms. I focus on clean
            architecture, high-throughput SQL workflows, secure role-based access control, and
            intuitive user interfaces.
          </p>
        </div>
      </Reveal>

      {/* Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
        {PILLARS.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <Reveal key={pillar.title} delay={120 + index * 90}>
              <div className="h-full rounded-2xl bg-slate-900/50 border border-slate-800/80 p-6 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300">
                <div
                  className={`inline-flex p-3 rounded-xl border mb-4 ${pillar.accent}`}
                >
                  <Icon className="text-xl" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Education Timeline */}
      <Reveal delay={150}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <FaGraduationCap className="text-xl" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Education
          </h3>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {EDUCATION.map((edu, index) => (
          <Reveal key={edu.id} delay={180 + index * 100}>
            <div className="relative h-full rounded-2xl bg-slate-900/60 border border-slate-800/90 p-6 hover:border-indigo-500/40 transition-all duration-300 group">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/25">
                  {edu.period}
                </span>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full border ${edu.status === "Ongoing"
                    ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                    : "bg-cyan-500/10 text-cyan-300 border-cyan-500/30"
                    }`}
                >
                  {edu.score}
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                {edu.degree}
              </h4>
              <p className="text-sm text-slate-400 mt-2">{edu.institution}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
