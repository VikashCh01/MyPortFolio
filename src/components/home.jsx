/* eslint-disable react/prop-types */
import {
  FaGitlab,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaArrowRight,
  FaCode,
  FaDownload,
  FaFileAlt,
} from "react-icons/fa";
import { ReactTyped } from "react-typed";
import { PROFILE } from "../data/portfolioData";

const HERO_STACK = ["React.js", "Next.js", "Node.js", "PHP (Laravel)", "MySQL", "MS SQL"];

export default function Home({ onOpenResume }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <section
      id="HOME"
      className="relative overflow-hidden max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-16 pt-6 pb-8 md:pt-8 md:pb-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
        {/* Left Hero Column */}
        <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 backdrop-blur-md shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs sm:text-sm font-medium text-slate-300">
              {PROFILE.experienceYears} Experience • Open for Opportunities
            </span>
          </div>

          {/* Main Heading & Typed Role */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I&apos;m{" "}
              <span className="text-gradient-animated">{PROFILE.name}</span>
            </h1>

            <div className="flex items-center gap-2 text-lg sm:text-2xl font-semibold text-slate-200 min-h-[2.25rem]">
              <FaCode className="text-cyan-400 shrink-0" />
              <ReactTyped
                className="text-cyan-300 font-mono"
                strings={PROFILE.typedRoles}
                typeSpeed={55}
                backSpeed={35}
                backDelay={1400}
                loop
                cursorChar="_"
              />
            </div>
          </div>

          {/* Professional Summary */}
          <p className="text-slate-300/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
            {PROFILE.summary}
          </p>

          {/* Highlight Metrics */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl pt-1">
            {PROFILE.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-slate-900/70 border border-slate-800/90 p-3 sm:p-4 backdrop-blur-md hover:border-cyan-500/40 transition-colors duration-300"
              >
                <div className="text-base sm:text-xl font-bold text-white">
                  {item.value}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-400 mt-0.5">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons & Social Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm sm:text-base bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaDownload className="text-xs group-hover:translate-y-0.5 transition-transform" />
              Download Resume
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm sm:text-base bg-slate-900/85 text-cyan-300 border border-cyan-500/35 hover:border-cyan-400/70 hover:bg-cyan-500/10 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaFileAlt className="text-xs" />
              View Resume
            </button>

            <button
              type="button"
              onClick={() => scrollTo("PROJECTS")}
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm sm:text-base bg-slate-900/80 text-slate-200 border border-slate-700 hover:border-indigo-400/60 hover:text-white hover:-translate-y-0.5 transition-all duration-300"
            >
              Projects
              <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="flex items-center gap-2 ml-0 sm:ml-1">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href={PROFILE.gitlab}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitLab"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-orange-400 hover:border-orange-500/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <FaGitlab size={18} />
              </a>
              <a
                href={PROFILE.emailHref}
                aria-label="Email"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-indigo-300 hover:border-indigo-500/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <FaEnvelope size={18} />
              </a>
              <a
                href={PROFILE.phoneHref}
                aria-label="Phone"
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-emerald-300 hover:border-emerald-500/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <FaPhoneAlt size={16} />
              </a>
            </div>
          </div>

          {/* Core Tech Badges */}
          <div className="flex flex-wrap gap-2 pt-2">
            {HERO_STACK.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-mono bg-slate-900/90 text-cyan-300/90 border border-slate-800 hover:border-cyan-500/40 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right Hero Column - Generated PNG Illustration */}
        <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
          <div className="relative w-full max-w-[460px] sm:max-w-[540px] lg:max-w-[600px] aspect-square flex items-center justify-center group">
            {/* Ambient animated glow */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/25 via-indigo-500/20 to-purple-500/25 blur-3xl animate-pulse-soft pointer-events-none" />

            {/* Subtle rotating outer accent ring */}
            <div className="absolute inset-2 rounded-full border border-dashed border-cyan-500/20 animate-spin-slow pointer-events-none" />

            {/* Generated Transparent PNG */}
            <img
              src="/hero-dev.png"
              alt="Vikash Kumar — Full-Stack Developer Workspace Illustration"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="relative z-10 w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(34,211,238,0.2)] animate-float transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
