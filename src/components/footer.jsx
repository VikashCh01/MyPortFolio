/* eslint-disable react/prop-types */
import {
  FaGitlab,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaArrowUp,
  FaCode,
  FaDownload,
  FaFileAlt,
} from "react-icons/fa";
import { PROFILE } from "../data/portfolioData";

export default function Footer({ onOpenResume }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#050811]">
      <div className="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-16 py-7">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left space-y-1.5">
            <div className="inline-flex items-center gap-2">
              <FaCode className="text-cyan-400" />
              <span className="font-bold text-lg text-white">
                {PROFILE.name}
              </span>
              <span className="text-xs font-mono text-cyan-400">
                • {PROFILE.title}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Building scalable full-stack web applications with React.js,
              Next.js, Node.js, Laravel &amp; SQL.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-cyan-300 hover:border-cyan-500/40 transition-all"
            >
              <FaFileAlt className="text-xs" /> View Resume
            </button>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-medium text-emerald-300 hover:border-emerald-500/40 transition-all"
            >
              <FaDownload className="text-xs" /> Download PDF
            </a>
            <a
              href={PROFILE.gitlab}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitLab Profile"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-orange-400 hover:border-orange-500/40 transition-all"
            >
              <FaGitlab size={17} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-all"
            >
              <FaLinkedin size={17} />
            </a>
            <a
              href={PROFILE.emailHref}
              aria-label="Email"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-indigo-400 hover:border-indigo-500/40 transition-all"
            >
              <FaEnvelope size={17} />
            </a>
            <a
              href={PROFILE.phoneHref}
              aria-label="Phone"
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition-all"
            >
              <FaPhoneAlt size={15} />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 transition-all"
            >
              <FaArrowUp size={15} />
            </button>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {currentYear} {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.phone} • {PROFILE.email}</p>
        </div>
      </div>
    </footer>
  );
}
