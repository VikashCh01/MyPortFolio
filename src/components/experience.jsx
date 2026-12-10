import { FaBriefcase, FaMapMarkerAlt, FaCheckCircle } from "react-icons/fa";
import Reveal from "./Reveal";
import { EXPERIENCES } from "../data/portfolioData";

export default function Experience() {
  return (
    <section
      id="EXPERIENCE"
      className="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-16 py-14 md:py-20 scroll-mt-24"
    >
      <Reveal>
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            04. Career Journey
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
            Professional <span className="text-cyan-400">Experience</span>
          </h2>
        </div>
      </Reveal>

      {/* Vertical Timeline */}
      <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-2.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-cyan-400 before:via-indigo-500 before:to-slate-800">
        {EXPERIENCES.map((exp, index) => (
          <Reveal key={exp.id} delay={index * 140}>
            <div className="relative">
              {/* Timeline Node */}
              <div
                className={`absolute -left-[22px] sm:-left-[30px] top-6 h-4 w-4 rounded-full border-2 ${
                  exp.current
                    ? "bg-cyan-400 border-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.9)]"
                    : "bg-slate-900 border-indigo-400"
                }`}
              />

              <div className="rounded-2xl bg-slate-900/65 border border-slate-800/90 p-6 sm:p-8 backdrop-blur-xl shadow-xl hover:border-cyan-500/40 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <FaBriefcase className="text-cyan-400" />
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300 mt-1.5">
                      <span className="font-semibold text-indigo-300">
                        {exp.company}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <FaMapMarkerAlt className="text-xs text-slate-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <span className="self-start sm:self-auto text-xs font-mono px-3.5 py-1.5 rounded-full bg-slate-950/80 text-cyan-300 border border-slate-800">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5 mb-5">
                  {exp.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-300/90 leading-relaxed"
                    >
                      <FaCheckCircle className="text-cyan-400/80 text-xs mt-1.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-800/80">
                  {exp.tech.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-950/80 text-slate-300 border border-slate-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
