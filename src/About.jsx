import { motion } from "framer-motion";
import { User, Brain, MapPin, Briefcase, GraduationCap } from "lucide-react";

// Shown as tags under the About text
const softSkills = [
  "Communication",
  "Team Collaboration",
  "Problem Solving",
  "Time Management",
  "Adaptability",
  "Critical Thinking",
  "Creativity",
];

// The "Quick Facts" card next to the About text
const quickFacts = [
  { icon: MapPin, label: "Location", value: "Mumbai, India" },
  { icon: Briefcase, label: "Experience", value: "1+ year in production" },
  { icon: GraduationCap, label: "Education", value: "B.E. Information Technology" },
];

// Glowing border + spotlight that follow the mouse (CSS variables: no re-render)
const trackGlow = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

// Shared card wrapper matching Experience.jsx's 1px mouse-following border glow
function AboutCard({ className = "", bodyClassName = "", initialX = -30, delay = 0, children }) {
  return (
    <motion.div
      onMouseMove={trackGlow}
      initial={{ opacity: 0, x: initialX }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, amount: 0.2 }}
      className={`group relative rounded-3xl p-px bg-[#1D1B18]/12 dark:bg-[#E5E3DD]/15 shadow-[0_12px_32px_-8px_rgba(29,27,24,0.08)] dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.65)] ${className}`}
    >
      {/* 1px border glow under the mouse (light & dark) */}
      <div
        className="dark:hidden absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.55), rgba(143,137,127,0.35) 35%, transparent 60%)",
        }}
      />
      <div
        className="hidden dark:block absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.95), rgba(184,178,168,0.45) 35%, transparent 60%)",
        }}
      />

      {/* Card body */}
      <div
        className={`relative h-full rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-[#FFFFFF] to-[#EAE6DF] dark:from-[#26231F] dark:to-[#1D1B18] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] overflow-hidden ${bodyClassName}`}
      >
        {/* Spotlight inside the card */}
        <div
          className="dark:hidden absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background:
              "radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.04), transparent 45%)",
          }}
        />
        <div
          className="hidden dark:block absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background:
              "radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), rgba(245,244,240,0.06), transparent 45%)",
          }}
        />
        {children}
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-24 px-4 bg-[#F5F3EF] dark:bg-[#1D1B18] overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="flex flex-col items-center text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3 mb-3">
            <User className="text-[#1D1B18] dark:text-[#E5E3DD] w-7 h-7 md:w-8 md:h-8 flex-shrink-0" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide bg-gradient-to-r from-[#8A847A] via-[#1D1B18] to-[#6E685F] dark:from-[#8F897F] dark:via-[#FFFFFF] dark:to-[#756F66] bg-clip-text text-transparent">
              About Me
            </h2>
          </div>
          <p className="text-[#1D1B18]/70 dark:text-[#B8B2A8] max-w-xl">
            A little about who I am and what drives me.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* About text + soft skills */}
          <AboutCard className="lg:col-span-2" bodyClassName="p-8 md:p-10" initialX={-30}>
            <div className="relative">
              <p className="text-lg md:text-xl text-[#1D1B18]/80 dark:text-[#E5E3DD]/85 leading-relaxed mb-5">
                Hey, I'm{" "}
                <span className="text-[#1D1B18] dark:text-[#FFFFFF] font-semibold">
                  Sk Nadeem Ahammad
                </span>{" "}
                — a Full Stack Developer and AI Enthusiast who loves crafting
                user-friendly web apps that make a difference. From frontend
                to backend, I turn complex ideas into clean, functional
                solutions.
              </p>

              <p className="text-lg md:text-xl text-[#1D1B18]/80 dark:text-[#E5E3DD]/85 leading-relaxed mb-8">
                What started as curiosity about how things work is now an
                obsession with building and learning. I'm passionate about AI,
                React, and anything that makes me think differently — I never
                stop leveling up.
              </p>

              {/* Soft skills */}
              <div className="flex items-center gap-2 mb-3">
                <Brain className="text-[#1D1B18]/75 dark:text-[#E5E3DD]" size={20} />
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#1D1B18]/65 dark:text-[#B8B2A8]">
                  Soft Skills
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 text-xs md:text-sm font-medium tracking-wide rounded-xl backdrop-blur-md bg-gradient-to-br from-white/80 via-white/50 to-white/25 dark:from-white/[0.13] dark:via-white/[0.06] dark:to-white/[0.02] border border-[#1D1B18]/12 dark:border-white/15 text-[#1D1B18]/85 dark:text-[#E5E3DD] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_-4px_rgba(29,27,24,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_16px_-4px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 hover:border-[#E05260]/50 dark:hover:border-[#E05260]/55 hover:from-[#E05260]/15 hover:via-white/60 hover:to-white/30 dark:hover:from-[#E05260]/20 dark:hover:via-white/[0.08] dark:hover:to-white/[0.03] hover:text-[#1D1B18] dark:hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(224,82,96,0.28)] transition-all duration-500 ease-out cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </AboutCard>

          {/* Quick facts */}
          <AboutCard bodyClassName="p-8" initialX={30} delay={0.1}>
            <h3 className="relative text-xl font-bold text-[#1D1B18] dark:text-[#F5F4F0] mb-6">
              Quick Facts
            </h3>

            <ul className="relative space-y-5">
              {quickFacts.map((fact) => (
                <li key={fact.label} className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-gradient-to-b from-[#FFFFFF] to-[#E6E3DC] dark:from-[#E5E3DD]/[0.16] dark:to-[#1D1B18]/70 border border-[#1D1B18]/12 dark:border-[#E5E3DD]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] flex-shrink-0">
                    <fact.icon size={20} className="text-[#1D1B18] dark:text-[#F5F4F0]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1D1B18]/55 dark:text-[#B8B2A8]">
                      {fact.label}
                    </p>
                    <p className="font-semibold text-[#1D1B18] dark:text-[#F5F4F0]">{fact.value}</p>
                  </div>
                </li>
              ))}

              {/* Availability, with a pulsing green dot */}
              <li className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex-shrink-0">
                  <span className="relative flex w-5 h-5 items-center justify-center">
                    <span className="absolute inline-flex w-3 h-3 rounded-full bg-emerald-500 opacity-60 animate-ping" />
                    <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1D1B18]/55 dark:text-[#B8B2A8]">
                    Status
                  </p>
                  <p className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Open to opportunities
                  </p>
                </div>
              </li>
            </ul>
          </AboutCard>
        </div>
      </div>
    </section>
  );
}
