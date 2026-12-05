import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown, ArrowUpRight, Award, BookOpen,
  BriefcaseBusiness, Check, Code2, ExternalLink, Github,
  GraduationCap, Mail, Menu, Moon, Sun, X, Linkedin,
  Camera, Youtube, MapPin, FileText, Sparkles
} from 'lucide-react';

import { projects, skillGroups } from './data/projects';


const navItems = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Research', 'research'],
  ['Education', 'education'],
  ['Contact', 'contact']
];


function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}


function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card reveal">

      <button
        className="project-visual"
        onClick={() => onOpen(project)}
        aria-label={`View ${project.title} details`}
      >
        {project.image && (
          <img
            className="project-image"
            src={project.image}
            alt={`${project.title} project preview`}
            onError={event => {
              event.currentTarget.style.display = 'none';
            }}
          />
        )}

        <span className="project-emoji">{project.icon}</span>
        <span className="visual-label">{project.category}</span>
        <span className="visual-open">
          <ArrowUpRight size={18} />
        </span>
      </button>

      <div className="project-content">

        <div className="project-topline">
          <span>{project.category}</span>
          <span className="project-number">0{project.id}</span>
        </div>

        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="tag-list">
          {project.tech.slice(0, 4).map(tag => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>

        <div className="project-bottom">
          <span className="outcome">
            <Check size={14} />
            {project.outcome}
          </span>

          <button
            className="text-link"
            onClick={() => onOpen(project)}
          >
            Explore <ArrowUpRight size={15} />
          </button>
        </div>

      </div>
    </article>
  );
}


function ProjectModal({ project, onClose }) {

  useEffect(() => {
    if (!project) return;

    const handleKey = event => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>

      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={event => event.stopPropagation()}
      >

        <button
          className="modal-close icon-button"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>

        <div className="modal-art">{project.icon}</div>

        <span className="eyebrow">{project.category}</span>

        <h2 id="modal-title">{project.title}</h2>

        <p>{project.details}</p>

        <div className="modal-outcome">
          <Award size={18} />
          <span>{project.outcome}</span>
        </div>

        <h4>Technologies & methods</h4>

        <div className="tag-list">
          {project.tech.map(tag => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>

        <div className="modal-actions">

          {project.github && (
            <a
              className="button button-dark"
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> GitHub
              <ExternalLink size={14} />
            </a>
          )}

          {project.demo && (
            <a
              className="button button-primary"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              Live demo <ExternalLink size={14} />
            </a>
          )}

        </div>
      </div>
    </div>
  );
}


export default function App() {

  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const filteredProjects = useMemo(
    () => filter === 'all'
      ? projects
      : projects.filter(project => project.type === filter),
    [filter]
  );


  useEffect(() => {

    const onScroll = () => {

      setScrolled(window.scrollY > 24);

      const sections = [
        'home',
        ...navItems.map(item => item[1])
      ];

      let current = 'home';

      sections.forEach(id => {
        const element = document.getElementById(id);

        if (
          element &&
          element.getBoundingClientRect().top < 180
        ) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll);
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);

  }, []);


  useEffect(() => {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }

      });

    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(element => {
      observer.observe(element);
    });

    return () => observer.disconnect();

  }, [filter]);


  const closeMenu = () => setMenuOpen(false);


  return (
    <div className={dark ? 'site dark' : 'site'}>

      <div className="scroll-progress" />


      {/* NAVIGATION */}

      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>

        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">A.</span>
          <span>arpita<span className="brand-dot">.</span></span>
        </a>

        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>

          {navItems.map(([label, id]) => (
            <a
              key={id}
              className={activeSection === id ? 'nav-active' : ''}
              href={`#${id}`}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}

          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>

        </nav>

        <div className="nav-tools">

          <button
            className="icon-button theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="icon-button menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

        </div>
      </header>


      <main>

        {/* HERO SECTION */}

        <section className="hero section-wrap" id="home">

          <div className="hero-copy">

            <div className="availability">
              <span className="availability-dot" />
              OPEN TO LEARNING & OPPORTUNITIES
            </div>

            <p className="hero-greeting">Hello, I'm</p>

            <h1>Arpita <span>Islam.</span></h1>

            <h2 className="hero-role">
              Computer Science & Engineering
              <span> · </span>
              AI/ML Enthusiast
            </h2>

            <p className="hero-description">
              I enjoy turning ideas into thoughtful digital solutions
              — from intelligent computer vision systems to data-driven
              applications and reliable software.
            </p>

            <div className="hero-actions">

              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a
                className="button button-outline"
                href="/Arpita-Islam-CV.pdf"
                target="_blank"
                rel="noreferrer"
              >
                <FileText size={17} /> View my CV
              </a>

            </div>

            <div className="hero-socials">

              <a href="https://github.com/ArpitaAI" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={19} />
              </a>

              <a href="https://www.linkedin.com/in/arpita-islam/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={19} />
              </a>

              <a href="mailto:arpitaa.stu@gmail.com" aria-label="Email">
                <Mail size={19} />
              </a>

              <span className="social-line" />

              <span className="location">
                <MapPin size={14} /> Dhaka, Bangladesh
              </span>

            </div>
          </div>


          <div className="hero-image-area">

            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />

            <div className="photo-frame">

              <img
                src="/images/profile.png"
                alt="Arpita Islam"
                onError={event => {
                  event.currentTarget.style.display = 'none';
                  event.currentTarget.parentElement.classList.add('photo-missing');
                }}
              />

              <div className="photo-placeholder">
                <span>AI</span>
                <small>Add your photo</small>
              </div>

            </div>

            <div className="floating-note note-top">
              <Sparkles size={16} /> Curious by nature
            </div>

            <div className="floating-note note-bottom">
              <Code2 size={17} /> Building & learning
            </div>

            <div className="hero-stamp">
              A<span>·</span>I
            </div>

          </div>

          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>

        </section>


        {/* INTRO STRIP */}

        <section className="intro-strip">
          <div className="intro-inner">
            <span>CURIOUS MIND</span>
            <i>✳</i>
            <span>CREATIVE THINKER</span>
            <i>✳</i>
            <span>TECH ENTHUSIAST</span>
            <i>✳</i>
            <span>CONTINUOUS LEARNER</span>
          </div>
        </section>


        {/* ABOUT */}

        <section className="section-wrap section-block" id="about">

          <SectionHeading
            eyebrow="A LITTLE ABOUT ME"
            title="Curiosity is where it starts."
            text="A little about my journey, interests and the kind of work I enjoy."
          />

          <div className="about-grid">

            <div className="about-main reveal">

              <span className="large-quote">“</span>

              <p>
                I'm a final-year Computer Science and Engineering student at
                <strong> American International University-Bangladesh</strong>,
                interested in building useful technology and understanding
                how things work behind the scenes.
              </p>

              <p>
                My academic projects have given me hands-on experience in
                Machine Learning, Deep Learning, Computer Vision, Data
                Analysis and Software Quality Assurance. I enjoy working
                across the development process — from exploring a problem
                and designing a solution to testing and evaluating the result.
              </p>

              <p>
                I'm always curious to learn, collaborate and turn new ideas
                into practical projects.
              </p>

              <div className="about-signoff">— Arpita</div>

            </div>


            <div className="about-side reveal">

              <div className="mini-stat">
                <span className="stat-icon"><GraduationCap size={20} /></span>
                <div>
                  <strong>3.66 / 4.00</strong>
                  <small>Current CGPA · AIUB</small>
                </div>
              </div>

              <div className="mini-stat">
                <span className="stat-icon"><Code2 size={20} /></span>
                <div>
                  <strong>AI + Software</strong>
                  <small>Areas I love exploring</small>
                </div>
              </div>

              <div className="mini-stat">
                <span className="stat-icon"><BookOpen size={20} /></span>
                <div>
                  <strong>Research & Projects</strong>
                  <small>Learning by building</small>
                </div>
              </div>

              <div className="about-note">
                <Sparkles size={18} />
                <p>“Stay curious. Keep creating. Make technology meaningful.”</p>
              </div>

            </div>
          </div>
        </section>


        {/* SKILLS */}

        <section className="skills-section section-block" id="skills">

          <div className="section-wrap">

            <SectionHeading
              eyebrow="MY TOOLKIT"
              title="Skills I work with."
              text="A growing toolkit across AI, software development, data and quality assurance."
            />

            <div className="skills-grid">

              {skillGroups.map((group, index) => (
                <div className="skill-card reveal" key={group.title}>

                  <div className="skill-card-head">
                    <span className="skill-index">0{index + 1}</span>
                    <Code2 size={19} />
                  </div>

                  <h3>{group.title}</h3>

                  <div className="tag-list">
                    {group.skills.map(skill => (
                      <span className="tag" key={skill}>{skill}</span>
                    ))}
                  </div>

                </div>
              ))}

            </div>
          </div>
        </section>


        {/* PROJECTS */}

        <section className="section-wrap section-block" id="projects">

          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Things I've been building."
            text="A selection of academic and personal projects. Choose a category to explore."
          />

          <div className="filter-row" role="group" aria-label="Filter projects">

            {[
              ['all', 'All projects'],
              ['ai', 'AI & ML'],
              ['software', 'Software & QA'],
              ['data', 'Data & Database']
            ].map(([value, label]) => (

              <button
                key={value}
                className={filter === value ? 'filter-button filter-active' : 'filter-button'}
                onClick={() => setFilter(value)}
              >
                {label}

                <span>
                  {value === 'all'
                    ? projects.length
                    : projects.filter(project => project.type === value).length}
                </span>

              </button>

            ))}

          </div>

          <div className="projects-grid">

            {filteredProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={setSelectedProject}
              />
            ))}

          </div>
        </section>


        {/* RESEARCH */}

        <section className="research-section section-block" id="research">

          <div className="section-wrap">

            <SectionHeading
              eyebrow="RESEARCH & PUBLICATION"
              title="Learning, exploring, sharing."
              text="Research is another way I enjoy asking questions and contributing to ideas."
            />

            <article className="publication-card reveal">

              <div className="publication-icon">
                <BookOpen size={26} />
              </div>

              <div className="publication-body">

                <span className="publication-label">
                  CONFERENCE PUBLICATION
                </span>

                <h3>
                  Effectiveness of Gamification in Education 4.0 to Enhance
                  Student Learning Outcomes in Bangladesh
                </h3>

                <p>
                  88th IEOM Bangladesh International Conference on Industrial
                  Engineering and Operations Management · Dhaka, Bangladesh
                </p>

                <a
                  className="text-link"
                  href="https://doi.org/10.46254/BA08.20250167"
                  target="_blank"
                  rel="noreferrer"
                >
                  Read publication <ArrowUpRight size={16} />
                </a>

              </div>

              <span className="publication-year">2025</span>

            </article>
          </div>
        </section>


        {/* EDUCATION & ACTIVITIES */}

        <section className="section-wrap section-block" id="education">

          <SectionHeading
            eyebrow="MY BACKGROUND"
            title="Education & activities."
            text="The learning spaces, communities and experiences that have shaped me."
          />

          <div className="journey-grid">

            <div className="journey-column reveal">

              <h3 className="column-title">
                <GraduationCap size={20} /> Education
              </h3>

              <div className="timeline-item">
                <span className="timeline-dot" />
                <span className="timeline-date">2023 — 2026 · EXPECTED</span>
                <h4>BSc in Computer Science & Engineering</h4>
                <p>American International University-Bangladesh</p>
                <span className="timeline-result">CGPA 3.66 / 4.00</span>
              </div>

              <div className="timeline-item">
                <span className="timeline-dot" />
                <span className="timeline-date">2018 — 2020</span>
                <h4>Higher Secondary Certificate</h4>
                <p>Dhaka City College</p>
                <span className="timeline-result">GPA 5.00 / 5.00</span>
              </div>

            </div>


            <div className="journey-column reveal">

              <h3 className="column-title">
                <Sparkles size={20} /> Beyond academics
              </h3>
            
<a
  href="https://www.youtube.com/@arpita-o5g8r"
  target="_blank"
  rel="noreferrer"
  className="activity-item"
  style={{ textDecoration: "none", color: "inherit" }}
>
  <span className="activity-icon">
    <Youtube size={18}/>
  </span>

  <div>
    <span className="timeline-date">2025 — PRESENT</span>
    <h4>YouTube Channel – Educational Content Creator ↗</h4>
    <p>Creating educational videos and sharing knowledge through digital content.</p>
  </div>
</a>

             

 <div className="activity-item">
         <span className="activity-icon"><Camera size={18} /></span>
                <div>
                  <span className="timeline-date">2025 — PRESENT</span>
                  <h4>AIUB Photography Club</h4>
                  <p>Photographer & Content Writer.</p>
                </div>
              </div>

              <div className="activity-item">
                <span className="activity-icon"><Award size={18} /></span>
                <div>
                  <span className="timeline-date">2024 — 2025</span>
                  <h4>Dursomoye Amra, Dhaka</h4>
                  <p>Executive & Fundraiser.</p>
                </div>
              </div>

              <div className="activity-item">
                <span className="activity-icon"><BriefcaseBusiness size={18} /></span>
                <div>
                  <span className="timeline-date">2023</span>
                  <h4>IEEE AIUB Student Branch</h4>
                  <p>Volunteer.</p>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* CONTACT */}

        <section className="contact-section section-block" id="contact">

          <div className="section-wrap contact-inner">

            <div className="contact-copy reveal">

              <span className="eyebrow">GET IN TOUCH</span>

              <h2>
                Have an idea?<br />
                <span>Let's connect.</span>
              </h2>

              <p>
                I'm always happy to connect with people, learn about
                interesting projects and explore opportunities to grow.
              </p>

              <a className="button button-light" href="mailto:arpitaa.stu@gmail.com">
                Send me an email <ArrowUpRight size={17} />
              </a>

            </div>


            <div className="contact-links reveal">

              <a href="mailto:arpitaa.stu@gmail.com">
                <span className="contact-icon"><Mail /></span>
                <span>
                  <small>EMAIL</small>
                  <strong>arpitaa.stu@gmail.com</strong>
                </span>
                <ArrowUpRight />
              </a>

              <a href="https://www.linkedin.com/in/arpita-islam/" target="_blank" rel="noreferrer">
                <span className="contact-icon"><Linkedin /></span>
                <span>
                  <small>LINKEDIN</small>
                  <strong>Connect professionally</strong>
                </span>
                <ArrowUpRight />
              </a>

              <a href="https://github.com/ArpitaAI" target="_blank" rel="noreferrer">
                <span className="contact-icon"><Github /></span>
                <span>
                  <small>GITHUB</small>
                  <strong>Explore my repositories</strong>
                </span>
                <ArrowUpRight />
              </a>

            </div>
          </div>
        </section>

      </main>


      {/* MOTIVATIONAL QUOTE - BOTTOM OF PORTFOLIO */}

      <section className="quote-banner">

        <div className="quote-content">

          <p>
            “If you can’t fly then run, if you can’t run then walk,
            if you can’t walk then crawl — but whatever you do,
            you have to keep moving forward.”
          </p>

          <span>— Martin Luther King Jr.</span>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <div className="section-wrap footer-inner">

          <a className="brand" href="#home">
            <span className="brand-mark">A.</span>
            <span>arpita<span className="brand-dot">.</span></span>
          </a>

          <span>
            Learn with purpose.
          </span>

          <a href="#home" className="back-top">
            Back to top <ArrowUpRight size={15} />
          </a>

        </div>

      </footer>


      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </div>
  );
}