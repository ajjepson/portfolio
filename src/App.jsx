import { useEffect, useState } from 'react'
import './App.css'

const projects = [
  {
    title: 'Between Worlds',
    type: '3D Art',
    category: 'art',
    year: '2025',
    image: '/art-1.svg',
    alt: 'Abstract purple digital artwork',
  },
  {
    title: 'Soft Machinery',
    type: '3D Animation',
    category: 'animation',
    year: '2025',
    image: '/art-2.svg',
    alt: 'Colorful abstract 3D shapes',
  },
  {
    title: 'Field Study 04',
    type: '3D Art',
    category: 'art',
    year: '2024',
    image: '/art-3.svg',
    alt: 'Geometric digital artwork',
  },
  {
    title: 'Chromatic Echo',
    type: '3D Animation',
    category: 'animation',
    year: '2024',
    image: '/art-4.svg',
    alt: 'Vivid neon abstract artwork',
  },
  {
    title: 'Material No. 7',
    type: '3D Art',
    category: 'art',
    year: '2024',
    image: '/art-5.svg',
    alt: 'Fluid blue and purple abstract material',
  },
]

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme')
    return savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  })
  const isAnimation = window.location.pathname.includes('/animation/')
  const isArt = window.location.pathname.includes('/art/')
  const category = isAnimation ? 'animation' : isArt ? 'art' : null
  const selectedProjects = projects.filter((project) => project.category === category)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const themeToggle = (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  )

  if (category) {
    const title = category === 'animation' ? '3D Animation' : '3D Art'

    return (
      <>
        {themeToggle}
        <main className="collection">
          <h1>{title}</h1>
          <div className="project-grid">
            {selectedProjects.map((project) => (
              <article className="project-card" key={project.title}>
                <img src={project.image} alt={project.alt} />
                <div className="project-meta">
                  <h2>{project.title}</h2>
                  <p>{project.year}</p>
                </div>
              </article>
            ))}
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      {themeToggle}
      <main className="home">
        <a
          className="category-button animation-button"
          href={`${import.meta.env.BASE_URL}animation/`}
        >
          <span>3D Animation</span>
          <span className="arrow" aria-hidden="true">↗</span>
        </a>
        <a
          className="category-button art-button"
          href={`${import.meta.env.BASE_URL}art/`}
        >
          <span>3D Art</span>
          <span className="arrow" aria-hidden="true">↗</span>
        </a>
      </main>
    </>
  )
}

export default App
