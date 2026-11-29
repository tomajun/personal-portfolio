import { useEffect, useRef, useState } from 'react'
import site from './data.js'

/* ------------------------------------------------------------------
   内联图标：不装图标库，减少依赖，部署更轻。
   ------------------------------------------------------------------ */
const ICONS = {
  github:
    'M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22 0 1.6-.02 2.89-.02 3.28 0 .32.22.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z',
  mail: 'M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.4l9 5.6 9-5.6V7H3Zm18 2.7-8.5 5.3a1 1 0 0 1-1 0L3 9.7V17h18V9.7Z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  external: 'M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5',
  pin: 'M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Zm0-9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  spark: 'M12 2l1.8 5.6L19.5 9l-4.6 3.3L16.8 18 12 14.8 7.2 18l1.9-5.7L4.5 9l5.7-1.4L12 2Z',
}

function Icon({ name, size = 20, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={ICONS[name] || ICONS.spark} />
    </svg>
  )
}

/* ------------------------------------------------------------------
   滚动淡入：元素进入视口才加 class，纯 CSS 做动画。
   ------------------------------------------------------------------ */
function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}

function Section({ id, eyebrow, title, children, className = '' }) {
  const [ref, visible] = useReveal()
  return (
    <section
      id={id}
      ref={ref}
      className={`section reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-title">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------
   导航栏
   ------------------------------------------------------------------ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about', label: '关于' },
    { href: '#skills', label: '技能' },
    { href: '#projects', label: '作品' },
    { href: '#contact', label: '联系' },
  ]

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand__mark">{site.name.slice(0, 1)}</span>
          <span className="brand__text">{site.name}</span>
        </a>

        <nav className={`navlinks ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--ghost nav-cta" href={site.github} target="_blank" rel="noreferrer">
          GitHub <Icon name="external" size={15} />
        </a>

        <button
          className="nav-toggle"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------
   Hero
   ------------------------------------------------------------------ */
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow hero__glow--one" />
      <div className="hero__glow hero__glow--two" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="pill">
            <span className="pill__dot" />
            {site.status}
          </span>
          <h1 className="hero__title">
            嗨，我是 <span className="gradient-text">{site.name}</span>
            <br />
            {site.role}
          </h1>
          <p className="hero__tagline">{site.tagline}</p>
          <p className="hero__intro">{site.intro}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              看看我的作品 <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn--ghost" href="#contact">
              聊聊合作
            </a>
          </div>
          <div className="hero__meta">
            <span className="hero__meta-item">
              <Icon name="pin" size={16} /> {site.location}
            </span>
            <a className="hero__meta-item" href={`mailto:${site.email}`}>
              <Icon name="mail" size={16} /> {site.email}
            </a>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="orbit orbit--outer" />
          <div className="orbit orbit--inner" />
          <div className="avatar-card">
            <span className="avatar-card__letter">{site.name.slice(0, 1)}</span>
            <span className="avatar-card__badge"><Icon name="spark" size={16} /></span>
          </div>
          <div className="float-card float-card--top">
            <span className="float-card__dot" /> React / Vue
          </div>
          <div className="float-card float-card--bottom">
            <span className="float-card__dot float-card__dot--cyan" /> UI &amp; Engineering
          </div>
        </div>
      </div>
      <a className="scroll-hint" href="#about" aria-label="向下滚动">
        <span />
      </a>
    </section>
  )
}

/* ------------------------------------------------------------------
   关于
   ------------------------------------------------------------------ */
function About() {
  return (
    <Section id="about" eyebrow="01 / ABOUT" title="关于我">
      <div className="about-grid">
        <div className="about-text">
          <p>{site.intro}</p>
          <p>
            工作之外，我持续写博客、参与开源，也喜欢把踩过的坑整理成可复用的经验。
            如果你正在找一位能把想法落地的人，我们大概会很合拍。
          </p>
        </div>
        <div className="stats">
          {site.stats.map((item) => (
            <div className="stat" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------
   技能
   ------------------------------------------------------------------ */
function Skills() {
  return (
    <Section id="skills" eyebrow="02 / SKILLS" title="技能栈">
      <div className="skill-grid">
        {site.skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <div className="tags">
              {group.items.map((item) => (
                <span className="tag" key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------
   作品
   ------------------------------------------------------------------ */
function Projects() {
  return (
    <Section id="projects" eyebrow="03 / WORK" title="精选作品">
      <div className="project-grid">
        {site.projects.map((project) => (
          <a
            className="project-card"
            href={project.link}
            target={project.link.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            key={project.title}
          >
            <div className="project-card__top">
              <span className="project-card__year">{project.year}</span>
              <span className="project-card__icon"><Icon name="external" size={18} /></span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span className="tag tag--small" key={tag}>{tag}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------
   联系
   ------------------------------------------------------------------ */
function Contact() {
  return (
    <Section id="contact" eyebrow="04 / CONTACT" title="一起做点东西">
      <div className="contact-card">
        <h3>有想法？聊聊吧。</h3>
        <p>无论是项目合作、技术交流，还是单纯打个招呼，我都乐意听听。</p>
        <a className="btn btn--primary" href={`mailto:${site.email}`}>
          发邮件给我 <Icon name="arrow" size={18} />
        </a>
        <div className="contact-socials">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
            >
              <Icon name={social.icon} size={18} /> {social.label}
            </a>
          ))}
        </div>
      </div>
    </Section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} {site.name}. 保留所有权利。</span>
        <span className="footer__note">用 React + Vite 构建 · 通过 AWS Amplify 部署</span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
