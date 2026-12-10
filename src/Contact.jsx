import { useRef, useEffect, useState } from 'react';
import {
  Send, Mail, Linkedin, Github, Instagram, Loader2, CheckCircle2, AlertCircle,
  Copy, Check, ArrowUpRight, User, AtSign, Tag, MessageSquare,
} from 'lucide-react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const EMAIL = 'nadeem786shaikh92@gmail.com';
const MESSAGE_MAX = 1000;

// Contact tiles in the info card (the email tile is first and gets a copy button)
const contactLinks = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail, gradient: 'from-blue-500 to-purple-500' },
  { label: 'LinkedIn', value: 'Nadeem-Shaikh', href: 'https://www.linkedin.com/in/nadeem-shaikh-1035a4345/', icon: Linkedin, gradient: 'from-sky-500 to-blue-600' },
  { label: 'GitHub', value: 'Nadeem-WebDev', href: 'https://github.com/Nadeem-WebDev', icon: Github, gradient: 'from-slate-600 to-slate-900' },
  { label: 'Instagram', value: 'nadeem_7_shaikh', href: 'https://www.instagram.com/nadeem_7_shaikh/', icon: Instagram, gradient: 'from-pink-500 to-orange-400' },
];

// Shared input styling: icon space on the left, #E05260 ring while typing
const inputClass =
  'w-full pl-11 pr-4 py-3 rounded-xl bg-[#F5F3EF] dark:bg-[#1D1B18]/80 border border-[#1D1B18]/12 dark:border-[#E5E3DD]/15 text-[#1D1B18] dark:text-[#F5F3EF] placeholder:text-[#6E685F]/70 dark:placeholder:text-[#8F897F] outline-none focus:border-[#E05260] focus:ring-4 focus:ring-[#E05260]/15 transition-[border-color,box-shadow] duration-200';

// A labelled form field with an icon inside the input
function Field({ label, icon, children }) {
  const FieldIcon = icon;
  return (
    <label className="block">
      <span className="block mb-1.5 text-sm font-medium text-[#1D1B18]/80 dark:text-[#E5E3DD]">{label}</span>
      <span className="relative block">
        <FieldIcon size={18} className="absolute left-4 top-3.5 text-[#6E685F] dark:text-[#8F897F] pointer-events-none" />
        {children}
      </span>
    </label>
  );
}

// Border glow + spotlight follow the mouse (CSS variables: no re-render)
const trackGlow = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};

const Contact = () => {
  const form = useRef(null);
  // 'idle' | 'sending' | 'success' | 'error' – controls what the button shows
  const [status, setStatus] = useState('idle');
  const [messageLength, setMessageLength] = useState(0);
  const [copied, setCopied] = useState(false);

  // Initialize EmailJS with the public key once
  useEffect(() => {
    emailjs.init(publicKey);
  }, []);

  // After a success or error, go back to the normal button after a few seconds
  useEffect(() => {
    if (status !== 'success' && status !== 'error') return;
    const timer = setTimeout(() => setStatus('idle'), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  // "Copied!" goes back to the copy icon after 2 seconds
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Clipboard not available (old browser / insecure page) – the mailto link still works
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.current && status !== 'sending') {
      setStatus('sending');
      const formElements = form.current.elements;

      // These names must match the {{variables}} in the EmailJS template
      // (see email-templates/contact-notification.html)
      const formData = {
        subject: formElements.subject.value,
        from_name: formElements.name.value,
        from_email: formElements.email.value,
        message: formElements.message.value,
      };

      emailjs
        .send(serviceID, templateID, formData, publicKey)
        .then(() => {
          setStatus('success');
          form.current?.reset();
          setMessageLength(0);
        })
        .catch((error) => {
          console.error("Email sending error:", error);
          setStatus('error');
        });
    }
  };

  return (
    <section id="contact" className="relative py-20 md:py-24 px-4 bg-[#F5F3EF] dark:bg-[#1D1B18] overflow-hidden">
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
            <Send className="text-[#1D1B18] dark:text-[#E5E3DD] w-7 h-7 md:w-8 md:h-8 flex-shrink-0" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-wide bg-gradient-to-r from-[#8A847A] via-[#1D1B18] to-[#6E685F] dark:from-[#8F897F] dark:via-[#FFFFFF] dark:to-[#756F66] bg-clip-text text-transparent">
              Get in Touch
            </h2>
          </div>
          <p className="text-[#1D1B18]/70 dark:text-[#B8B2A8] max-w-xl">
            Have a project, a role or just a question? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Info card */}
          <motion.div
            onMouseMove={trackGlow}
            className="lg:col-span-2 group/info relative rounded-3xl p-px bg-[#1D1B18]/12 dark:bg-[#E5E3DD]/15 shadow-[0_12px_32px_-8px_rgba(29,27,24,0.08)] dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.65)]"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* 1px border glow under the mouse (light & dark) */}
            <div
              className="dark:hidden absolute inset-0 rounded-3xl opacity-0 group-hover/info:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.55), rgba(143,137,127,0.35) 35%, transparent 60%)',
              }}
            />
            <div
              className="hidden dark:block absolute inset-0 rounded-3xl opacity-0 group-hover/info:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.95), rgba(184,178,168,0.45) 35%, transparent 60%)',
              }}
            />

            <div className="relative h-full rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-[#FFFFFF] to-[#EAE6DF] dark:from-[#26231F] dark:to-[#1D1B18] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] p-7 md:p-8 overflow-hidden">
              <div
                className="dark:hidden absolute inset-0 opacity-0 group-hover/info:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(450px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.04), transparent 45%)',
                }}
              />
              <div
                className="hidden dark:block absolute inset-0 opacity-0 group-hover/info:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(450px circle at var(--mx, 50%) var(--my, 50%), rgba(245,244,240,0.06), transparent 45%)',
                }}
              />

              <h3 className="relative text-2xl font-bold text-[#1D1B18] dark:text-[#F5F3EF] mb-3">
                Let's build something together
              </h3>
              <p className="relative text-[#1D1B18]/70 dark:text-[#B8B2A8] leading-relaxed mb-8">
                I'm always open to new collaborations, freelance work and full-time
                roles. Drop a message anytime.
              </p>

              {/* Contact tiles */}
              <ul className="relative space-y-3">
                {contactLinks.map((item) => {
                  const isEmail = item.label === 'Email';
                  return (
                    <li
                      key={item.label}
                      className="group flex items-center gap-3 p-3 rounded-2xl bg-[#F5F3EF] dark:bg-[#1D1B18]/80 border border-[#1D1B18]/12 dark:border-[#E5E3DD]/15 hover:border-[#E05260]/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#E05260]/10 transition-all duration-300"
                    >
                      <a
                        href={item.href}
                        target={isEmail ? undefined : '_blank'}
                        rel={isEmail ? undefined : 'noopener noreferrer'}
                        className="flex flex-1 min-w-0 items-center gap-3"
                      >
                        <span className={`p-2.5 rounded-xl bg-gradient-to-br ${item.gradient} shadow-md flex-shrink-0`}>
                          <item.icon size={18} className="text-white" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold uppercase tracking-wider text-[#6E685F] dark:text-[#8F897F]">
                            {item.label}
                          </span>
                          {/* The email may wrap (only right after the "@") instead of being cut off */}
                          <span className={`block font-medium text-[#1D1B18] dark:text-[#F5F3EF] group-hover:text-[#E05260] transition-colors ${isEmail ? 'text-sm sm:text-base' : 'truncate'}`}>
                            {isEmail ? (
                              <>
                                {item.value.split('@')[0]}@<wbr />
                                {item.value.split('@')[1]}
                              </>
                            ) : (
                              item.value
                            )}
                          </span>
                        </span>
                      </a>

                      {isEmail ? (
                        <button
                          type="button"
                          onClick={copyEmail}
                          aria-label={copied ? 'Email copied' : 'Copy email address'}
                          title={copied ? 'Copied!' : 'Copy email'}
                          className={`flex-shrink-0 p-2 rounded-lg border transition-colors duration-200 ${
                            copied
                              ? 'bg-green-500/10 border-green-500/30 text-green-600 dark:text-green-400'
                              : 'border-[#1D1B18]/12 dark:border-[#E5E3DD]/15 text-[#6E685F] dark:text-[#B8B2A8] hover:text-[#E05260] hover:border-[#E05260]/40'
                          }`}
                        >
                          {copied ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                      ) : (
                        <ArrowUpRight
                          size={18}
                          className="flex-shrink-0 text-[#6E685F] dark:text-[#8F897F] group-hover:text-[#E05260] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          {/* Form card, with a border glow that follows the mouse */}
          <motion.div
            onMouseMove={trackGlow}
            className="lg:col-span-3 group relative rounded-3xl p-px bg-[#1D1B18]/12 dark:bg-[#E5E3DD]/15 shadow-[0_12px_32px_-8px_rgba(29,27,24,0.08)] dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.65)]"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* 1px border glow under the mouse (light & dark) */}
            <div
              className="dark:hidden absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.55), rgba(143,137,127,0.35) 35%, transparent 60%)',
              }}
            />
            <div
              className="hidden dark:block absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.95), rgba(184,178,168,0.45) 35%, transparent 60%)',
              }}
            />

            <form
              ref={form}
              onSubmit={handleSubmit}
              className="relative h-full rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-[#FFFFFF] to-[#EAE6DF] dark:from-[#26231F] dark:to-[#1D1B18] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] p-7 md:p-8 space-y-5 overflow-hidden"
            >
              <div
                className="dark:hidden absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(29,27,24,0.04), transparent 45%)',
                }}
              />
              <div
                className="hidden dark:block absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(245,244,240,0.06), transparent 45%)',
                }}
              />

              <h3 className="relative text-2xl font-bold text-[#1D1B18] dark:text-[#F5F3EF]">Send a message</h3>

              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Name" icon={User}>
                  <input type="text" name="name" placeholder="Your name" autoComplete="name" required className={inputClass} />
                </Field>
                <Field label="Email" icon={AtSign}>
                  <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required className={inputClass} />
                </Field>
              </div>

              <div className="relative">
                <Field label="Subject" icon={Tag}>
                  <input type="text" name="subject" placeholder="What's it about?" required className={inputClass} />
                </Field>
              </div>

              <div className="relative">
                <Field label="Message" icon={MessageSquare}>
                  <textarea
                    name="message"
                    placeholder="Tell me a little about your project or role..."
                    rows={5}
                    maxLength={MESSAGE_MAX}
                    required
                    onChange={(e) => setMessageLength(e.target.value.length)}
                    className={`${inputClass} resize-none`}
                  />
                  <span className="absolute right-3 bottom-2.5 text-xs text-[#6E685F] dark:text-[#8F897F] pointer-events-none">
                    {messageLength}/{MESSAGE_MAX}
                  </span>
                </Field>
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className={`relative w-full py-3.5 rounded-xl text-white font-semibold flex items-center justify-center gap-2 shadow-lg transition-all duration-300 disabled:cursor-wait active:scale-[0.98] ${
                  status === 'success'
                    ? 'bg-green-600 shadow-green-500/25'
                    : status === 'error'
                    ? 'bg-red-600 shadow-red-500/25'
                    : 'bg-[#E05260] hover:bg-[#E96D79] shadow-[#E05260]/25 hover:shadow-[#E05260]/40 hover:-translate-y-0.5'
                }`}
              >
                {status === 'sending' && (<><Loader2 size={18} className="animate-spin" /> Sending...</>)}
                {status === 'success' && (<><CheckCircle2 size={18} /> Message sent!</>)}
                {status === 'error' && (<><AlertCircle size={18} /> Couldn't send, please try again</>)}
                {status === 'idle' && (<><Send size={18} /> Send Message</>)}
              </button>

              {/* Screen readers announce the result; it's also shown under the button */}
              <p aria-live="polite" className="relative text-sm text-center min-h-[1.25rem]">
                {status === 'success' && (
                  <span className="text-green-600 dark:text-green-400">Thanks! I'll get back to you soon.</span>
                )}
                {status === 'error' && (
                  <span className="text-red-600 dark:text-red-400">
                    Something went wrong. You can also email me directly.
                  </span>
                )}
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
