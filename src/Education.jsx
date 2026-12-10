import { motion } from "framer-motion";
import { GraduationCap, School, BookOpen, Calendar, Building2 } from "lucide-react";

// Most recent first. `percent` (0–100) is how full the score ring is drawn.
const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Information Technology",
    level: "Degree",
    institution: "Theem College of Engineering",
    period: "2021 – 2025",
    scoreLabel: "CGPA",
    score: "7.75",
    scoreMax: "/10",
    percent: 77.5,
    icon: GraduationCap,
  },
  {
    degree: "Higher Secondary Certificate",
    field: "HSC",
    level: "Higher Secondary",
    institution: "Thakur College of Science & Commerce",
    period: "2021",
    scoreLabel: "Score",
    score: "81.67",
    scoreMax: "%",
    percent: 81.67,
    icon: School,
  },
  {
    degree: "Secondary School Certificate",
    field: "SSC",
    level: "Secondary",
    institution: "S.S. Patna High School",
    period: "2019",
    scoreLabel: "Score",
    score: "79.86",
    scoreMax: "%",
    percent: 79.86,
    icon: BookOpen,
  },
];

const trackGlow = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

// Circular progress ring that fills up when it scrolls into view
function ScoreRing({ percent, score, scoreMax, label, id }) {
  const radius = 30;
  return (
    <div className="relative w-20 h-20 flex-shrink-0">
      <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E05260" />
            <stop offset="55%" stopColor="#EB7A85" />
            <stop offset="100%" stopColor="#B8B2A8" />
          </linearGradient>
        </defs>
        {/* Background track */}
        <circle
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          strokeWidth="6"
          className="stroke-[#1D1B18]/10 dark:stroke-[#E5E3DD]/12"
        />
        {/* Filled part */}
        <motion.circle
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          stroke={`url(#${id})`}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: percent / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-[15px] font-black text-[#1D1B18] dark:text-[#F5F3EF]">
          {score}
          <span className="text-[10px] font-semibold text-[#6E685F] dark:text-[#B8B2A8]">{scoreMax}</span>
        </span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-[#6E685F] dark:text-[#8F897F]">
          {label}
        </span>
      </div>
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative py-20 md:py-24 px-4 bg-[#F5F3EF] dark:bg-[#1D1B18] overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="flex flex-col items-center text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3 mb-3">
            <GraduationCap className="text-[#1D1B18] dark:text-[#E5E3DD] w-7 h-7 md:w-8 md:h-8 flex-shrink-0" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide bg-gradient-to-r from-[#8A847A] via-[#1D1B18] to-[#6E685F] dark:from-[#8F897F] dark:via-[#FFFFFF] dark:to-[#756F66] bg-clip-text text-transparent">
              Education
            </h2>
          </div>
          <p className="text-[#1D1B18]/70 dark:text-[#B8B2A8] max-w-xl">
            The academic foundation behind what I build today.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Metallic silver line that draws itself downward */}
          <motion.div
            className="absolute left-6 md:left-7 top-2 bottom-2 w-0.5 origin-top rounded-full bg-gradient-to-b from-[#6E685F] via-[#B8B2A8] to-transparent dark:from-[#E5E3DD] dark:via-[#8F897F] dark:to-transparent"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                className="relative flex gap-5 md:gap-7"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                {/* Timeline node with the level icon */}
                <div className="relative z-10 flex-shrink-0 self-start">
                  <div className="absolute -inset-1.5 rounded-2xl bg-[#1D1B18]/10 dark:bg-[#E5E3DD]/20 opacity-40 blur-md" />
                  <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-b from-[#FFFFFF] to-[#EAE6DF] dark:from-[#2F2C27] dark:to-[#1D1B18] border border-[#1D1B18]/15 dark:border-[#E5E3DD]/20 flex items-center justify-center shadow-lg ring-4 ring-[#F5F3EF] dark:ring-[#1D1B18]">
                    <edu.icon className="text-[#1D1B18] dark:text-[#E5E3DD] w-6 h-6 md:w-7 md:h-7" />
                  </div>
                </div>

                {/* Card */}
                <div
                  onMouseMove={trackGlow}
                  className="group relative flex-1 min-w-0 rounded-3xl p-px bg-[#1D1B18]/12 dark:bg-[#E5E3DD]/15 shadow-[0_12px_32px_-8px_rgba(29,27,24,0.08)] dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.65)] hover:-translate-y-1 transition-transform duration-300"
                >
                  {/* 1px border glow under the mouse (light & dark) */}
                  <div
                    className="dark:hidden absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.55), rgba(143,137,127,0.35) 35%, transparent 60%)",
                    }}
                  />
                  <div
                    className="hidden dark:block absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.95), rgba(184,178,168,0.45) 35%, transparent 60%)",
                    }}
                  />

                  <div className="relative rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-[#FFFFFF] to-[#EAE6DF] dark:from-[#26231F] dark:to-[#1D1B18] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] p-5 md:p-6 overflow-hidden">
                    {/* Spotlight inside the card */}
                    <div
                      className="dark:hidden absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.04), transparent 45%)",
                      }}
                    />
                    <div
                      className="hidden dark:block absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgba(245,244,240,0.06), transparent 45%)",
                      }}
                    />

                    <div className="relative z-10 flex items-start gap-4">
                      <div className="flex-1 min-w-0">
                        {/* Badges (frosted glassmorphism tiles) */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide backdrop-blur-md bg-gradient-to-br from-white/80 via-white/50 to-white/25 dark:from-white/[0.13] dark:via-white/[0.06] dark:to-white/[0.02] border border-[#1D1B18]/12 dark:border-white/15 text-[#1D1B18]/85 dark:text-[#E5E3DD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_-4px_rgba(29,27,24,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_16px_-4px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:border-[#E05260]/50 dark:hover:border-[#E05260]/55 hover:from-[#E05260]/15 hover:via-white/60 hover:to-white/30 dark:hover:from-[#E05260]/20 dark:hover:via-white/[0.08] dark:hover:to-white/[0.03] hover:text-[#1D1B18] dark:hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(224,82,96,0.28)] transition-all duration-500 ease-out cursor-default">
                            <Calendar size={12} /> {edu.period}
                          </span>
                          <span className="inline-flex items-center px-3.5 py-1.5 rounded-xl text-xs font-semibold tracking-wide backdrop-blur-md bg-gradient-to-br from-[#E05260]/20 via-[#E05260]/10 to-white/15 dark:from-[#E05260]/30 dark:via-[#E05260]/15 dark:to-white/[0.03] border border-[#E05260]/35 text-[#C93F4D] dark:text-[#F4959E] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_4px_14px_-4px_rgba(224,82,96,0.2)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_16px_-4px_rgba(224,82,96,0.25)] hover:-translate-y-0.5 hover:border-[#E05260]/60 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(224,82,96,0.35)] transition-all duration-500 ease-out cursor-default">
                            {edu.level}
                          </span>
                        </div>

                        <h3 className="text-lg md:text-xl font-bold text-[#1D1B18] dark:text-[#F5F3EF] leading-snug">
                          {edu.degree}
                          <span className="text-[#E05260]"> · {edu.field}</span>
                        </h3>
                        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#1D1B18]/70 dark:text-[#B8B2A8]">
                          <Building2 size={14} className="flex-shrink-0" />
                          {edu.institution}
                        </p>
                      </div>

                      <ScoreRing
                        id={`edu-ring-${index}`}
                        percent={edu.percent}
                        score={edu.score}
                        scoreMax={edu.scoreMax}
                        label={edu.scoreLabel}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
