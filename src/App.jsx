import { useState } from 'react'
import './App.css'

const projectImage = (fileName) => `${import.meta.env.BASE_URL}project-screenshots/${fileName}`

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const valueCards = [
  {
    title: 'Responsive & Mobile First',
    text: 'Websites that feel polished on every screen, from phones to large desktop layouts.',
  },
  {
    title: 'Fast Performance',
    text: 'Lightweight, efficient builds that prioritize speed, UX and a smooth user experience.',
  },
  {
    title: 'Clean & Maintainable Code',
    text: 'Structured, readable code that is easier to extend, update and scale over time.',
  },
  {
    title: 'Business-Focused Solutions',
    text: 'Every decision is shaped around clarity, usability and the goals of the business.',
  },
]

const stack = [
  'HTML5',
  'CSS3',
  'TailwindCSS',
  'JavaScript',
  'React',
  'Node.js',
  'Express.js',
  'MongoDB',
  'MySQL',
  'Supabase',
  'Git',
  'GitHub',
  'REST APIs'
]

const personalProjects = [
  {
    title: 'CineVault – Movie Discovery & Community Review Platform',
    category: 'personal',
    badge: 'Personal Project',
    description:
      'A full-stack movie discovery and community review platform powered by TMDB API with real-time audience ratings and reviews.',
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Mongoose',
      'Socket.IO',
      'TMDB API',
      'Tailwind CSS',
    ],
    features: [
      'Trending movies and TV series discovery with TMDB API integration',
      'Browse 100+ movies with 13 genre filters and search functionality',
      'Detailed movie pages with ratings, cast, genres and descriptions',
      'User authentication, profile management and personal watchlist',
      'Real-time community reviews and audience ratings using Socket.IO and MongoDB Atlas',
    ],
    github: 'https://github.com/vineet-kumar-cs/CineVault',
    image: projectImage('cinevault.jpg'),
    imageAlt: 'CineVault movie discovery platform homepage screenshot',
    featured: true,
  },
  {
    title: 'Market Place – College Marketplace',
    category: 'personal',
    badge: 'Personal Project',
    description:
      'A college-focused online marketplace with user authentication, product listings and secure database access.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Supabase', 'PostgreSQL'],
    features: [
      'College-focused online marketplace',
      'User authentication and account management',
      'Marketplace listings and product browsing',
      'Database integration for storing marketplace information',
      'Supabase-based database security using Row Level Security (RLS)',
    ],
    demo: 'https://urukau-market-place.vercel.app/index.html',
    github: 'https://github.com/vineet-kumar-cs/market-place',
    image: projectImage('marketplace.png'),
    imageAlt: 'Market Place college marketplace homepage screenshot',
    featured: true,
  },
  {
    title: 'Chat System – Real-Time Chat Application',
    category: 'personal',
    badge: 'Personal Project',
    description:
      'A real-time multi-user chat application with live online presence tracking and instant message broadcasting.',
    tech: ['React.js', 'Node.js', 'Express.js', 'Socket.IO', 'Tailwind CSS', 'Vite'],
    features: [
      'Real-time messaging between multiple connected users',
      'Username-based entry and chatroom navigation',
      'Live online users tracking',
      'Instant message broadcasting using Socket.IO',
      'Responsive chat interface with React and Tailwind CSS',
    ],
    github: 'https://github.com/vineet-kumar-cs/Chat-system',
    image: projectImage('chatsystem.jpg'),
    imageAlt: 'Chat System real-time messaging interface screenshot',
  },
  {
    title: 'Task Manager – Full-Stack Task Management Application',
    category: 'personal',
    badge: 'Personal Project',
    description:
      'A full-stack CRUD task management dashboard for organizing work with due dates and priority levels.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Tailwind CSS'],
    features: [
      'Create tasks with names and descriptions',
      'Set task due dates and priority levels',
      'View all saved tasks in a dashboard',
      'Edit existing tasks and update their details',
      'Delete tasks with backend CRUD operations',
    ],
    github: 'https://github.com/vineet-kumar-cs/Task-Manager',
    image: projectImage('taskmanager.jpg'),
    imageAlt: 'Task Manager dashboard homepage screenshot',
  },
  {
    title: 'Weather Forecast – Weather Information Application',
    category: 'personal',
    badge: 'Personal Project',
    description:
      'A clean weather forecast web application delivering real-time conditions and 7-day daily forecasts by city.',
    tech: ['React.js', 'JavaScript', 'Vite', 'Open-Meteo API', 'CSS'],
    features: [
      'Search weather information by city name',
      'Display current temperature and weather conditions',
      'Show feels-like temperature and wind speed',
      'Display precipitation probability',
      'Seven-day weather forecast with daily high and low temperatures',
    ],
    github: 'https://github.com/vineet-kumar-cs/weather-forecast',
    image: projectImage('weatherforecast.jpg'),
    imageAlt: 'Weather Forecast application homepage screenshot',
  },
]

const freelanceProjects = [
  {
    title: 'MA Furniture Works',
    category: 'freelance',
    badge: 'Freelance Project',
    description:
      'Business website for custom furniture and interior woodwork, showcasing modular solutions and customer trust.',
    tech: ['React', 'CSS', 'JavaScript', 'Responsive UI'],
    features: [
      'Showcases custom furniture solutions and modular woodwork',
      'Dedicated sections for company introduction and services',
      'Project showcase and customer reviews',
      'Contact options through phone and WhatsApp',
    ],
    demo: 'https://mafurniture.netlify.app/',
    image: projectImage('mafurniture.png'),
    imageAlt: 'MA Furniture Works homepage screenshot',
    featured: true,
  },
  {
    title: 'Parivartan Unisex Salon',
    category: 'freelance',
    badge: 'Freelance Project',
    description:
      'Professional salon business website designed to highlight styling services, gallery work and instant bookings.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    features: [
      'Haircut, hairstyling and beauty service sections',
      'Dedicated hair-braiding showcase',
      'Gallery and customer reviews',
      'Appointment booking through WhatsApp and direct calling',
    ],
    demo: 'https://parivartansalon.netlify.app/',
    image: projectImage('parivartan.png'),
    imageAlt: 'Parivartan Unisex Salon homepage screenshot',
  },
  {
    title: 'Rangeela Salon',
    category: 'freelance',
    badge: 'Freelance Project',
    description:
      'Salon website showcasing grooming and hairstyling services with customer ratings and direct booking.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    features: [
      'Business introduction and service information',
      'Salon interior and customer gallery',
      'Google customer rating and reviews section',
      'WhatsApp appointment booking and contact options',
    ],
    demo: 'https://rangeelasalon.netlify.app/',
    image: projectImage('rangeela.png'),
    imageAlt: 'Rangeela Salon homepage screenshot',
  },
  {
    title: 'Looks Salon Downtown',
    category: 'freelance',
    badge: 'Freelance Project',
    description:
      'Premium salon business website featuring hair coloring, bridal makeovers, spa services and signature gallery.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    features: [
      'Haircuts, global hair coloring and beauty services',
      'Bridal makeover and spa service information',
      'Signature gallery and customer reviews',
      'Appointment booking and contact information',
    ],
    demo: 'https://looksdowntown.netlify.app/',
    image: projectImage('looksdowntown.png'),
    imageAlt: 'Looks Salon Downtown homepage screenshot',
  },
  {
    title: 'The Mayur Unisex Salon',
    category: 'freelance',
    badge: 'Freelance Project',
    description:
      'Professional unisex salon website with stylist details, Google reviews and quick WhatsApp or phone booking.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    features: [
      'Haircut and hairstyling service sections',
      'Business introduction and stylist information',
      'Customer reviews and Google rating',
      'WhatsApp appointment booking and call options',
    ],
    demo: 'https://themayur.netlify.app/',
    image: projectImage('themayur.png'),
    imageAlt: 'The Mayur Unisex Salon homepage screenshot',
  },
  {
    title: 'Blonde Beauty Parlour',
    category: 'freelance',
    badge: 'Freelance Project',
    description:
      'Personalized salon and beauty parlour website showcasing services, gallery, reviews and appointment booking.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    features: [
      'Services, about, gallery and customer reviews sections',
      'Clean beauty parlour showcase for local customer discovery',
      'Direct phone call and appointment booking CTAs',
      'Responsive mobile-friendly layout',
    ],
    demo: 'https://blonde-parlour.netlify.app/',
    image: projectImage('blondeparlour.png'),
    imageAlt: 'Blonde Beauty Parlour homepage screenshot',
  },
  {
    title: 'Dr. Archit Gupta Clinic – Homeo Care',
    category: 'freelance',
    badge: 'Freelance Project',
    description:
      'Homeopathy clinic website for Dr. Archit Gupta (BHMS) offering treatment info, clinic visits and video consultations.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    features: [
      'Doctor and Homeo Care clinic introduction',
      'Homeopathic treatments for skin, hair and children',
      'WhatsApp video consultation and medicine delivery info',
      'Clinic visit details and direct call option',
    ],
    demo: 'https://architguptaclinic.netlify.app/',
    image: projectImage('architclinic.png'),
    imageAlt: 'Dr. Archit Gupta Clinic Homeo Care homepage screenshot',
  },
]

const featuredProjects = [
  personalProjects[0],
  personalProjects[1],
  freelanceProjects[0],
]

const services = [
  {
    title: 'Business Websites',
    text: 'Modern responsive websites for local businesses and professionals.',
  },
  {
    title: 'Landing Pages',
    text: 'High-quality landing pages designed around a clear business goal or call to action.',
  },
  {
    title: 'Web Applications',
    text: 'Interactive web applications with authentication, databases and APIs.',
  },
  {
    title: 'Website Improvements',
    text: 'Performance, responsiveness, UI and functionality improvements for existing websites.',
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Understand',
    text: 'Understand the business, goals and requirements.',
  },
  {
    number: '02',
    title: 'Design',
    text: 'Create a clean and intuitive interface.',
  },
  {
    number: '03',
    title: 'Build',
    text: 'Develop and test the website/application.',
  },
  {
    number: '04',
    title: 'Launch',
    text: 'Deploy the finished product and make final improvements.',
  },
]

const initialForm = {
  name: '',
  email: '',
  message: '',
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-visual">
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
      </div>

      <div className="project-body">
        <div className="project-topline">
          <h3>{project.title}</h3>
          {project.badge ? (
            <span className={`project-badge ${project.category || ''}`}>
              {project.badge}
            </span>
          ) : null}
        </div>

        <p>{project.description}</p>

        <div className="tech-row">
          {project.tech.map((item) => (
            <span key={item} className="tech-pill">
              {item}
            </span>
          ))}
        </div>

        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <div className="project-actions">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="primary-btn small-btn"
            >
              Go Live
            </a>
          ) : null}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="secondary-btn small-btn"
            >
              View GitHub
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const nextErrors = {}

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.message.trim() || formData.message.trim().length < 20) {
      nextErrors.message = 'Message should be at least 20 characters long.'
    }

    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
      setFormData(initialForm)
    }
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="container nav-wrap">
          {/* <a className="brand" href="#home" aria-label="Tony home">
            <span className="brand-mark">T</span>
            <span className="brand-text">
              Tony
              <small>Full Stack Developer</small>
            </span>
          </a> */}

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav
            className={`site-nav ${mobileOpen ? "open" : ""}`}
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <span className="status-pill">
              Available for freelance projects
            </span>
            <p className="hero-name">VINEET KUMAR</p>
            <p className="hero-role">Full Stack Developer</p>
            <h1>Building Websites That Help Businesses Grow.</h1>
            <p className="lead">
              I build fast, modern and responsive websites and web applications
              with a focus on performance, usability and clean design.
            </p>

            <div className="hero-actions">
              <a href="#work" className="primary-btn">
                View My Work
              </a>
              <a href="#contact" className="secondary-btn">
                Let&apos;s Work Together
              </a>
            </div>

            <div
              className="hero-meta"
              aria-label="Developer profile information"
            >
              <div>
                <span>Role</span>
                <strong>Full Stack Developer</strong>
              </div>
              {/* <div>
                <span>Location</span>
                <strong>India</strong>
              </div> */}
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="code-window">
              <div className="window-bar">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="window-body">
                <div className="code-line">
                  <span className="token-keyword">const</span>
                  <span className="token-name"> idea </span>
                  <span className="token-symbol">=</span>
                  <span className="token-string">
                    {" "}
                    &apos;business growth&apos;{" "}
                  </span>
                </div>
                <div className="code-line">
                  <span className="token-keyword">const</span>
                  <span className="token-name"> build </span>
                  <span className="token-symbol">=</span>
                  <span className="token-string">
                    {" "}
                    &apos;responsive product&apos;{" "}
                  </span>
                </div>
                <div className="code-line muted">
                  <span className="token-keyword">return</span>
                  <span className="token-name"> userFriendlyExperience</span>
                </div>
              </div>
            </div>

            <div className="floating-card float-one">
              <span className="mini-label">Performance</span>
              <strong>Fast</strong>
            </div>
            <div className="floating-card float-two">
              <span className="mini-label">Build</span>
              <strong>Scalable</strong>
            </div>
          </div>
        </section>

        <section className="trust container" aria-labelledby="why-choose-me">
          <div className="section-heading narrow">
            <p className="eyebrow">Why work with me</p>
            <h2 id="why-choose-me">
              Thoughtful development that fits real business needs.
            </h2>
          </div>

          <div className="value-grid">
            {valueCards.map((card) => (
              <article key={card.title} className="value-card">
                <div className="value-icon" aria-hidden="true">
                  <span></span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="projects container"
          id="work"
          aria-labelledby="projects-heading"
        >
          <div className="section-heading split">
            <div>
              <p className="eyebrow">
                {showAllProjects ? 'All Projects' : 'Selected work'}
              </p>
              <h2 id="projects-heading">
                Web solutions built for usability and growth.
              </h2>
            </div>
            <a href="#contact" className="text-link">
              Discuss a project
            </a>
          </div>

          {!showAllProjects ? (
            <>
              <div className="project-list">
                {featuredProjects.map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))}
              </div>

              <div className="projects-toggle-bar">
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => {
                    setShowAllProjects(true)
                    setActiveCategory('all')
                  }}
                >
                  See All Projects ({personalProjects.length + freelanceProjects.length})
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="project-filters" role="tablist" aria-label="Project categories">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'all'}
                  className={`filter-pill ${activeCategory === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveCategory('all')}
                >
                  All ({personalProjects.length + freelanceProjects.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'personal'}
                  className={`filter-pill ${activeCategory === 'personal' ? 'active' : ''}`}
                  onClick={() => setActiveCategory('personal')}
                >
                  Personal Projects ({personalProjects.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'freelance'}
                  className={`filter-pill ${activeCategory === 'freelance' ? 'active' : ''}`}
                  onClick={() => setActiveCategory('freelance')}
                >
                  Freelance Projects ({freelanceProjects.length})
                </button>
              </div>

              {(activeCategory === 'all' || activeCategory === 'personal') && (
                <div className="project-category-group">
                  <div className="category-header">
                    <h3>Personal Projects</h3>
                    <span className="category-count">
                      {personalProjects.length} Projects
                    </span>
                  </div>
                  <div className="project-list">
                    {personalProjects.map((project) => (
                      <ProjectCard key={project.title} project={project} />
                    ))}
                  </div>
                </div>
              )}

              {(activeCategory === 'all' || activeCategory === 'freelance') && (
                <div className="project-category-group">
                  <div className="category-header">
                    <h3>Freelance Projects</h3>
                    <span className="category-count">
                      {freelanceProjects.length} Projects
                    </span>
                  </div>
                  <div className="project-list">
                    {freelanceProjects.map((project) => (
                      <ProjectCard key={project.title} project={project} />
                    ))}
                  </div>
                </div>
              )}

              <div className="projects-toggle-bar">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => {
                    setShowAllProjects(false)
                    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Show Featured Projects Only
                </button>
              </div>
            </>
          )}
        </section>

        <section
          className="services container"
          id="services"
          aria-labelledby="services-heading"
        >
          <div className="section-heading narrow">
            <p className="eyebrow">Services</p>
            <h2 id="services-heading">What I Can Build</h2>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <div className="service-index" aria-hidden="true">
                  0{services.indexOf(service) + 1}
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="process container"
          aria-labelledby="process-heading"
        >
          <div className="section-heading narrow">
            <p className="eyebrow">Process</p>
            <h2 id="process-heading">
              A clear, reliable workflow from idea to launch.
            </h2>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => (
              <article key={step.number} className="process-card">
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="about container"
          id="about"
          aria-labelledby="about-heading"
        >
          <div className="about-panel">
            <div className="about-copy">
              <p className="eyebrow">About me</p>
              <h2 id="about-heading">About Me</h2>
              <p>
                I&apos;m a developer who enjoys turning ideas into practical
                digital products. I focus on building responsive interfaces,
                useful web applications and clean full-stack solutions.
              </p>
              <ul className="about-list">
                <li>Full Stack Developer</li>
                {/* <li>Based in India</li> */}
                <li>Available for freelance work</li>
              </ul>
            </div>

            <div className="tech-panel" aria-label="Technology stack">
              <p className="eyebrow">Tech stack</p>
              <div className="tech-badges">
                {stack.map((item) => (
                  <span key={item} className="tech-badge">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="contact container"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <div className="contact-content">
            <div className="contact-copy">
              <p className="eyebrow">Contact</p>
              <h2 id="contact-heading">Have a project in mind?</h2>
              <p>
                Tell me what you&apos;re building and let&apos;s discuss how I
                can help.
              </p>

              <div className="contact-links">
                <a href="vineetkumar299792@gmail.com">
                  vineetkumar299792@gmail.com
                </a>
                <a
                  href="https://github.com/vineet-kumar-cs"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/vineet-kumar-ai/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <label htmlFor="name">
                  Name
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name ? (
                    <span className="field-error">{errors.name}</span>
                  ) : null}
                </label>
              </div>

              <div className="form-row">
                <label htmlFor="email">
                  Email
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email ? (
                    <span className="field-error">{errors.email}</span>
                  ) : null}
                </label>
              </div>

              <div className="form-row">
                <label htmlFor="message">
                  Message
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message ? (
                    <span className="field-error">{errors.message}</span>
                  ) : null}
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="primary-btn form-btn">
                  Start a Project
                </button>
                <a
                  href="mailto:hello@tony-dev.com"
                  className="secondary-btn form-btn"
                >
                  Email Me
                </a>
              </div>

              {submitted ? (
                <p className="form-success">
                  Thanks! Your message looks ready to send.
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-wrap">
          <div>
            <h3>VINEET</h3>
            <p>Full Stack Developer</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer-links">
            <a
              href="https://github.com/vineet-kumar-cs"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/vineet-kumar-ai/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="vineetkumar299792@gmail.com">Email</a>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>© 2026 vineet. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App
