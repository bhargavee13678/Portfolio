import './style.css'
import {
  profile,
  socialLinks,
  about,
  skills,
  experience,
  projects,
  contact,
  siteMeta,
} from './content'

document.title = siteMeta.title
document
  .querySelector('meta[name="description"]')
  ?.setAttribute('content', siteMeta.description)

const initials = profile.name
  .split(' ')
  .map((part) => part[0])
  .join('')
  .slice(0, 2)
  .toUpperCase()

const avatarHtml = profile.avatarUrl
  ? `<img src="${profile.avatarUrl}" alt="${profile.name}" class="avatar-img" />`
  : `<div class="avatar-initials" aria-hidden="true">${initials}</div>`

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

function iconSvg(name: string): string {
  const icons: Record<string, string> = {
    github: '<path d="M12 2C6.477 2 2 6.484 2 12.021c0 4.428 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.021C22 6.484 17.522 2 12 2z"/>',
    linkedin:
      '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
    twitter:
      '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
    email:
      '<path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>',
  }
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${icons[name] ?? ''}</svg>`
}

function setupNav() {
  const nav = document.querySelector('.nav')
  const toggle = document.querySelector('.nav-toggle')

  toggle?.addEventListener('click', () => {
    nav?.classList.toggle('open')
    toggle.setAttribute(
      'aria-expanded',
      nav?.classList.contains('open') ? 'true' : 'false',
    )
  })

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => nav?.classList.remove('open'))
  })

  const sections = document.querySelectorAll('section[id]')
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id
          document.querySelectorAll('.nav-link').forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`,
            )
          })
        }
      })
    },
    { rootMargin: '-40% 0px -55% 0px' },
  )
  sections.forEach((section) => observer.observe(section))
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      })
    },
    { threshold: 0.12 },
  )
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header class="site-header">
    <nav class="nav" aria-label="Main navigation">
      <a href="#" class="logo">${profile.name.split(' ')[0]}</a>
      <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links">
        ${navLinks.map((l) => `<li><a href="${l.href}" class="nav-link">${l.label}</a></li>`).join('')}
      </ul>
    </nav>
  </header>

  <main>
    <section class="hero" id="home">
      <div class="hero-content reveal">
        <div class="avatar">${avatarHtml}</div>
        <p class="eyebrow">${profile.location}</p>
        <h1>Hi, I'm <span class="gradient-text">${profile.name}</span></h1>
        <p class="hero-title">${profile.title}</p>
        <p class="hero-tagline">${profile.tagline}</p>
        <div class="hero-actions">
          <a href="#contact" class="btn btn-primary">${contact.ctaLabel}</a>
          ${
            profile.resumeUrl
              ? `<a href="${profile.resumeUrl}" class="btn btn-secondary" target="_blank" rel="noopener">View Resume</a>`
              : ''
          }
        </div>
        <div class="social-row">
          ${socialLinks
            .map(
              (s) =>
                `<a href="${s.url}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="${s.label}">${iconSvg(s.icon)}</a>`,
            )
            .join('')}
        </div>
      </div>
      <div class="hero-glow" aria-hidden="true"></div>
    </section>

    <section class="section" id="about">
      <div class="container reveal">
        <h2 class="section-heading">${about.heading}</h2>
        <div class="about-grid">
          <div class="about-text">
            ${about.paragraphs.map((p) => `<p>${p}</p>`).join('')}
          </div>
          <div class="highlights">
            ${about.highlights
              .map(
                (h) => `
              <div class="highlight-card">
                <span class="highlight-label">${h.label}</span>
                <span class="highlight-value">${h.value}</span>
              </div>`,
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section section-alt" id="skills">
      <div class="container reveal">
        <h2 class="section-heading">${skills.heading}</h2>
        <div class="skills-grid">
          ${skills.categories
            .map(
              (cat) => `
            <div class="skill-card">
              <h3>${cat.name}</h3>
              <ul>
                ${cat.items.map((item) => `<li>${item}</li>`).join('')}
              </ul>
            </div>`,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section" id="experience">
      <div class="container reveal">
        <h2 class="section-heading">${experience.heading}</h2>
        <div class="timeline">
          ${experience.items
            .map(
              (item) => `
            <article class="timeline-item">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <div class="timeline-header">
                  <h3>${item.role}</h3>
                  <span class="timeline-period">${item.period}</span>
                </div>
                <p class="timeline-company">${item.company}</p>
                <p class="timeline-desc">${item.description}</p>
              </div>
            </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section section-alt" id="projects">
      <div class="container reveal">
        <h2 class="section-heading">${projects.heading}</h2>
        <div class="projects-grid">
          ${projects.items
            .map(
              (p) => `
            <article class="project-card">
              <h3>${p.title}</h3>
              <p>${p.description}</p>
              <div class="project-tags">
                ${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
              </div>
              <div class="project-links">
                ${
                  p.liveUrl
                    ? `<a href="${p.liveUrl}" target="_blank" rel="noopener">Live demo →</a>`
                    : ''
                }
                ${
                  p.repoUrl
                    ? `<a href="${p.repoUrl}" target="_blank" rel="noopener">Source code →</a>`
                    : ''
                }
              </div>
            </article>`,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section contact-section" id="contact">
      <div class="container reveal">
        <h2 class="section-heading">${contact.heading}</h2>
        <p class="contact-message">${contact.message}</p>
        <a href="mailto:${profile.email}" class="btn btn-primary btn-large">${contact.ctaLabel}</a>
        <p class="contact-email">${profile.email}</p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>© ${new Date().getFullYear()} ${profile.name}. Built with care.</p>
  </footer>
`

setupNav()
setupReveal()
