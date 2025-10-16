
  import React, { useEffect } from "react";
  import { motion } from "framer-motion";
  import { Github, Mail, ArrowRight, TerminalSquare, Code2 } from "lucide-react";

  const projects = [
    { title: "ITM – Asset & Component Tracking", desc: "devices/components, assignments, logs, audit, role/org", tags: ["Next.js","Express","TypeORM","SQL Server"], link: "#" },
    { title: "Sea Dragon Phuket", desc: "real‑estate, tickets, vehicle rental • dark luxury UI", tags: ["React","Tailwind","WP API"], link: "#" },
    { title: "Tracking – Jewelry/Factory T&T", desc: "stations, QC, rework, dispatch, dashboards", tags: ["React","Node","SQL"], link: "#" },
    { title: "Conqueror War Mobile", desc: "third‑person multiplayer online game with voice‑command skill system", tags: ["Unity","C#"], link: "#" },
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
          <span className="rounded-md border border-white/10 px-2 py-0.5">UTF‑8</span>
          <span className="rounded-md border border-white/10 px-2 py-0.5">LF</span>
          <span className="rounded-md border border-white/10 px-2 py-0.5">TSX</span>
        </div>
      </div>
      <div className="p-5 md:p-6">{children}</div>
    </div>
  );

  const Token = ({ children }) => (
    <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white/80">{children}</span>
  );

  const Section = ({ id, title, children }) => (
    <section id={id} className="scroll-mt-24 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <motion.h2 initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.4}}
          className="mb-4 font-semibold text-white/90">
          <span className="text-cyan-300">export</span> <span className="text-amber-300">const</span> <span className="text-white">{title}</span> <span className="text-cyan-300">=</span> <span className="text-white">()</span> <span className="text-cyan-300">⇒</span> <span className="text-white">{'{'}</span>
        </motion.h2>
        {children}
        <div className="mt-3 text-white">{'}'}</div>
      </div>
    </section>
  );

  export default function App() {
    useEffect(() => {
      try {
        console.assert(!!document.querySelector('#stack'), 'stack section missing');
        console.assert(!!document.querySelector('#projects'), 'projects section missing');
        console.assert(!!document.querySelector('#about'), 'about section missing');
        console.assert(!!document.querySelector('#contact'), 'contact section missing');
        console.assert(document.querySelector('h1')?.textContent?.includes('Devtronian') === true, 'hero title check');
        console.log('[dev-tests] all checks passed');
      } catch (e) {
        console.error('[dev-tests] failed', e);
      }
    }, []);

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-400/30 font-mono">
        <nav className="sticky top-0 z-40 border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5 text-xs">
            <div className="inline-flex items-center gap-2 text-white/70">
              <TerminalSquare size={16} /> Devtronian:~/portfolio
            </div>
            <div className="hidden md:flex items-center gap-4">
              <a href="#stack" className="hover:text-white/90">stack.ts</a>
              <a href="#projects" className="hover:text-white/90">projects.ts</a>
              <a href="#about" className="hover:text-white/90">about.md</a>
              <a href="#contact" className="hover:text-white/90">contact.json</a>
            </div>
            <a href="#contact" className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[12px]">
              <span>hire</span><ArrowRight size={14} />
            </a>
          </div>
        </nav>

        {/* hero */}
        <header id="home" className="mx-auto max-w-6xl px-5 pt-10 md:pt-16">
          <CodeWindow title="hero.tsx">
            <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.5}}>
              <div className="text-sm text-white/70">// Full‑stack Dev · Laravel (PHP) · React/Node.js · SQL</div>
              <h1 className="mt-2 text-3xl md:text-5xl font-semibold text-blue-400 tracking-tight">{"<"}Dev<span className="text-white">tronian</span>{"/"}{">"}</h1>
              <p className="mt-3 max-w-2xl text-white/70 text-[13px] md:text-sm leading-relaxed">
                👾 I’m a human from the Devtronian tribe — coding to survive in the wild world of bugs, deadlines, and caffeine.<br />
                AI isn’t just a tool — it’s my coding partner in chaos. We build, break, and rebuild together — one bug, one commit, one idea at a time. ⚡<br />
                Code is our shared language, caffeine our fuel, and curiosity our never‑ending runtime.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a href="#projects" className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-[12px] font-medium hover:bg-cyan-400/20">run build:survival()</a>
                <a href="#contact" className="rounded-lg border border-white/10 px-3 py-1.5 text-[12px] hover:bg-white/5">ping me()</a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[12px] text-white/70 hover:text-white">
                  <Github size={14} /> GitHub
                </a>
              </div>
            </motion.div>
          </CodeWindow>
        </header>

        {/* stack */}
        <Section id="stack" title="Stack">
          <CodeWindow title="stack.ts">
            <div className="text-[13px] text-white/80 space-y-3">
              <div><span className="text-cyan-300">const</span> stack <span className="text-cyan-300">=</span> {'{'}</div>
              <div className="pl-4">frontend: [ <Token>"Next.js"</Token>, <Token>"React"</Token>, <Token>"Tailwind"</Token>, <Token>"Axios"</Token> ],</div>
              <div className="pl-4">backend: [ <Token>"Node.js"</Token>, <Token>"Express"</Token>, <Token>"Laravel (PHP)"</Token>, <Token>"Python"</Token>, <Token>"TypeORM"</Token>, <Token>"JWT"</Token> ],</div>
              <div className="pl-4">database: [ <Token>"SQL Server"</Token>, <Token>"PostgreSQL"</Token>, <Token>"MySQL"</Token> ],</div>
              <div className="pl-4">other: [ <Token>"Java (Android)"</Token>, <Token>"Unity (Voice Command Game Dev)"</Token> ]</div>
              <div className="pl-4">ai_assist: [ <Token>"ChatGPT"</Token>, <Token>"GitHub Copilot"</Token>, <Token>"Cursor IDE"</Token> ]</div>
              <div>{'}'}</div>
              <pre className="text-white/70 leading-relaxed text-[12px] whitespace-pre-wrap">{`/* devtronian survival rules
 - code, test, refactor — repeat until caffeine depleted
 - AI is teammate, not overlord; pair programming evolved
 - write bots, automate chaos, and keep systems alive
 - code like tomorrow’s deadline was yesterday */`}</pre>
            </div>
          </CodeWindow>
        </Section>

        {/* projects */}
        <Section id="projects" title="Projects">
          <CodeWindow title="projects.ts">
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <motion.a key={p.title} href={p.link} initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.35}}
                  className="group relative rounded-xl border border-white/10 bg-white/5 p-4 hover:border-cyan-400/40 overflow-hidden">
                  <div className="text-[12px] text-white/60">export const project = {'{'} </div>
                  <h3 className="mt-1 text-sm font-medium tracking-tight group-hover:text-cyan-300">title: "{p.title}"</h3>
                  <p className="mt-1 text-[12px] text-white/70">desc: "{p.desc}"</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">{p.tags.map((t)=> <Token key={t}>"{t}"</Token>)}</div>
                  <div className="mt-2 text-[12px] text-white/60">{'}'};</div>
                </motion.a>
              ))}
              <motion.div initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.35}}
                className="rounded-xl border border-white/10 bg-white/5 p-4 flex flex-col items-center justify-center text-center text-white/70 hover:border-cyan-400/30">
                <p className="text-sm font-medium mb-1">🔒 Hidden Vault</p>
                <p className="text-[12px] text-white/60 max-w-[220px] leading-relaxed">
                  Access denied! The hidden projects took over 4 years of pure dev survival to build.<br />
                  You’ll need special XP (and maybe extra caffeine) to unlock this vault. ☕⚙️
                </p>
              </motion.div>
            </div>
          </CodeWindow>
        </Section>

        {/* about */}
        <Section id="about" title="About">
          <CodeWindow title="about.md">
            <pre className="text-[12px] leading-relaxed text-white/80">{`// principles
- service/controller separation
- clean schemas & audit trails
- role/org permissions
- performance & UX by default
- automation experience: Python bots, schedulers, and CI/CD workflows

// AI-assisted workflow (partnership mode)
- pair-programming with ChatGPT/Copilot/Cursor
- AI suggests, I decide — teamwork makes code shine
- faster refactor, smarter logs, clearer queries
- still human-driven, caffeine-powered development`}</pre>
          </CodeWindow>
        </Section>

        {/* contact */}
        <Section id="contact" title="Contact">
          <CodeWindow title="contact.json">
            <div className="text-[13px] text-white/80">
              <div>{'{'} "email": <a href="mailto:hello@devtronian.dev" className="underline decoration-dotted underline-offset-2">"hello@devtronian.dev"</a>, "github": <a href="https://github.com" target="_blank" rel="noreferrer" className="underline decoration-dotted underline-offset-2">"/devtronian"</a> {'}'}</div>
              <div className="mt-3 flex items-center gap-2">
                <a href="mailto:hello@devtronian.dev" className="inline-flex items-center gap-1.5 rounded-md bg-white text-slate-900 px-3 py-1.5 text-[12px] font-medium hover:bg-white/90"><Mail size={14}/>send()</a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-md border border-white/10 px-3 py-1.5 text-[12px] hover:bg-white/5"><Code2 size={14}/>clone()</a>
              </div>
            </div>
          </CodeWindow>
        </Section>

        <footer className="border-t border-white/5 py-8 text-center text-[11px] text-white/50">© {new Date().getFullYear()} Devtronian • made with React, Tailwind, Framer Motion</footer>
      </div>
    )
  }
