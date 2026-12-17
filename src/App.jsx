import { useEffect, useLayoutEffect, useState } from 'react'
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

const pixelArtProjects = [
  {
    title: 'Wolfenstein-like enemy sprite sheet',
    description:
      'Early unshaded animation model, to fine tune movement before rendering with shading and details.',
    image: 'wolf-enemy-sprite-sheet.png',
    alt: 'Early unshaded animation model of a Wolfenstein-inspired enemy character.',
  },
  {
    title: 'Enemy animation cycle',
    description: 'All animations cycled through.',
    image: 'wolf-animation-cycle.png',
    alt: 'Preview of the Wolfenstein-inspired enemy animation cycle.',
  },
  {
    title: 'Unshaded animation model',
    description:
      "Wolfenstein-like enemy character full sprite sheet. All working within the limitations of Wolfenstein 3D's specs. Also uses a 16-color CGA color palette.",
    image: 'unshaded-enemy-model.png',
    alt: 'Fully shaded sprite sheet of a Wolfenstein-inspired enemy character.',
  },
  {
    title: 'First-person weapon animations',
    description: 'First-person weapon animations for the wolfenstein-like shooter.',
    image: 'first-person-weapons.png',
    alt: 'Horizontal sprite strip of first-person weapon animation frames.',
  },
  {
    title: 'Zelda-like player character',
    description: 'Zelda-like player character animations: Walk, punch, and shoot.',
    image: 'zelda-player-animations.png',
    alt: 'Player character animation frames for walking, punching, and shooting.',
  },
  {
    title: 'Items and pickups',
    description: 'Item & pickup sprites.',
    image: 'items-and-pickups.png',
    alt: 'A sprite sheet of item and pickup pixel art.',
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
  const [fullscreenImage, setFullscreenImage] = useState(null)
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

  useEffect(() => {
    if (!fullscreenImage) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setFullscreenImage(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [fullscreenImage])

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
    const isPixelArt = category.slug === 'pixel-art'
    page = (
      <main className={`collection${isPixelArt ? ' pixel-art-collection' : ''}`}>
        <h1>{category.title}</h1>
        <div className={`project-grid${isPixelArt ? ' pixel-art-grid' : ''}`}>
          {isPixelArt
            ? pixelArtProjects.map((project) => (
                <article className="pixel-art-card" key={project.title}>
                  <button
                    className="media-image-button"
                    type="button"
                    aria-label={`View full-screen image: ${project.alt}`}
                    onClick={() =>
                      setFullscreenImage({
                        src: `${import.meta.env.BASE_URL}pixel-art/${project.image}`,
                        alt: project.alt,
                      })
                    }
                  >
                    <img
                      className="pixel-art-image"
                      src={`${import.meta.env.BASE_URL}pixel-art/${project.image}`}
                      alt={project.alt}
                    />
                  </button>
                  <div className="pixel-art-caption">
                    <p>{project.description}</p>
                  </div>
                </article>
              ))
            : selectedProjects.map((project) => (
                <article className="project-card" key={project.title}>
                  <button
                    className="media-image-button"
                    type="button"
                    aria-label={`View full-screen image: ${project.alt}`}
                    onClick={() =>
                      setFullscreenImage({
                        src: `${import.meta.env.BASE_URL}${project.image}`,
                        alt: project.alt,
                      })
                    }
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}${project.image}`}
                      alt={project.alt}
                    />
                  </button>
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
      {fullscreenImage && (
        <div
          className="media-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen image"
        >
          <button
            className="media-lightbox-close"
            type="button"
            aria-label="Close full-screen image"
            autoFocus
            onClick={() => setFullscreenImage(null)}
          >
            <img src={fullscreenImage.src} alt={fullscreenImage.alt} />
          </button>
        </div>
      )}
    </>
  )
}

export default App
