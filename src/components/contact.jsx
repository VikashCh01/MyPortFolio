import { useState } from "react";
import {
  FaPaperPlane,
  FaUser,
  FaEnvelope,
  FaComment,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaLinkedin,
  FaGitlab,
  FaCopy,
  FaCheck,
} from "react-icons/fa";
import Reveal from "./Reveal";
import { PROFILE } from "../data/portfolioData";

const WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbzdSPS-mA1FyGHEon-qeCoAUsJkZl6EXIwvJxE1LXC4n7GhF2Oo2xwBmnrdbJzANb3V/exec";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [copiedField, setCopiedField] = useState("");

  const copyValue = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(""), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      await fetch(WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        mode: "no-cors",
      });

      setStatus({
        type: "success",
        text: "Message sent successfully! I'll get back to you soon.",
      });
      setFormData({ fullName: "", email: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        text: "Could not send message right now. Please reach out via email or phone.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="CONTACTS"
      className="max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-16 py-8 md:py-12 scroll-mt-24"
    >
      <Reveal>
        <div className="text-center mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            05. Get In Touch
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white mt-2">
            Let&apos;s Work <span className="text-cyan-400">Together</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base mt-3">
            Have a full-stack project, ERP/CRM requirement, or software engineering role in mind?
            Reach out directly or send a message below.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Contact Info */}
        <Reveal delay={100} className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-slate-900/65 border border-slate-800/90 p-6 backdrop-blur-xl space-y-4">
            <h3 className="text-lg font-bold text-white mb-2">
              Direct Contact
            </h3>

            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-emerald-500/40 transition-colors group">
              <a href={PROFILE.phoneHref} className="flex items-center gap-4 min-w-0">
                <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                  <FaPhoneAlt />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Phone</p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-emerald-300 transition-colors">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => copyValue("phone", PROFILE.phone)}
                aria-label="Copy phone number"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-300 hover:border-emerald-500/40 transition-colors shrink-0"
              >
                {copiedField === "phone" ? <FaCheck className="text-emerald-400 text-xs" /> : <FaCopy className="text-xs" />}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-cyan-500/40 transition-colors group">
              <a href={PROFILE.emailHref} className="flex items-center gap-4 min-w-0">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
                  <FaEnvelope />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Email</p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:text-cyan-300 transition-colors break-all">
                    {PROFILE.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => copyValue("email", PROFILE.email)}
                aria-label="Copy email address"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors shrink-0"
              >
                {copiedField === "email" ? <FaCheck className="text-emerald-400 text-xs" /> : <FaCopy className="text-xs" />}
              </button>
            </div>

            <div className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className="text-xs text-slate-400">Location</p>
                <p className="text-sm sm:text-base font-medium text-white">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
              <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                <FaClock />
              </div>
              <div>
                <p className="text-xs text-slate-400">Response Time</p>
                <p className="text-sm sm:text-base font-medium text-white">
                  Within 24 hours
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm font-medium text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
              >
                <FaLinkedin /> LinkedIn
              </a>
              <a
                href={PROFILE.gitlab}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm font-medium text-slate-300 hover:text-orange-300 hover:border-orange-500/40 transition-colors"
              >
                <FaGitlab /> GitLab
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right Contact Form */}
        <Reveal delay={160} className="lg:col-span-7">
          <div className="rounded-2xl bg-slate-900/65 border border-slate-800/90 p-6 sm:p-8 backdrop-blur-xl shadow-xl">
            {status.text && (
              <div
                className={`p-4 rounded-xl mb-6 text-sm font-medium border ${
                  status.type === "success"
                    ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                    : "bg-rose-500/10 text-rose-300 border-rose-500/30"
                }`}
              >
                {status.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2"
                >
                  <FaUser className="text-cyan-400 text-xs" />
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2"
                >
                  <FaEnvelope className="text-cyan-400 text-xs" />
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2"
                >
                  <FaComment className="text-cyan-400 text-xs" />
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  rows="4"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3.5 px-6 rounded-xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all duration-300 ${
                  isSubmitting
                    ? "bg-slate-700 text-slate-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
