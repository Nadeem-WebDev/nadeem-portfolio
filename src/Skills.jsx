import { motion } from "framer-motion";
import { Cpu, Laptop, Globe, Database, Wrench } from "lucide-react";

// Builds a devicon SVG URL, e.g. devicon("react/react-original")
const devicon = (path) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}.svg`;

// `logoClass` fixes logos that are hard to see in one of the themes
// (e.g. the black GitHub logo on a dark background)
const skillGroups = [
  {
    title: "Languages",
    icon: Laptop,
    gradient: "from-pink-500 to-purple-500",
    // Colour used for the frosted ambient tint, tile glow and border on hover
    glow: "rgba(236,72,153,0.35)",
    ambientGlow: "rgba(236,72,153,0.22)",
    hoverBorder: "hover:border-pink-500/50",
    hoverShadow: "hover:shadow-pink-500/20",
    skills: [
      { name: "JavaScript", icon: devicon("javascript/javascript-original") },
      { name: "PHP", icon: devicon("php/php-original") },
      { name: "Python", icon: devicon("python/python-original") },
      { name: "SQL", icon: devicon("azuresqldatabase/azuresqldatabase-original") },
      { name: "C", icon: devicon("c/c-original") },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    gradient: "from-emerald-400 to-green-500",
    glow: "rgba(16,185,129,0.35)",
    ambientGlow: "rgba(16,185,129,0.22)",
    hoverBorder: "hover:border-emerald-500/50",
    hoverShadow: "hover:shadow-emerald-500/20",
    skills: [
      { name: "PostgreSQL", icon: devicon("postgresql/postgresql-original") },
      { name: "MySQL", icon: devicon("mysql/mysql-original"), logoClass: "dark:brightness-[1.8]" },
      { name: "MongoDB", icon: devicon("mongodb/mongodb-original") },
      { name: "SQLite", icon: devicon("sqlite/sqlite-original") },
      // Bright yellow logo: darken it a little on the light background
      { name: "ClickHouse", icon: devicon("clickhouse/clickhouse-original"), logoClass: "brightness-[0.8] dark:brightness-100" },
    ],
  },
  {
    title: "Web Technologies",
    icon: Globe,
    gradient: "from-blue-500 to-teal-400",
    glow: "rgba(59,130,246,0.35)",
    ambientGlow: "rgba(59,130,246,0.22)",
    hoverBorder: "hover:border-blue-500/50",
    hoverShadow: "hover:shadow-blue-500/20",
    skills: [
      // Frontend
      { name: "React.js", icon: devicon("react/react-original") },
      { name: "HTML5", icon: devicon("html5/html5-original") },
      { name: "CSS3", icon: devicon("css3/css3-original") },
      { name: "Tailwind CSS", icon: devicon("tailwindcss/tailwindcss-original") },
      // Backend
      { name: "Node.js", icon: devicon("nodejs/nodejs-original") },
      { name: "Express.js", icon: devicon("express/express-original"), logoClass: "dark:invert" },
      { name: "REST APIs", icon: "https://media.lordicon.com/icons/wired/gradient/1330-rest-api.svg" },
      { name: "JWT", icon: devicon("jwt/jwt-original") },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    gradient: "from-amber-400 to-pink-500",
    glow: "rgba(245,158,11,0.35)",
    ambientGlow: "rgba(245,158,11,0.22)",
    hoverBorder: "hover:border-amber-500/50",
    hoverShadow: "hover:shadow-amber-500/20",
    skills: [
      { name: "Git", icon: devicon("git/git-original") },
      { name: "GitHub", icon: devicon("github/github-original"), logoClass: "dark:invert" },
      { name: "GitLab", icon: devicon("gitlab/gitlab-original") },
      { name: "Linux", icon: devicon("linux/linux-original") },
      { name: "Sentry", icon: devicon("sentry/sentry-original"), logoClass: "dark:brightness-[2.5]" },
      { name: "Postman", icon: devicon("postman/postman-original") },
      { name: "VS Code", icon: devicon("vscode/vscode-original") },
    ],
  },
];

// Fades the card's top accent line out towards both ends
const fadeEnds = {
  maskImage: "linear-gradient(to right, transparent, black 25%, black 75%, transparent)",
  WebkitMaskImage: "linear-gradient(to right, transparent, black 25%, black 75%, transparent)",
};

// Tiles inside a card fade in one after another
const tileList = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
};
const tileItem = {
  hidden: { opacity: 0, y: 12, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

const trackGlow = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-20 md:py-24 px-4 md:px-6 bg-[#F5F3EF] dark:bg-[#1D1B18] overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="flex flex-col items-center text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3 mb-3">
            <Cpu className="text-[#1D1B18] dark:text-[#E5E3DD] w-7 h-7 md:w-8 md:h-8 flex-shrink-0" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide bg-gradient-to-r from-[#8A847A] via-[#1D1B18] to-[#6E685F] dark:from-[#8F897F] dark:via-[#FFFFFF] dark:to-[#756F66] bg-clip-text text-transparent">
              Skills
            </h2>
          </div>
          <p className="text-[#1D1B18]/70 dark:text-[#B8B2A8] max-w-xl">
            The technologies and tools I use to build modern, full-stack web
            applications.
          </p>
        </motion.div>

        {/* Category cards (frosted glassmorphism preserving each category's unique colours) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              onMouseMove={trackGlow}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              viewport={{ once: true, amount: 0.2 }}
              className="group/card relative isolate rounded-3xl p-px bg-[#1D1B18]/12 dark:bg-white/15 shadow-[0_12px_32px_-8px_rgba(29,27,24,0.08)] dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.65)]"
            >
              {/* Soft ambient category glow behind the frosted glass so backdrop-blur refracts colour */}
              <div
                aria-hidden="true"
                className={`-z-10 pointer-events-none absolute -top-6 -left-6 w-44 h-44 rounded-full bg-gradient-to-br ${group.gradient} opacity-[0.14] dark:opacity-[0.18] blur-3xl`}
              />

              {/* 1px border glow under the mouse (light & dark) */}
              <div
                className="dark:hidden absolute inset-0 rounded-3xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.55), rgba(143,137,127,0.35) 35%, transparent 60%)",
                }}
              />
              <div
                className="hidden dark:block absolute inset-0 rounded-3xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.95), rgba(184,178,168,0.45) 35%, transparent 60%)",
                }}
              />

              {/* Frosted glass card body */}
              <div className="relative h-full p-6 rounded-[calc(1.5rem-1px)] backdrop-blur-xl bg-gradient-to-br from-white/75 via-white/50 to-white/25 dark:from-white/[0.10] dark:via-white/[0.045] dark:to-white/[0.015] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] overflow-hidden">
                {/* Subtle category-tinted corner sheen inside the glass */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-75"
                  style={{
                    background: `radial-gradient(280px circle at 12% 10%, ${group.ambientGlow}, transparent 65%)`,
                  }}
                />

                {/* Gradient line along the top edge that fades out at both ends,
                    with a soft blurred glow of the same colours underneath */}
                <div className="absolute top-0 inset-x-0 h-6 pointer-events-none" style={fadeEnds}>
                  <div className={`absolute top-0 inset-x-0 h-px bg-gradient-to-r ${group.gradient}`} />
                  <div className={`absolute top-0 inset-x-12 h-4 bg-gradient-to-r ${group.gradient} opacity-15 dark:opacity-25 blur-lg`} />
                </div>

                {/* Card header */}
                <div className="relative flex items-center gap-3 mb-6">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br ${group.gradient} shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_18px_-4px_rgba(0,0,0,0.35)]`}>
                    <group.icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1D1B18] dark:text-[#F5F3EF]">
                    {group.title}
                  </h3>
                </div>

                {/* Frosted glass skill tiles */}
                <motion.div
                  className="relative grid grid-cols-3 sm:grid-cols-5 gap-3"
                  variants={tileList}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  {group.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      variants={tileItem}
                      // The lift is done by framer-motion (not a Tailwind class) because
                      // framer-motion controls this element's transform for the entrance animation
                      whileHover={{ y: -4 }}
                      className={`group relative flex flex-col items-center justify-center gap-2 p-3 rounded-2xl backdrop-blur-md bg-gradient-to-br from-white/80 via-white/50 to-white/25 dark:from-white/[0.12] dark:via-white/[0.05] dark:to-white/[0.02] border border-[#1D1B18]/12 dark:border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_12px_-4px_rgba(29,27,24,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_16px_-4px_rgba(0,0,0,0.45)] ${group.hoverBorder} ${group.hoverShadow} hover:shadow-lg transition-[box-shadow,border-color] duration-300 overflow-hidden`}
                    >
                      {/* Glow in the category colour, shown on hover */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{ background: `radial-gradient(circle at 50% 30%, ${group.glow}, transparent 70%)` }}
                      />
                      <img
                        src={skill.icon}
                        alt=""
                        loading="lazy"
                        className={`relative w-9 h-9 object-contain group-hover:scale-110 transition-transform duration-300 ${skill.logoClass || ""}`}
                      />
                      <span className="relative text-xs font-medium text-center leading-tight text-[#1D1B18]/80 dark:text-[#E5E3DD]/90 group-hover:text-[#1D1B18] dark:group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
