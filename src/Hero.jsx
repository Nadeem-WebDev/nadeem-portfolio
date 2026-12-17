import { motion } from "framer-motion";
import { Sparkles, Mail, Rocket, FileText } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from "react-icons/fa";
import TextType from "./TextType.jsx";

const RESUME_URL = "https://drive.google.com/file/d/10XHY-_dwLWcUx6HdFuH8gSjK-fEAgHBJ";

// Titles the hero cycles through with the typing effect
const heroTitles = [
  "Full Stack Web Developer",
  "Software Engineer",
  "React & Node.js Developer",
  "PostgreSQL & Backend Enthusiast",
];

const socials = [
  { href: "mailto:nadeem786shaikh92@gmail.com", label: "Email", icon: FaEnvelope },
  { href: "https://github.com/Nadeem-WebDev", label: "GitHub", icon: FaGithub },
  { href: "https://www.linkedin.com/in/nadeem-shaikh-1035a4345/", label: "LinkedIn", icon: FaLinkedin },
  { href: "https://www.instagram.com/nadeem_7_shaikh/", label: "Instagram", icon: FaInstagram },
];

// Moves the hexagon glow to follow the mouse.
// CSS variables avoid re-rendering React on every mouse move.
const trackHexGlow = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--hex-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--hex-y", `${e.clientY - rect.top}px`);
};

// Each block fades up a little after the previous one
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut", delay },
});

const glassButton =
  "inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm md:text-base font-semibold text-[#1D1B18] dark:text-[#F5F4F0] bg-gradient-to-b from-[#FFFFFF]/95 to-[#E6E3DC]/85 dark:from-[#E5E3DD]/[0.18] dark:to-[#1D1B18]/70 border border-[#1D1B18]/12 dark:border-[#E5E3DD]/25 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_14px_-4px_rgba(29,27,24,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_16px_-4px_rgba(0,0,0,0.65)] hover:border-[#E05260]/70 dark:hover:border-[#E05260]/70 hover:-translate-y-0.5 active:scale-95 transition-all duration-300";

export default function Hero() {
  return (
    <section
      id="home"
      onMouseMove={trackHexGlow}
      className="group relative min-h-[calc(100vh-3rem)] md:min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-[#F5F3EF] dark:bg-[#1D1B18] overflow-hidden"
    >
      {/* Subtle glowy silver corner wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#B8B2A8]/30 dark:from-[#E5E3DD]/[0.07] via-[#F5F3EF] dark:via-[#1D1B18] to-[#F5F3EF] dark:to-[#1D1B18]" />

      {/* Hexagon grid background */}
      <div className="absolute inset-0 hex-grid pointer-events-none" />
      {/* Hexagons near the mouse light up glowy silver (mouse only: hover never fires on touch) */}
      <div className="absolute inset-0 hex-grid-glow pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] items-center gap-12 lg:gap-16">
        {/* Text */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <motion.div {...fadeUp(0)} className="mb-5 flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-medium bg-gradient-to-b from-[#FFFFFF]/95 to-[#E6E3DC]/85 dark:from-[#F5F4F0]/[0.15] dark:to-[#1D1B18]/65 border border-[#1D1B18]/12 dark:border-[#E5E3DD]/22 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-md text-[#1D1B18] dark:text-[#E5E3DD]">
              <span className="w-2 h-2 rounded-full bg-[#1D1B18] dark:bg-[#F5F4F0] shadow-[0_0_8px_rgba(245,244,240,0.7)]" aria-hidden="true" />
              Mumbai · Full Stack Developer
            </span>
          </motion.div>

          {/* Name: fades up, with a light sweeping across glowy silver text (see .name-shine in index.css) */}
          <motion.h1
            {...fadeUp(0.1)}
            className="name-shine text-4xl sm:text-5xl xl:text-[3.25rem] font-extrabold leading-tight mb-4 lg:inline-block lg:whitespace-nowrap"
          >
            Sk Nadeem Ahammad
          </motion.h1>

          {/* min-h keeps the layout steady while the text is typed and erased */}
          <motion.p
            {...fadeUp(0.2)}
            className="text-xl md:text-2xl font-semibold text-[#1D1B18]/90 dark:text-[#F5F4F0] mb-5 min-h-[1.75rem] md:min-h-[2rem]"
          >
            <TextType texts={heroTitles} />
          </motion.p>

          <motion.p
            {...fadeUp(0.3)}
            className="text-base md:text-lg leading-relaxed text-[#1D1B18]/75 dark:text-[#B8B2A8] max-w-xl mx-auto lg:mx-0 mb-8"
          >
            I turn ideas into responsive, interactive web experiences{" "}
            <Sparkles size={16} className="inline-block align-[-2px] text-[#5E5A53] dark:text-[#E5E3DD]" />,
            building full-stack apps that solve real-world problems while
            exploring Python, Node.js, React and AI.
          </motion.p>

          {/* Buttons (#E05260 tertiary accent reserved for buttons) */}
          <motion.div {...fadeUp(0.4)} className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm md:text-base font-semibold text-white bg-[#E05260] hover:bg-[#E96D79] shadow-lg shadow-[#E05260]/30 hover:shadow-[#E05260]/45 hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
            >
              <Mail size={18} /> Contact Me
            </a>
            <a href="#projects" className={glassButton}>
              <Rocket size={18} /> View Work
            </a>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={glassButton}>
              <FileText size={18} /> Resume
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div {...fadeUp(0.5)} className="flex justify-center lg:justify-start gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="w-11 h-11 flex items-center justify-center rounded-xl bg-gradient-to-b from-[#FFFFFF]/95 to-[#E6E3DC]/85 dark:from-[#E5E3DD]/[0.15] dark:to-[#1D1B18]/65 border border-[#1D1B18]/12 dark:border-[#E5E3DD]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-md text-[#1D1B18]/75 dark:text-[#E5E3DD] hover:text-white hover:border-transparent hover:bg-none hover:bg-[#E05260] hover:-translate-y-1 hover:shadow-lg hover:shadow-[#E05260]/30 transition-all duration-300"
              >
                <social.icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Photo with a rotating glowy silver ring */}
        <motion.div
          className="order-1 lg:order-2 flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="relative w-52 h-52 sm:w-60 sm:h-60 lg:w-80 lg:h-80">
            {/* Rotating luminous silver ring */}
            <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#FFFFFF,#E5E3DD_25%,rgba(184,178,168,0.28)_50%,transparent_75%,#FFFFFF)] shadow-[0_0_24px_rgba(229,227,221,0.22)] animate-[spin_8s_linear_infinite] motion-reduce:animate-none" />
            {/* Gap between ring and photo */}
            <div className="absolute inset-[4px] rounded-full bg-[#F5F3EF] dark:bg-[#1D1B18]" />
            {/* Photo: shows the full width of the picture, from just above the hair
                down to the chest.
                To reframe: change the second number in object-[center_26%]
                (lower = more space above the head, higher = more of the shirt). */}
            <div className="absolute inset-[10px] rounded-full overflow-hidden">
              <img
                src="/pfp.jpg"
                alt="Sk Nadeem Ahammad"
                className="w-full h-full object-cover object-[center_26%] hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-xs font-medium text-[#1D1B18]/60 dark:text-[#B8B2A8] hover:text-[#1D1B18] dark:hover:text-[#F5F4F0] transition-colors"
      >
        <span className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-2">
          <span className="w-1 h-2 rounded-full bg-current animate-bounce motion-reduce:animate-none" />
        </span>
        Scroll
      </a>
    </section>
  );
}
