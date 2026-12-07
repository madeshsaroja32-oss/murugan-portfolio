
import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Phone, Download, ExternalLink, Code2, GraduationCap,
  BriefcaseBusiness, Award
} from 'lucide-react';

import Navbar from './components/Navbar.jsx';
import Reveal from './components/Reveal.jsx';
import CinematicEffects from './components/CinematicEffects.jsx';
import CrystalScene from './components/CrystalScene.jsx';

import { profile, skills, projects } from './data.js';
import portrait from './assets/profile.webp';
import resume from './assets/Murugan_Resume.pdf';

/* TECHNOLOGY ICONS */

const skillIconMap = {
  Java: 'java',
  JavaScript: 'js',
  Python: 'python',
  'React.js': 'react',
  React: 'react',
  'Node.js': 'nodejs',
  Express: 'express',
  'Express.js': 'express',
  MongoDB: 'mongodb',
  HTML: 'html',
  HTML5: 'html',
  CSS: 'css',
  CSS3: 'css',
  Docker: 'docker',
  Git: 'git',
  GitHub: 'github',
  AWS: 'aws',
  Vite: 'vite',
  'VS Code': 'vscode',
  TypeScript: 'ts',
  MySQL: 'mysql',
  Firebase: 'firebase',
  Linux: 'linux',
  Figma: 'figma',
  Bootstrap: 'bootstrap',
  Tailwind: 'tailwind',
  PostgreSQL: 'postgres',
  Redis: 'redis'
};

/* Items not required in the Toolkit logo row */
const excludedToolkitItems = [
  'Postman',
  'Data Structures & Algorithms',
  'OOP',
  'Operating Systems',
  'DBMS'
];

function SkillLogo({ name }) {
  const icon = skillIconMap[name];

  if (!icon) {
    return <Code2 size={24} color="#ff526b" />;
  }

  return (
    <img
      src={`https://skillicons.dev/icons?i=${icon}`}
      alt={`${name} logo`}
      className="toolkit-logo"
      loading="lazy"
      onError={(event) => {
        event.currentTarget.style.display = 'none';
      }}
    />
  );
}

function SectionHeading({ eyebrow, title, accent }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} <em>{accent}</em>
      </h2>
    </div>
  );
}

/* =================================
   MAIN APP
================================= */

export default function App() {

  const toolkitItems = skills
    .flatMap((group) => group.items)
    .filter((item) => !excludedToolkitItems.includes(item));

  return (
    <>
      <CinematicEffects />
      <CrystalScene />

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <Navbar />

      <main>

        {/* 01 - HOME */}

        <section className="hero section-wrap" id="home">

          <div className="hero-copy">

            <motion.div
              className="availability"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <i />
              OPEN TO INTERNSHIP & ENTRY-LEVEL OPPORTUNITIES
            </motion.div>

            <motion.p
              className="hero-kicker"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              HELLO, I'M
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 35, rotateX: 25 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
            >
              MURUGAN<span>.</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              I'M A <b>FULL STACK</b>
              <br />
              DEVELOPER.
            </motion.h2>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {profile.intro}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <a className="button button-red" href="#projects">
                EXPLORE MY WORK <ArrowUpRight size={17} />
              </a>

              <a
                className="button button-outline"
                href={resume}
                download="Murugan_Resume.pdf"
              >
                <Download size={16} />
                DOWNLOAD CV
              </a>
            </motion.div>

            <div className="hero-socials">

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>

              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
              >
                <Mail />
              </a>

              <span className="social-line" />
              <span>SCROLL TO EXPLORE</span>

            </div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.88, rotateY: 12 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{
              duration: 1.1,
              delay: 0.35,
              ease: [0.2, 0.8, 0.2, 1]
            }}
          >

            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />

            <div className="portrait-frame">
              <img
                src={portrait}
                alt="Murugan in a black suit"
              />
            </div>

            <div className="portrait-glow" />

            <motion.div
              className="floating-card card-top"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 2, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity
              }}
            >
              <Code2 size={17} />
              <span>
                BUILDING
                <br />
                <b>THE FUTURE</b>
              </span>
            </motion.div>

            <motion.div
              className="floating-card card-bottom"
              animate={{
                y: [0, 9, 0],
                rotate: [0, -2, 0]
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity
              }}
            >
              <span className="card-dot" />
              <span>REACT · NODE · MONGODB</span>
            </motion.div>

            <div className="visual-index">
              01 <span>/ 06</span>
            </div>

          </motion.div>

          <a className="scroll-cue" href="#about">
            <ArrowDown size={16} />
            SCROLL DOWN
          </a>

        </section>

        {/* 02 - ABOUT */}

        <section className="about-video section-wrap" id="about">

          <div className="about-video-heading">
            <span>ENGINEER · DEVELOPER · BUILDER</span>

            <h2>
              ABOUT ME<span>.</span>
            </h2>

            <div className="about-heading-line" />
          </div>

          <div className="about-video-layout">

            <Reveal className="about-glass-card">

              <p className="about-intro">
                I'm an Information Technology student at
                Dhanalakshmi Srinivasan University,
                passionate about building useful digital products
                and modern software experiences.
              </p>

              <p className="about-description">
                I enjoy working across frontend and backend
                technologies — creating responsive interfaces,
                reliable APIs and practical applications.
              </p>

              <div className="about-label">
                TECHNOLOGIES
              </div>

              <div className="about-badges">
                {[
                  'React.js',
                  'JavaScript',
                  'Python',
                  'Node.js',
                  'Express.js',
                  'MongoDB',
                  'Java'
                ].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="about-label">
                AREAS OF FOCUS
              </div>

              <div className="about-badges focus-badges">
                <span>Full-Stack Development</span>
                <span>Backend Engineering</span>
                <span>AI-Powered Applications</span>
              </div>

              <div className="about-facts">

                <div>
                  <GraduationCap />
                  <span>B.Tech · Information Technology</span>
                </div>

                <div>
                  <MapPin />
                  <span>{profile.location}</span>
                </div>

              </div>

            </Reveal>

            <Reveal
              className="about-hanging-photo"
              delay={0.2}
            >
              <div className="photo-string" />

              <div className="about-photo-frame">
                <img
                  src={portrait}
                  alt="Murugan"
                />

                <div className="photo-caption">
                  MURUGAN · DEVELOPER
                </div>
              </div>

            </Reveal>

          </div>
        </section>

        {/* 03 - MY TOOLKIT */}

        <section className="skills section-wrap" id="skills">

          <Reveal>
            <SectionHeading
              eyebrow="02 / WHAT I WORK WITH"
              title="MY"
              accent="TOOLKIT."
            />
          </Reveal>

          <Reveal className="toolkit-row">

            {toolkitItems.map((item) => (

              <div
                className="toolkit-item"
                key={item}
              >

                <SkillLogo name={item} />

                <span>{item}</span>

              </div>

            ))}

          </Reveal>

        </section>

        {/* 04 - EXPERIENCE & EDUCATION */}

        <section className="experience section-wrap" id="experience">

          <Reveal>
            <div className="experience-heading">
              <span className="eyebrow">03 / MY JOURNEY</span>
              <h2>EXPERIENCE <em>& EDUCATION.</em></h2>
              <p>
                My learning journey, professional experience
                and milestones.
              </p>
            </div>
          </Reveal>

          <div className="experience-grid">

            <Reveal className="experience-card">

              <span className="experience-number">01</span>
              <span className="experience-type">INTERNSHIP</span>

              <div className="experience-line" />

              <h3>AI Domain Intern</h3>
              <h4>EdiGlobe · Remote</h4>

              <p>
                Completed an internship in the domain of
                Artificial Intelligence and gained practical
                industry exposure.
              </p>

              <span className="experience-date">
                JUNE – JULY 2025
              </span>

            </Reveal>

            <Reveal className="experience-card" delay={0.12}>

              <span className="experience-number">02</span>
              <span className="experience-type">EDUCATION</span>

              <div className="experience-line" />

              <h3>B.Tech Information Technology</h3>
              <h4>Dhanalakshmi Srinivasan University</h4>

              <p>
                Building a strong foundation in programming,
                software development and information technology.
              </p>

              <span className="experience-date">
                EXPECTED 2027 · CGPA 7.85
              </span>

            </Reveal>

            <Reveal className="experience-card" delay={0.24}>

              <span className="experience-number">03</span>
              <span className="experience-type">CERTIFICATION</span>

              <div className="experience-line" />

              <h3>AWS re/Start Graduate</h3>
              <h4>Amazon Web Services</h4>

              <p>
                Completed training covering IT fundamentals,
                AWS Cloud concepts and professional skills.
              </p>

              <span className="experience-date">
                2026
              </span>

            </Reveal>

          </div>

        </section>

        {/* 05 - PROJECTS */}

        <section className="projects section-wrap" id="projects">

          <Reveal>
            <div className="projects-title">
              <span className="eyebrow">04 / SELECTED WORK</span>
              <h2>FEATURED <em>PROJECTS.</em></h2>
              <div className="projects-title-line" />
            </div>
          </Reveal>

          <div className="projects-grid">

            {projects.map((project, i) => (

              <Reveal
                key={project.number}
                delay={i * 0.08}
                className="project-tile"
              >

                <div className="project-tile-content">

                  <div className="project-card-top">
                    <span className="preview-number">
                      / {project.number}
                    </span>

                    <span className="project-category">
                      {project.category}
                    </span>
                  </div>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tile-tags">
                    {project.stack.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    className="project-tile-link"
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    VIEW PROJECT <ExternalLink size={13} />
                  </a>

                </div>

              </Reveal>

            ))}

          </div>

        </section>
        {/* 06 - CERTIFICATES */}

        <section className="certificate section-wrap">

          <Reveal>
            <div className="certificate-panel">

              <div>

                <span className="eyebrow">
                  05 / MILESTONES
                </span>

                <h2>
                  LEARNING NEVER
                  <br />
                  <em>STOPS.</em>
                </h2>

                <p>
                  AWS re/Start Graduate · AI Internship at EdiGlobe ·
                  SDLC Practices workshop at VDart Academy.
                </p>

              </div>

              <div className="certificate-icon">
                <Award size={70} />
                <span>
                  KEEP
                  <br />
                  GROWING
                </span>
              </div>

            </div>
          </Reveal>

        </section>

        {/* 07 - CONTACT */}

        <section className="contact section-wrap" id="contact">

          <Reveal>
            <SectionHeading
              eyebrow="06 / GET IN TOUCH"
              title="LET'S BUILD"
              accent="SOMETHING."
            />
          </Reveal>

          <Reveal className="contact-main">

            <p>
              Have an opportunity, an idea or just want to connect?
              My inbox is always open.
            </p>

            <a
              className="contact-email"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
              <ArrowUpRight />
            </a>

          </Reveal>

          <div className="contact-details">

            <a href={`mailto:${profile.email}`}>
              <Mail />
              {profile.email}
            </a>

            <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>
              <Phone />
              {profile.phone}
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin />
              LINKEDIN
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github />
              GITHUB
            </a>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <a className="brand" href="#home">
          M<span>.</span>
        </a>

        <span>DESIGNED & BUILT BY MURUGAN</span>

        <span>
          © {new Date().getFullYear()} · ALL RIGHTS RESERVED
        </span>

      </footer>

    </>
  );
}
