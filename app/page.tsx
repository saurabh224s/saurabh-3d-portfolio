"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Sparkles, Code2, Layers3, BrainCircuit, Menu } from "lucide-react";
import { projects, skills, experience, education } from "@/lib/content";
import ContactForm from "@/components/contact-form";

const Scene = dynamic(() => import("@/components/scene"), { ssr: false, loading: () => <div className="scene-fallback"><span className="orbit orbit-one"/><span className="orbit orbit-two"/><span className="core-glow"/></div> });

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] } } };

export default function Home() {
  const reduce = useReducedMotion();
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero .eyebrow", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .8, delay: .12, ease: "power3.out" });
      gsap.fromTo(".hero-visual .visual-label", { opacity: 0 }, { opacity: 1, duration: 1, delay: .55, stagger: .18 });
    });
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    const update = () => { const max = document.documentElement.scrollHeight - window.innerHeight; if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`; };
    window.addEventListener("scroll", update, { passive: true }); update(); return () => window.removeEventListener("scroll", update);
  }, []);
  return <main>
    <div ref={progress} className="scroll-progress"/>
    <nav className="nav-shell"><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SAURABH<span className="brand-sub">DIGITAL CRAFT / 2026</span></span></a><div className="nav-links"><a href="#about">About</a><a href="#work">Selected work</a><a href="#journey">Journey</a><a href="#contact" className="nav-cta">Let’s talk <ArrowUpRight size={14}/></a></div><a className="mobile-menu" href="#contact" aria-label="Jump to contact"><Menu/></a></nav>
    <section id="home" className="hero section-wrap">
      <div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SELECT PROJECTS <span className="eyebrow-line"/></div>
        <motion.h1 initial="hidden" animate="visible" variants={reveal}>Ideas into<br/><span className="gradient-text">experiences.</span></motion.h1>
        <motion.p className="hero-intro" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.2,duration:.7}}>I’m Saurabh — a developer and AI enthusiast crafting digital products where <strong>engineering meets imagination.</strong></motion.p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={16}/></a><a className="text-link" href="#about">A little about me <ArrowDown size={15}/></a></div>
        <div className="hero-meta"><span>BASED IN INDIA</span><span>DESIGN × CODE × AI</span><span>SCROLL TO EXPLORE ↓</span></div>
      </div>
      <div className="hero-visual"><Scene/><div className="visual-label label-top"><span>FIG. 01</span><span>GENERATIVE FORM</span></div><div className="visual-label label-bottom"><span className="pulse-dot"/> INTERACTIVE / REAL-TIME</div></div>
      <div className="hero-index">01 <span/> 05</div>
    </section>
    <div className="ticker"><div className="ticker-track"><span>BUILD WITH INTENT</span><i>✳</i><span>DESIGN FOR HUMANS</span><i>✳</i><span>STAY CURIOUS</span><i>✳</i><span>BUILD WITH INTENT</span><i>✳</i><span>DESIGN FOR HUMANS</span><i>✳</i><span>STAY CURIOUS</span><i>✳</i></div></div>

    <section id="about" className="section section-wrap about-section"><div className="section-kicker"><span>01 / THE PERSON</span><span>BEYOND THE SCREEN</span></div><div className="about-grid"><div><p className="overline">A DEVELOPER WITH A DESIGN MINDSET</p><h2>Curiosity is my<br/>favorite <span className="serif-accent">tool.</span></h2></div><div className="about-copy"><p className="lead">I enjoy turning complex ideas into clear, useful, and memorable digital experiences.</p><p>My work moves between frontend engineering, AI-powered applications, and interface design. I care about the details people feel — the rhythm of an interaction, the clarity of a system, and the small moments that make a product click.</p><p>Always learning. Always experimenting. Looking for the next interesting problem.</p><a className="inline-link" href="https://github.com/saurabh224s" target="_blank" rel="noreferrer">More about my work on GitHub <ArrowUpRight size={15}/></a></div></div>
      <div className="principles"><article><span className="principle-icon"><Code2/></span><h3>Thoughtful code</h3><p>Maintainable foundations, purposeful architecture, and performance that respects people’s time.</p></article><article><span className="principle-icon"><Layers3/></span><h3>Intentional design</h3><p>Interfaces with a point of view — clear hierarchy, considered motion, and accessible details.</p></article><article><span className="principle-icon"><BrainCircuit/></span><h3>Applied intelligence</h3><p>Exploring practical AI experiences that make products more useful, not just more complicated.</p></article></div>
    </section>

    <section className="section skills-section"><div className="section-wrap"><div className="section-kicker"><span>02 / THE TOOLKIT</span><span>ALWAYS EVOLVING</span></div><div className="skills-heading"><h2>Tools of the<br/><span className="serif-accent">trade.</span></h2><p>A flexible toolkit for shaping ideas into robust, expressive products.</p></div><div className="skill-groups">{skills.map((group,i)=><div className="skill-row" key={group.title}><span className="skill-number">0{i+1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div></div></section>

    <section id="work" className="section section-wrap work-section"><div className="section-kicker"><span>03 / SELECTED WORK</span><span>IDEAS MADE TANGIBLE</span></div><div className="work-heading"><h2>Selected<br/><span className="serif-accent">experiments.</span></h2><p>A few explorations across AI, developer tools, and digital experiences. Each project is a chance to learn something new.</p></div><div className="project-grid">{projects.map((project,i)=><motion.a key={project.name} href={project.url} target="_blank" rel="noreferrer" className={`project-card project-${i+1}`} initial={reduce?false:"hidden"} whileInView="visible" viewport={{once:true,amount:.2}} variants={reveal}><div className={`project-art art-${i+1}`}><div className="art-grid"/><span className="art-index">0{i+1}</span><div className="art-orb"/><div className="art-caption">{project.art}</div><span className="project-open"><ArrowUpRight/></span></div><div className="project-info"><div><span className="project-type">{project.type}</span><h3>{project.name}</h3></div><span className="project-arrow"><ArrowUpRight/></span></div><p className="project-description">{project.description}</p><div className="project-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></motion.a>)}</div><div className="all-projects"><a className="button button-ghost" href="https://github.com/saurabh224s?tab=repositories" target="_blank" rel="noreferrer">Browse all repositories <Github size={16}/></a></div></section>

    <section id="journey" className="section journey-section"><div className="section-wrap"><div className="section-kicker"><span>04 / THE JOURNEY</span><span>IN PROGRESS, BY DESIGN</span></div><div className="journey-grid"><div><h2>Learning by<br/><span className="serif-accent">building.</span></h2><p className="journey-intro">The most meaningful growth happens when curiosity meets real problems. Here’s the path so far.</p></div><div className="timeline-wrap"><div className="timeline-label">EXPERIENCE & EXPLORATION</div>{experience.map((item,i)=><article className="timeline-item" key={item.title}><span className="timeline-dot"/><div className="timeline-top"><span>{item.period}</span><span>{item.kind}</span></div><h3>{item.title}</h3><p>{item.description}</p></article>)}<div className="timeline-label education-label">EDUCATION</div>{education.map(item=><article className="timeline-item" key={item.title}><span className="timeline-dot"/><div className="timeline-top"><span>{item.period}</span><span>EDUCATION</span></div><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div></div></section>

    <section id="contact" className="section section-wrap contact-section"><div className="section-kicker"><span>05 / YOUR TURN</span><span>LET’S MAKE SOMETHING MATTER</span></div><div className="contact-grid"><div><p className="overline">HAVE A GOOD ONE IN MIND?</p><h2>Let’s create<br/>the <span className="gradient-text">next thing.</span></h2><p className="contact-intro">Have a project, an opportunity, or an idea you can’t stop thinking about? I’d love to hear about it.</p><div className="social-links"><a href="mailto:saurabh224s@gmail.com"><Mail size={17}/> Email <ArrowUpRight size={14}/></a><a href="https://linkedin.com/in/saurabh224s" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a><a href="https://github.com/saurabh224s" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a></div></div><ContactForm/></div><footer><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SAURABH<span className="brand-sub">DIGITAL CRAFT / 2026</span></span></a><span>DESIGNED WITH CURIOSITY. BUILT WITH CARE.</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} SAURABH INGALE</span></footer></section>
  </main>;
}
