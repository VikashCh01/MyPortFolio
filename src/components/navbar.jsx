/* eslint-disable react/prop-types */
import { useState, useEffect, useRef, useCallback } from "react";
import { RiMenuAddFill } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import { FaDownload, FaFileAlt } from "react-icons/fa";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { id: "HOME", label: "Home" },
  { id: "ABOUT", label: "About" },
  { id: "PROJECTS", label: "Projects" },
  { id: "SKILLS", label: "Skills" },
  { id: "EXPERIENCE", label: "Experience" },
  { id: "CONTACTS", label: "Contact" },
];

const Navbar = ({ onOpenResume }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("HOME");
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const navRef = useRef(null);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    setScrolled(scrollTop > 24);

    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0) {
      setScrollProgress(Math.min(100, Math.round((scrollTop / docHeight) * 100)));
    }

    const scrollPosition = scrollTop + 140;
    for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
      const section = document.getElementById(NAV_ITEMS[i].id);
      if (section && section.offsetTop <= scrollPosition) {
        setActiveLink(NAV_ITEMS[i].id);
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen && navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const scrollToSection = (id) => {
    setActiveLink(id);
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#060913]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "bg-[#060913]/60 backdrop-blur-md border-b border-transparent"
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        className="h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-16">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => scrollToSection("HOME")}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="relative h-11 w-11 rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-500 to-purple-600 p-[2px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-400/40 transition-all duration-300 group-hover:scale-105">
              <div className="h-full w-full rounded-[10px] bg-[#0a0f1e] flex items-center justify-center font-mono font-bold text-sm text-cyan-300">
                {PROFILE.initials}
              </div>
            </div>
            <div>
              <h2 className="font-bold text-base sm:text-lg text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                {PROFILE.name}
              </h2>
              <p className="text-xs font-mono text-cyan-400/90">
                {PROFILE.title}
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map(({ id, label }) => {
              const isActive = activeLink === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollToSection(id)}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "text-cyan-300 bg-cyan-500/10"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                >
                  {label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400" />
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenResume}
              className="ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium bg-slate-900/90 text-cyan-300 border border-cyan-500/30 hover:border-cyan-400/60 hover:bg-cyan-500/10 transition-all duration-300"
            >
              <FaFileAlt className="text-xs" />
              Resume
            </button>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaDownload className="text-xs" />
              Download CV
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-200 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <RxCross2 size={22} /> : <RiMenuAddFill size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out bg-[#090e1c]/95 backdrop-blur-xl border-b border-slate-800/80 ${
          menuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 py-4 space-y-1.5">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = activeLink === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
                    : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                }`}
              >
                {label}
              </button>
            );
          })}
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-900 text-cyan-300 border border-cyan-500/30"
            >
              <FaFileAlt className="text-xs" />
              View Resume
            </button>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white"
            >
              <FaDownload className="text-xs" />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
