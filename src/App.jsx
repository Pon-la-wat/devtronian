import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Mail, ArrowRight, TerminalSquare, Code2 } from "lucide-react";
import Navbar from "./layouts/navbar";
import BackToTopButton from "./layouts/BackToTopButton";

const projects = [
  {
    title: "ITM – Asset & Component Tracking",
    desc: "devices/components, assignments, logs, audit, role/org",
    tags: ["Next.js", "Express", "TypeORM", "SQL Server"],
    link: "#",
  },
  {
    title: "Sea Dragon Phuket",
    desc: "real‑estate, tickets, vehicle rental • dark luxury UI",
    tags: ["React", "Tailwind", "WP API"],
    link: "#",
  },
  {
    title: "Tracking – Jewelry/Factory",
    desc: "stations, QC, rework, dispatch, dashboards",
    tags: ["Laravel", "SQL Server"],
    link: "#",
  },
  {
    title: "Conqueror War Mobile",
    desc: "third‑person multiplayer online game with voice‑command skill system",
    tags: ["Unity", "C#"],
    link: "#",
  },
];

const CodeWindow = ({ title = "portfolio.tsx", children }) => (
  <div className="rounded-2xl border border-white/10 bg-[#0b1020] shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset]">
    <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-white/60">
      <div className="flex items-center gap-2">
        <span className="size-2 rounded-full bg-red-500/70" />
        <span className="size-2 rounded-full bg-yellow-500/70" />
        <span className="size-2 rounded-full bg-green-500/70" />
        <span className="ml-3 font-medium text-white/70">{title}</span>
      </div>
      <div className="hidden md:flex items-center gap-3">
        <span className="rounded-md border border-white/10 px-2 py-0.5">
          UTF‑8
        </span>
        <span className="rounded-md border border-white/10 px-2 py-0.5">
          LF
        </span>
        <span className="rounded-md border border-white/10 px-2 py-0.5">
          TSX
        </span>
      </div>
    </div>
    <div className="p-5 md:p-6">{children}</div>
  </div>
);

const Token = ({ children }) => (
  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white/80">
    {children}
  </span>
);

const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-24 py-14 md:py-20">
    <div className="mx-auto max-w-6xl px-5">
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-4 font-semibold text-white/90"
      >
        <span className="text-cyan-300">export</span>{" "}
        <span className="text-amber-300">const</span>{" "}
        <span className="text-white">{title}</span>{" "}
        <span className="text-cyan-300">=</span>{" "}
        <span className="text-white">()</span>{" "}
        <span className="text-cyan-300">⇒</span>{" "}
        <span className="text-white">{"{"}</span>
      </motion.h2>
      {children}
      <div className="mt-3 text-white">{"}"}</div>
    </div>
  </section>
);

export default function DevtronianPortfolio() {
  const [typed, setTyped] = useState("");
  const [introDone, setIntroDone] = useState(false);
  const [shake, setShake] = useState(false);
  const full = "tronian";

  // useEffect(() => {
  //   window.scrollTo(0, 0);
  // }, []);

  useEffect(() => {
    setTyped("<Dev/>");
    let i = 0;
    const startTyping = setTimeout(() => {
      const iv = setInterval(() => {
        setTyped("<Dev" + full.slice(0, i) + "/>");
        setShake((s) => !s);
        i++;
        if (i > full.length) {
          clearInterval(iv);
          setTimeout(() => {
            setIntroDone(true);
            setShake(false);
          }, 500);
        }
      }, 100);
      return () => clearInterval(iv);
    }, 1100); // 1.1-second delay before typing starts
    return () => clearTimeout(startTyping);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-400/30 font-mono relative">
      <Navbar />
      {/* hero */}
      <header id="home" className="mx-auto max-w-6xl px-5 pt-10 md:pt-16">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: shake ? 2 : 0 }}
          transition={{
            y: { type: "spring", stiffness: 600, damping: 20 },
            opacity: { duration: 0.7, ease: "easeOut" },
          }}
        >
          <CodeWindow title="hero.tsx">
            <div>
              <div className="text-sm text-white/70">
                // Full‑stack Dev · 
                Laravel (PHP) ·
                React/Node.js · SQL
              </div>
              {!introDone ? (
                <h1 className="mt-2 text-3xl md:text-5xl font-semibold tracking-tight">
                  <span className="text-blue-400">{typed}</span>
                  <span className="text-white animate-pulse">|</span>
                </h1>
              ) : (
                <h1 className="mt-2 text-3xl md:text-5xl font-semibold text-blue-400 tracking-tight">
                  {"<"}Dev<span className="text-white">tronian</span>
                  {"/"}
                  {">"}
                </h1>
              )}

              <motion.div
                initial={false}
                animate={{ opacity: introDone ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              >
                <p className="mt-3 max-w-2xl text-white/70 text-[13px] md:text-sm leading-relaxed">
                  👾 I’m a human from the Devtronian tribe — coding to survive
                  in the wild world of bugs, deadlines, and caffeine.
                  <br />
                  AI isn’t just a tool — it’s my coding partner in chaos. We
                  build, break, and rebuild together — one bug, one commit, one
                  idea at a time. ⚡<br />
                  Code is our shared language, caffeine our fuel, and curiosity
                  our never‑ending runtime.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <motion.a
                    href="#projects"
                    className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-[12px] font-medium hover:bg-cyan-400/20"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    run build:survival()
                  </motion.a>
                  <motion.a
                    href="#contact"
                    className="rounded-lg border border-white/10 px-3 py-1.5 text-[12px] hover:bg-white/5"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    ping me()
                  </motion.a>
                  <motion.a
                    href="https://github.com/Pon-la-wat"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] text-white/70 hover:text-white"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <Github size={14} /> GitHub
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </CodeWindow>
        </motion.div>
      </header>

      <motion.div
        initial={false}
        animate={{ opacity: introDone ? 1 : 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
      >
        <Section id="stack" title="Stack">
          <CodeWindow title="stack.ts">
            <div className="text-[13px] text-white/80 space-y-3">
              <div>
                <span className="text-cyan-300">const</span> stack{" "}
                <span className="text-cyan-300">=</span> {"{"}
              </div>
              <div className="pl-4">
                frontend: [ <Token>"Next.js"</Token>, <Token>"React"</Token>,{" "}
                <Token>"Tailwind"</Token>, <Token>"Axios"</Token> ],
              </div>
              <div className="pl-4">
                backend: [ <Token>"Node.js"</Token>, <Token>"Express"</Token>,{" "}
                <Token>"Laravel (PHP)"</Token>, <Token>"Python"</Token>,{" "}
                <Token>"TypeORM"</Token>, <Token>"JWT"</Token> ],
              </div>
              <div className="pl-4">
                database: [ <Token>"SQL Server"</Token>,{" "}
                <Token>"PostgreSQL"</Token>, <Token>"MySQL"</Token> ],
              </div>
              <div className="pl-4">
                other: [ <Token>"Java (Android)"</Token>,{" "}
                <Token>"Unity (Voice Command Game Dev)"</Token> ]
              </div>
              <div className="pl-4">
                ai_assist: [ <Token>"ChatGPT"</Token>,{" "}
                <Token>"GitHub Copilot"</Token>, <Token>"Cursor IDE"</Token> ]
              </div>
              <div>{"}"}</div>
              <pre className="text-green-600/95 leading-relaxed text-[12px] whitespace-pre-wrap">{`/* devtronian survival rules
 - code, test, refactor — repeat until caffeine depleted
 - AI is teammate, not overlord; pair programming evolved
 - write bots, automate chaos, and keep systems alive
 - code like tomorrow’s deadline was yesterday */`}</pre>
            </div>
          </CodeWindow>
        </Section>

        <Section id="projects" title="Projects">
          <CodeWindow title="projects.ts">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <motion.a
                  key={p.title}
                  href={p.link}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="group relative rounded-xl border border-white/10 bg-white/5 p-4 hover:border-cyan-400/40 overflow-hidden"
                >
                  <div className="text-[12px] text-white/60">
                    export const project = {"{"}{" "}
                  </div>
                  <h3 className="mt-1 text-sm font-medium tracking-tight group-hover:text-cyan-300">
                    title: "{p.title}"
                  </h3>
                  <p className="mt-1 text-[12px] text-white/70">
                    desc: "{p.desc}"
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <Token key={t}>"{t}"</Token>
                    ))}
                  </div>
                  <div className="mt-2 text-[12px] text-white/60">{"}"};</div>
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="rounded-xl border border-white/10 bg-white/5 p-4 flex flex-col items-center justify-center text-center text-white/70 hover:border-cyan-400/30"
              >
                <p className="text-sm font-medium mb-1">🔒 Hidden Vault</p>
                <p className="text-[12px] text-white/60 max-w-[220px] leading-relaxed">
                  Access denied! The hidden projects took over 4 years of pure
                  dev survival to build.
                  <br />
                  You’ll need special XP (and maybe extra caffeine) to unlock
                  this vault. ☕⚙️
                </p>
              </motion.div>
            </div>
          </CodeWindow>
        </Section>

        <Section id="about" title="About">
          <CodeWindow title="about.md">
            <div className="text-[13px] text-white/80 space-y-3">
              <pre className="text-[12px] leading-relaxed whitespace-pre-wrap">
                <span className="text-green-600/95">{`// principles`}</span>
                {`
  - service/controller separation
  - clean schemas & audit trails
  - role/org permissions
  - performance & UX by default
  - automation experience: Python bots, schedulers, and CI/CD workflows`}
              </pre>
              <pre className="text-[12px] leading-relaxed whitespace-pre-wrap">
                <span className="text-green-600/95">{`// AI-assisted workflow (partnership mode)`}</span>
                {`
  - pair-programming with ChatGPT/Copilot/Cursor
  - AI suggests, I decide — teamwork makes code shine
  - faster refactor, smarter logs, clearer queries
  - still human-driven, caffeine-powered development`}
              </pre>
            </div>
          </CodeWindow>
        </Section>

        <Section id="contact" title="Contact">
          <CodeWindow title="contact.json">
            <div className="text-[13px] text-white/80">
              <div>
                {"{"} "email":{" "}
                <a
                  href="mailto:hello@devtronian.dev"
                  className="underline decoration-dotted underline-offset-2"
                >
                  "hello@devtronian.dev"
                </a>
                , "github":{" "}
                <a
                  href="https://github.com/Pon-la-wat"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-dotted underline-offset-2"
                >
                  "/devtronian"
                </a>{" "}
                {"}"}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <a
                  href="mailto:hello@devtronian.dev"
                  className="inline-flex items-center gap-1.5 rounded-md bg-white text-slate-900 px-3 py-1.5 text-[12px] font-medium hover:bg-white/90"
                >
                  <Mail size={14} />
                  send()
                </a>
                <a
                  href="https://github.com/Pon-la-wat"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 px-3 py-1.5 text-[12px] hover:bg-white/5"
                >
                  <Code2 size={14} />
                  clone()
                </a>
              </div>
            </div>
          </CodeWindow>
        </Section>
      </motion.div>

      <footer className="border-t border-white/5 py-8 text-center text-[11px] text-white/50">
        © {new Date().getFullYear()} Devtronian • made with Next.js, Tailwind,
        Framer Motion
      </footer>
      <BackToTopButton />
    </div>
  );
}
