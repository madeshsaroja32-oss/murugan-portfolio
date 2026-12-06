import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Download, ExternalLink, Code2, GraduationCap, BriefcaseBusiness, Award } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import Reveal from './components/Reveal.jsx';
import { profile, skills, projects } from './data.js';
import portrait from './assets/profile.webp';
import resume from './assets/Murugan_Resume.pdf';

function SectionHeading({eyebrow,title,accent}) { return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title} <em>{accent}</em></h2></div>; }

export default function App() {
  return <>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <Navbar />
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{opacity:0,x:-15}} animate={{opacity:1,x:0}} transition={{delay:.2}}><i/> OPEN TO INTERNSHIP & ENTRY-LEVEL OPPORTUNITIES</motion.div>
          <motion.p className="hero-kicker" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.35}}>HELLO, I'M</motion.p>
          <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.4}}>MURUGAN<span>.</span></motion.h1>
          <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.6}}>I'M A <b>FULL STACK</b><br/>DEVELOPER.</motion.h2>
          <motion.p className="hero-description" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}>{profile.intro}</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:1}}>
            <a className="button button-red" href="#projects">EXPLORE MY WORK <ArrowUpRight size={17}/></a>
            <a className="button button-outline" href={resume} download="Murugan_Resume.pdf"><Download size={16}/> DOWNLOAD CV</a>
          </motion.div>
          <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a><span className="social-line"/> <span>SCROLL TO EXPLORE</span></div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.88,rotateY:12}} animate={{opacity:1,scale:1,rotateY:0}} transition={{duration:1.1,delay:.35,ease:[.2,.8,.2,1]}}>
          <div className="portrait-orbit orbit-one"/><div className="portrait-orbit orbit-two"/>
          <div className="portrait-frame"><img src={portrait} alt="Murugan in a black suit"/></div>
          <div className="portrait-glow"/>
          <motion.div className="floating-card card-top" animate={{y:[0,-10,0],rotate:[0,2,0]}} transition={{duration:5,repeat:Infinity}}><Code2 size={17}/><span>BUILDING<br/><b>THE FUTURE</b></span></motion.div>
          <motion.div className="floating-card card-bottom" animate={{y:[0,9,0],rotate:[0,-2,0]}} transition={{duration:4.5,repeat:Infinity}}><span className="card-dot"/><span>REACT · NODE · MONGODB</span></motion.div>
          <div className="visual-index">01 <span>/ 06</span></div>
        </motion.div>
        <a className="scroll-cue" href="#about"><ArrowDown size={16}/> SCROLL DOWN</a>
      </section>

      <section className="about section-wrap" id="about">
        <Reveal><SectionHeading eyebrow="01 / ABOUT ME" title="A LITTLE" accent="ABOUT ME."/></Reveal>
        <div className="about-grid">
          <Reveal className="about-lead"><p className="large-copy">Curious mind.<br/><span>Creative builder.</span><br/>Constant learner.</p></Reveal>
          <Reveal delay={.12} className="about-text"><p>I'm an Information Technology student at Dhanalakshmi Srinivasan University, passionate about creating useful digital products and learning modern software technologies.</p><p>I enjoy working across the frontend and backend — turning ideas into responsive interfaces, reliable APIs and practical applications.</p><div className="about-facts"><div><GraduationCap/><span> B.Tech · Information Technology</span></div><div><MapPin/><span>{profile.location}</span></div></div></Reveal>
        </div>
      </section>

      <section className="skills section-wrap" id="skills">
        <Reveal><SectionHeading eyebrow="02 / WHAT I WORK WITH" title="MY" accent="TOOLKIT."/></Reveal>
        <div className="skills-grid">{skills.map((group,i)=><Reveal key={group.group} delay={i*.07} className="skill-card"><span className="skill-number">0{i+1}</span><h3>{group.group}</h3><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></Reveal>)}</div>
      </section>

      <section className="experience section-wrap" id="experience">
        <Reveal><SectionHeading eyebrow="03 / MY JOURNEY" title="EXPERIENCE &" accent="EDUCATION."/></Reveal>
        <div className="timeline">
          <Reveal className="timeline-item"><div className="timeline-marker"><BriefcaseBusiness/></div><div className="timeline-content"><div className="timeline-meta"><span>INTERNSHIP</span><span>JUNE – JULY 2025</span></div><h3>AI Domain Intern</h3><h4>EdiGlobe · Remote</h4><p>Completed an internship in the domain of Artificial Intelligence. The experience certificate records the period from 1 June 2025 to 30 July 2025.</p></div></Reveal>
          <Reveal className="timeline-item" delay={.12}><div className="timeline-marker"><GraduationCap/></div><div className="timeline-content"><div className="timeline-meta"><span>UNDERGRADUATE</span><span>EXPECTED 2027</span></div><h3>Bachelor of Technology</h3><h4>Dhanalakshmi Srinivasan University · Trichy</h4><p>Information Technology · CGPA: 7.85 / 10</p></div></Reveal>
          <Reveal className="timeline-item" delay={.22}><div className="timeline-marker"><Award/></div><div className="timeline-content"><div className="timeline-meta"><span>PROFESSIONAL LEARNING</span><span>2026</span></div><h3>AWS re/Start Graduate</h3><h4>Amazon Web Services Training and Certification</h4><p>Completed the AWS re/Start program, covering IT fundamentals, AWS Cloud and professional skills job training.</p></div></Reveal>
        </div>
      </section>

      <section className="projects section-wrap" id="projects">
        <Reveal><SectionHeading eyebrow="04 / SELECTED WORK" title="FEATURED" accent="PROJECTS."/></Reveal>
        <div className="projects-list">{projects.map((project,i)=><Reveal key={project.number} delay={i*.1} className="project-card"><div className="project-top"><span>{project.number} / PROJECT</span><a href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.title}`}><ArrowUpRight/></a></div><div className="project-body"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3></div><p>{project.description}</p></div><div className="project-footer"><div className="project-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><a href={project.github} target="_blank" rel="noreferrer">VIEW CODE <ExternalLink size={14}/></a></div></Reveal>)}</div>
      </section>

      <section className="certificate section-wrap">
        <Reveal><div className="certificate-panel"><div><span className="eyebrow">05 / MILESTONES</span><h2>LEARNING NEVER<br/><em>STOPS.</em></h2><p>AWS re/Start Graduate · AI Internship at EdiGlobe · SDLC Practices workshop at VDart Academy.</p></div><div className="certificate-icon"><Award size={70}/><span>KEEP<br/>GROWING</span></div></div></Reveal>
      </section>

      <section className="contact section-wrap" id="contact">
        <Reveal><SectionHeading eyebrow="06 / GET IN TOUCH" title="LET'S BUILD" accent="SOMETHING."/></Reveal>
        <Reveal className="contact-main"><p>Have an opportunity, an idea or just want to connect? My inbox is always open.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight/></a></Reveal>
        <div className="contact-details"><a href={`mailto:${profile.email}`}><Mail/> {profile.email}</a><a href={`tel:${profile.phone.replaceAll(' ','')}`}><Phone/> {profile.phone}</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LINKEDIN</a><a href={profile.github} target="_blank" rel="noreferrer"><Github/> GITHUB</a></div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home">M<span>.</span></a><span>DESIGNED & BUILT BY MURUGAN</span><span>© {new Date().getFullYear()} · ALL RIGHTS RESERVED</span></footer>
  </>;
}
