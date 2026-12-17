import { useLayoutEffect, useState } from 'react'
import './App.css'

const projects = [
  {
    title: 'Between Worlds',
    type: '3D Art',
    category: 'art',
    year: '2025',
    image: 'art-1.svg',
    alt: 'Abstract purple digital artwork',
  },
  {
    title: 'Soft Machinery',
    type: '3D Animation',
    category: 'animation',
    year: '2025',
    image: 'art-2.svg',
    alt: 'Colorful abstract 3D shapes',
  },
  {
    title: 'Field Study 04',
    type: '3D Art',
    category: 'art',
    year: '2024',
    image: 'art-3.svg',
    alt: 'Geometric digital artwork',
  },
  {
    title: 'Chromatic Echo',
    type: '3D Animation',
    category: 'animation',
    year: '2024',
    image: 'art-4.svg',
    alt: 'Vivid neon abstract artwork',
  },
  {
    title: 'Material No. 7',
    type: '3D Art',
    category: 'art',
    year: '2024',
    image: 'art-5.svg',
    alt: 'Fluid blue and purple abstract material',
  },
]

const categories = [
  { title: '3D Animation', slug: 'animation', style: 'animation-button' },
  { title: '3D Art', slug: 'art', style: 'art-button' },
  { title: 'Character Art', slug: 'character-art', style: 'character-button' },
  { title: 'Pixel Art', slug: 'pixel-art', style: 'pixel-button' },
  { title: 'Game Design', slug: 'game-design', style: 'game-button' },
]

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem('portfolio-theme-choice')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch {
    // Continue with the system preference when browser storage is unavailable.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const { pathname } = window.location
  const isContact = pathname.includes('/contact/')
  const category = categories.find((item) => pathname.includes(`/${item.slug}/`))
  const selectedProjects = category
    ? projects.filter((project) => project.category === category.slug)
    : []

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.colorScheme = theme
    root.style.backgroundColor = theme === 'dark' ? '#151515' : '#faf9f6'
  }, [theme])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    try {
      localStorage.setItem('portfolio-theme-choice', nextTheme)
    } catch (error) {
      console.warn('Unable to save the theme preference in browser storage.', error)
    }
  }

  const themeToggle = (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      onClick={toggleTheme}
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
    </button>
  )

  let page
  if (isContact) {
    page = (
      <main className="contact-page">
        <h1>Contact</h1>
        <p>ajjepson01@gmail.com</p>
      </main>
    )
  } else if (category) {
    page = (
      <main className="collection">
        <h1>{category.title}</h1>
        <div className="project-grid">
          {selectedProjects.map((project) => (
            <article className="project-card" key={project.title}>
              <img src={`${import.meta.env.BASE_URL}${project.image}`} alt={project.alt} />
              <div className="project-meta">
                <h2>{project.title}</h2>
                <p>{project.year}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    )
  } else {
    page = (
      <main className="home">
        {categories.map((item) => (
          <a
            className={`category-button ${item.style}`}
            href={`${import.meta.env.BASE_URL}${item.slug}/`}
            key={item.slug}
          >
            <span>{item.title}</span>
            <span className="arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </main>
    )
  }

  return (
    <>
      <header className="site-header">
        <a href={`${import.meta.env.BASE_URL}contact/`}>Andrew Jepson</a>
        {themeToggle}
      </header>
      {page}
    </>
  )
}

export default App
