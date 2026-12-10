import { useEffect, useRef } from "react";
import { motion, animate, useInView } from "framer-motion";
import { Briefcase, Calendar, ArrowUpRight, ShieldCheck, Gauge, MailCheck } from "lucide-react";
import rockSolidLogo from "./images/rock-solid-logo.png";

// To add another job, add another object to this list
const jobs = [
  {
    role: "Full Stack Developer",
    type: "Internship",
    company: "Rock Solid Solutions",
    website: "https://www.rocksolid.in/",
    period: "Aug 2025 – Nov 2026",
    logo: rockSolidLogo,
    // Headline numbers, shown as tiles that count up when scrolled into view
    // (figures from the Work Highlights record)
    stats: [
      { value: 250, suffix: "+", label: "merged changes across 16 production repos" },
      { value: 55, suffix: "s", label: "a slow database job now takes, down from 15+ min" },
      { value: 150, prefix: "~", label: "production errors fixed from Sentry and job alerts" },
      { value: 9, label: "security vulnerabilities fixed" },
    ],
    // Short one-line highlights under the tiles
    highlights: [
      { icon: ShieldCheck, text: "Closed security holes including IDOR, XSS and SQL injection, and moved hard-coded secrets out of the code." },
      { icon: Gauge, text: "Cut a crashing report job from ~7 GB to ~1 GB of memory and fixed a leak in a 111-million-row import." },
      { icon: MailCheck, text: "Built a pre-renewal reminder email for customers and moved reporting to ClickHouse." },
    ],
    tech: ["PHP", "Perl", "JavaScript", "PostgreSQL", "ClickHouse", "Sentry"],
  },
];

// A number that counts up from 0 the first time it scrolls into view
function CountUp({ value, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}0{suffix}
    </span>
  );
}

// Glowing border + spotlight that follow the mouse (CSS variables: no re-render)
const trackGlow = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-24 px-4 bg-[#F5F3EF] dark:bg-[#1D1B18] overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="flex flex-col items-center text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3 mb-3">
            <Briefcase className="text-[#1D1B18] dark:text-[#E5E3DD] w-7 h-7 md:w-8 md:h-8 flex-shrink-0" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide bg-gradient-to-r from-[#8A847A] via-[#1D1B18] to-[#6E685F] dark:from-[#8F897F] dark:via-[#FFFFFF] dark:to-[#756F66] bg-clip-text text-transparent">
              Experience
            </h2>
          </div>
          <p className="text-[#1D1B18]/70 dark:text-[#B8B2A8] max-w-xl">
            Where I've been building, shipping and fixing real production software.
          </p>
        </motion.div>

        <div className="space-y-8">
          {jobs.map((job) => (
            <motion.div
              key={job.company}
              onMouseMove={trackGlow}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.2 }}
              className="group relative rounded-3xl p-px bg-[#1D1B18]/12 dark:bg-[#E5E3DD]/15 shadow-[0_12px_32px_-8px_rgba(29,27,24,0.08)] dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.65)]"
            >
              {/* 1px border glow under the mouse (light & dark) */}
              <div
                className="dark:hidden absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.55), rgba(143,137,127,0.35) 35%, transparent 60%)",
                }}
              />
              <div
                className="hidden dark:block absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.95), rgba(184,178,168,0.45) 35%, transparent 60%)",
                }}
              />

              {/* Card body */}
              <div className="relative rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-[#FFFFFF] to-[#EAE6DF] dark:from-[#26231F] dark:to-[#1D1B18] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] p-6 md:p-8 overflow-hidden">
                {/* Spotlight inside the card */}
                <div
                  className="dark:hidden absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.04), transparent 45%)",
                  }}
                />
                <div
                  className="hidden dark:block absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(245,244,240,0.06), transparent 45%)",
                  }}
                />

                {/* Header: logo, role, company, badges */}
                <div className="relative flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 mb-8">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    {/* Soft silver glow behind the logo */}
                    <div className="absolute -inset-2 rounded-2xl bg-[#E5E3DD]/20 blur-lg" />
                    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#1D1B18]/12 dark:border-[#E5E3DD]/20 shadow-lg">
                      <img src={job.logo} alt={`${job.company} logo`} className="w-full h-full object-cover" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl md:text-3xl font-bold text-[#1D1B18] dark:text-[#F5F4F0]">
                      {job.role}
                    </h3>
                    <a
                      href={job.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-base md:text-lg font-semibold text-[#E05260] hover:text-[#E96D79] transition-colors"
                    >
                      {job.company}
                      <ArrowUpRight size={16} />
                    </a>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide backdrop-blur-md bg-gradient-to-br from-white/80 via-white/50 to-white/25 dark:from-white/[0.13] dark:via-white/[0.06] dark:to-white/[0.02] border border-[#1D1B18]/12 dark:border-white/15 text-[#1D1B18]/85 dark:text-[#E5E3DD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_-4px_rgba(29,27,24,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_16px_-4px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:border-[#E05260]/50 dark:hover:border-[#E05260]/55 hover:from-[#E05260]/15 hover:via-white/60 hover:to-white/30 dark:hover:from-[#E05260]/20 dark:hover:via-white/[0.08] dark:hover:to-white/[0.03] hover:text-[#1D1B18] dark:hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(224,82,96,0.28)] transition-all duration-500 ease-out cursor-default">
                      <Calendar size={13} /> {job.period}
                    </span>
                    <span className="inline-flex items-center px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide backdrop-blur-md bg-gradient-to-br from-[#E05260]/20 via-[#E05260]/10 to-white/15 dark:from-[#E05260]/30 dark:via-[#E05260]/15 dark:to-white/[0.03] border border-[#E05260]/35 text-[#C93F4D] dark:text-[#F4959E] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_4px_14px_-4px_rgba(224,82,96,0.2)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_16px_-4px_rgba(224,82,96,0.25)] hover:-translate-y-0.5 hover:border-[#E05260]/60 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(224,82,96,0.35)] transition-all duration-500 ease-out cursor-default">
                      {job.type}
                    </span>
                  </div>
                </div>

                {/* Stat tiles */}
                <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-7">
                  {job.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="p-4 md:p-5 rounded-2xl bg-[#F5F3EF] dark:bg-[#1D1B18]/75 border border-[#1D1B18]/10 dark:border-[#E5E3DD]/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                    >
                      <div className="text-3xl md:text-4xl font-black tracking-tight bg-gradient-to-r from-[#8A847A] via-[#1D1B18] to-[#6E685F] dark:from-[#B8B2A8] dark:via-[#FFFFFF] dark:to-[#9E988E] bg-clip-text text-transparent mb-2">
                        <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                      </div>
                      <p className="text-xs md:text-sm leading-snug text-[#1D1B18]/70 dark:text-[#B8B2A8]">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* One-line highlights */}
                <ul className="relative space-y-3 mb-6">
                  {job.highlights.map((item) => (
                    <li
                      key={item.text}
                      className="flex items-start gap-3 text-sm md:text-base text-[#1D1B18]/80 dark:text-[#E5E3DD]/90"
                    >
                      <span className="p-1.5 rounded-lg bg-gradient-to-b from-[#FFFFFF] to-[#E6E3DC] dark:from-[#E5E3DD]/[0.16] dark:to-[#1D1B18]/70 border border-[#1D1B18]/12 dark:border-[#E5E3DD]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] flex-shrink-0">
                        <item.icon size={16} className="text-[#1D1B18] dark:text-[#F5F4F0]" />
                      </span>
                      <span className="pt-0.5">{item.text}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech used (frosted glassmorphism tiles) */}
                <div className="relative flex flex-wrap gap-2.5 pt-6 border-t border-[#1D1B18]/10 dark:border-[#E5E3DD]/15">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3.5 py-1.5 text-xs font-medium tracking-wide rounded-xl backdrop-blur-md bg-gradient-to-br from-white/80 via-white/50 to-white/25 dark:from-white/[0.13] dark:via-white/[0.06] dark:to-white/[0.02] border border-[#1D1B18]/12 dark:border-white/15 text-[#1D1B18]/85 dark:text-[#E5E3DD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_-4px_rgba(29,27,24,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_16px_-4px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:border-[#E05260]/50 dark:hover:border-[#E05260]/55 hover:from-[#E05260]/15 hover:via-white/60 hover:to-white/30 dark:hover:from-[#E05260]/20 dark:hover:via-white/[0.08] dark:hover:to-white/[0.03] hover:text-[#1D1B18] dark:hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(224,82,96,0.28)] transition-all duration-500 ease-out cursor-default"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
