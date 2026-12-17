import { useEffect, useState } from 'react'
import './App.css'

const projects = [
  {
    title: 'Between Worlds',
    type: '3D',
    year: '2025',
    image: '/art-1.svg',
    alt: 'Abstract purple digital artwork',
  },
  {
    title: 'Soft Machinery',
    type: 'Motion',
    year: '2025',
    image: '/art-2.svg',
    alt: 'Colorful abstract 3D shapes',
  },
  {
    title: 'Field Study 04',
    type: 'Image',
    year: '2024',
    image: '/art-3.svg',
    alt: 'Retro computer and neon-lit desk',
  },
  {
    title: 'Chromatic Echo',
    type: 'Motion',
    year: '2024',
    image: '/art-4.svg',
    alt: 'Vivid neon abstract artwork',
  },
  {
    title: 'Material No. 7',
    type: 'Image',
    year: '2024',
    image: '/art-5.svg',
    alt: 'Fluid blue and purple abstract material',
  },
]

const filters = ['All', 'Image', 'Motion', '3D']

function App() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const visibleProjects =
    filter === 'All' ? projects : projects.filter((project) => project.type === filter)

  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="My Portfolio home">
          <span className="brand-mark">MP</span>
          <span>My Portfolio</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="mailto:hello@example.com">Contact</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <p className="eyebrow">Visual artist &amp; 3D designer</p>
        <h1>
          Creating strange worlds
          <br />
          <span>with digital matter.</span>
        </h1>
        <div className="hero-footer">
          <p>Selected work · 2024—2026</p>
          <a className="circle-link" href="#work" aria-label="View selected work">↓</a>
        </div>
      </section>

      <section className="work" id="work">
        <div className="section-heading">
          <h2>Selected work</h2>
          <div className="filters" aria-label="Project filters">
            {filters.map((item) => (
              <button
                className={filter === item ? 'active' : ''}
                key={item}
                type="button"
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <button
              className={`project-card ${index === 0 ? 'featured' : ''}`}
              type="button"
              key={project.title}
              onClick={() => setSelected(project)}
            >
              <div className="project-image">
                <img src={project.image} alt={project.alt} />
                <span className="view-project">View project ↗</span>
              </div>
              <div className="project-meta">
                <h3>{project.title}</h3>
                <p>{project.type} · {project.year}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <p className="eyebrow">About</p>
        <div className="about-copy">
          <h2>I shape visual experiences across 3D, motion, and image-making.</h2>
          <p>
            Independent artist exploring the space between physical textures and
            digital imagination. Available for commissions and collaborations.
          </p>
        </div>
      </section>

      <section className="media">
        <div className="media-heading">
          <p className="eyebrow">Process</p>
          <h2>From the studio</h2>
        </div>
        <div className="video-grid">
          <div className="embed-card">
            <iframe
              src="https://www.youtube-nocookie.com/embed/1La4QzGeaaQ"
              title="YouTube process film"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <p>Process film · 01:36</p>
          </div>
          <div className="embed-card">
            <iframe
              title="Sketchfab 3D sample"
              src="https://sketchfab.com/models/61d59b8e5b9d4a7c8e1d8e0c8a5c8b6f/embed"
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowFullScreen
            />
            <p>Interactive 3D study</p>
          </div>
        </div>
      </section>

      <footer>
        <h2>Let’s make something <em>unexpected.</em></h2>
        <a href="mailto:hello@example.com">hello@example.com ↗</a>
        <div className="footer-bottom">
          <p>© 2026 My Portfolio</p>
          <div>
            <a href="#top">Instagram</a>
            <a href="#top">Vimeo</a>
            <a href="#top">LinkedIn</a>
          </div>
        </div>
      </footer>

      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}>
          <button className="close" type="button" aria-label="Close" onClick={() => setSelected(null)}>×</button>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img src={selected.image} alt={selected.alt} />
            <div>
              <p>{selected.type} · {selected.year}</p>
              <h2>{selected.title}</h2>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
