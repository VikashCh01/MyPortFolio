/* eslint-disable react/prop-types */
import { useEffect } from "react";
import {
  FaDownload,
  FaExternalLinkAlt,
  FaTimes,
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedin,
  FaGitlab,
} from "react-icons/fa";
import {
  PROFILE,
  EXPERIENCES,
  PROJECTS,
  EDUCATION,
  RESUME_SKILL_GROUPS,
} from "../data/portfolioData";

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Vikash Kumar Resume Preview"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0a1020] border border-slate-700/80 shadow-[0_25px_70px_rgba(0,0,0,0.75)] overflow-hidden animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-[#070b16] border-b border-slate-800">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              {PROFILE.name} — Resume
            </h3>
            <p className="text-xs font-mono text-cyan-400">
              {PROFILE.title} • {PROFILE.experienceYears} Experience
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium bg-slate-900 text-slate-200 border border-slate-700 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
            >
              <FaExternalLinkAlt className="text-xs" />
              <span className="hidden sm:inline">Open PDF</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20 hover:shadow-cyan-400/40 transition-all"
            >
              <FaDownload className="text-xs" />
              Download PDF
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
            >
              <FaTimes size={16} />
            </button>
          </div>
        </div>

        {/* Resume Body */}
        <div className="overflow-y-auto p-5 sm:p-8 space-y-6 text-slate-200">
          {/* Header */}
          <div className="text-center border-b border-slate-800 pb-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {PROFILE.name.toUpperCase()}
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-300 mt-3">
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <FaPhoneAlt className="text-cyan-400 text-xs" />
                {PROFILE.phone}
              </a>
              <a
                href={PROFILE.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <FaEnvelope className="text-cyan-400 text-xs" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <FaLinkedin className="text-cyan-400 text-xs" />
                LinkedIn
              </a>
              <a
                href={PROFILE.gitlab}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <FaGitlab className="text-orange-400 text-xs" />
                GitLab
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 border-b border-slate-800 pb-1.5 mb-2.5">
              Professional Summary
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {PROFILE.summary}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 border-b border-slate-800 pb-1.5 mb-3">
              Professional Experience
            </h4>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h5 className="font-bold text-white text-sm sm:text-base">
                      {exp.role}{" "}
                      <span className="font-normal text-indigo-300">
                        — {exp.company} ({exp.location})
                      </span>
                    </h5>
                    <span className="text-xs font-mono text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-300">
                    {exp.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 border-b border-slate-800 pb-1.5 mb-3">
              Projects
            </h4>
            <div className="space-y-4">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h5 className="font-bold text-white text-sm sm:text-base">
                      {proj.title}{" "}
                      <span className="font-mono font-normal text-xs text-cyan-300">
                        | {proj.tech.join(", ")}
                      </span>
                    </h5>
                    <span className="text-xs font-mono text-slate-400">
                      {proj.period}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-300">
                    {proj.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 border-b border-slate-800 pb-1.5 mb-3">
              Technical Skills
            </h4>
            <div className="space-y-1.5 text-xs sm:text-sm">
              {RESUME_SKILL_GROUPS.map((group) => (
                <div key={group.label} className="flex flex-col sm:flex-row sm:gap-2">
                  <span className="font-semibold text-white min-w-[120px]">
                    {group.label}:
                  </span>
                  <span className="text-slate-300">{group.items}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-cyan-400 border-b border-slate-800 pb-1.5 mb-3">
              Education
            </h4>
            <div className="space-y-3">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm"
                >
                  <div>
                    <div className="font-bold text-white">{edu.degree}</div>
                    <div className="text-slate-400">{edu.institution}</div>
                  </div>
                  <div className="sm:text-right font-mono text-xs text-slate-300">
                    <div>{edu.period}</div>
                    <div className="text-cyan-300">{edu.score}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
