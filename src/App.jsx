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
      "Wolfenstein-like enemy character full sprite sheet. All working within the limitations of Wolfenstein 3D's specs. Also uses a 16-color CGA color palette.",
    image: 'wolf-enemy-sprite-sheet.png',
    alt: 'Full sprite sheet of a Wolfenstein-inspired enemy character.',
  },
  {
    title: 'Enemy animation cycle',
    description: 'All animations cycled through.',
    image: 'guard1colored.gif',
    alt: 'Fully colored animation of a Wolfenstein-inspired guard.',
  },
  {
    title: 'Unshaded animation model',
    layout: 'feature',
    description:
      'Early unshaded animation model, to fine tune movement before rendering with shading and details.',
    image: 'guard-wip-walk.gif',
    alt: 'Unshaded walking animation of a Wolfenstein-inspired guard.',
  },
  {
    title: 'First-person weapon animations',
    layout: 'stack',
    description: 'First-person weapon animations for the wolfenstein-like shooter.',
    image: 'all-weapons.gif',
    alt: 'Animated first-person weapon sprites for the Wolfenstein-inspired shooter.',
  },
  {
    title: 'Zelda-like player character',
    layout: 'stack',
    description: 'Zelda-like player character animations: Walk, punch, and shoot.',
    image: 'melpert-animations.gif',
    alt: 'Animated Zelda-like player character walking, punching, and shooting.',
  },
  {
    title: 'Items and pickups',
    layout: 'full-width',
    description: 'Item & pickup sprites.',
    image: 'items-enlarged.gif',
    alt: 'Animated item and pickup sprites.',
  },
]

const threeDArtProjects = [
  {
    type: 'model',
    title: 'Medieval Underground Dungeon - Modular Asset Kit',
    embed:
      'https://sketchfab.com/models/4cf57713a01a443b988f5a9ef5c1eda0/embed?camera=0&ui_theme=dark',
  },
  {
    type: 'image',
    title: 'Dungeon modularity',
    description: 'Showcasing the modularity of the dungeon walls and floors in Maya.',
    image: 'medieval-dungeon-modularity.gif',
    alt: 'Animated showcase of modular medieval dungeon walls and floors.',
    aspectRatio: 1536 / 1322,
  },
  {
    type: 'image',
    title: 'The R.I.P. Saw',
    description: 'The R.I.P. Saw, an apocalyptic weapon made from scrap.',
    image: 'rip-saw.png',
    alt: 'A detailed 3D render of a scrap-built apocalyptic saw weapon.',
    aspectRatio: 16 / 9,
  },
  {
    type: 'image',
    fullWidth: true,
    title: 'Kelsey Terminus character spread',
    description: 'Character spread, showcases development process from start to finish.',
    image: 'kelsey-terminus-character-spread.png',
    alt: 'Character development spread for Kelsey Terminus, showing concept and modeling stages.',
  },
  {
    type: 'model',
    fullWidth: true,
    title: 'Kelsey - Action Pose',
    description: 'Game-ready 3D character model with baked high-poly surface detail.',
    embed: 'https://sketchfab.com/models/77a395e298fc4fdbbe1cab819e1c1a55/embed',
  },
]

const threeDAnimationProjects = [
  {
    type: 'video',
    title: '3D Animation Reel',
    videoId: 'ZGAw5rwktH4',
    fullWidth: true,
  },
  {
    type: 'model',
    title: 'AZRI Looping Animations',
    embed:
      'https://sketchfab.com/models/4d2b2894a2e7413cbd9bce00351cd902/embed?ui_theme=dark',
    description: 'Seamlessly looping walk, idle, and run cycles.',
  },
  {
    type: 'model',
    title: 'Chest animations',
    embed:
      'https://sketchfab.com/models/e9df115c3ff448bf98a56b5a3e957a7f/embed?ui_theme=dark',
    description: 'Simple chest animations that evoke a playful personality.',
  },
]

const characterArtProjects = {
  spread: {
    fullWidth: true,
    title: 'Kelsey Terminus character spread',
    description: 'Character spread, showcases development process from start to finish.',
    image: '3d-art/kelsey-terminus-character-spread.png',
    alt: 'Character development spread for Kelsey Terminus, showing concept and modeling stages.',
  },
  fullRender: {
    title: 'Kelsey full-body character concept',
    description: 'Full concept render.',
    image: 'character-art/kelsey-full-body-render.png',
    alt: 'Full-body color concept art of Kelsey in an action pose.',
  },
  silhouettes: {
    title: 'Kelsey character silhouettes',
    description: 'Silhouette design concepts.',
    image: 'character-art/kelsey-silhouettes.png',
    alt: 'Multiple black silhouette design concepts for Kelsey.',
  },
  frontAndSide: {
    title: 'Kelsey front and side views',
    description: 'Front and side profile views for transferring to 3D.',
    image: 'character-art/kelsey-front-and-side.png',
    alt: 'Front and side profile character drawings of Kelsey.',
  },
  anatomySculpt: {
    title: 'Kelsey high-poly anatomy sculpt',
    description: 'High poly anatomy for Kelsey, sculpted in Zbrush.',
    image: 'character-art/kelsey-anatomy-sculpt.gif',
    alt: 'High-poly anatomy sculpt of Kelsey.',
    aspectRatio: 800 / 909,
  },
  templeWarrior: {
    title: 'Sun Temple Warrior',
    description: 'Low poly Sun Temple Warrior, modeled in Maya.',
    image: 'character-art/sun-temple-warrior-turnaround.gif',
    alt: 'Turnaround of the low-poly Sun Temple Warrior.',
    aspectRatio: 566 / 1226,
  },
}

const musicVideos = [
  { id: 'JdsUULjtP6g', title: 'Music video 1' },
  { id: 'J9bVeLG4UFw', title: 'Music video 2' },
  { id: 'o9ju2wky5o8', title: 'Music video 3' },
  { id: '2dSDuv0FcMI', title: 'Music video 4' },
]

const categories = [
  { title: '3D Animation', slug: 'animation', style: 'animation-button' },
  { title: '3D Art', slug: 'art', style: 'art-button' },
  { title: 'Character Art', slug: 'character-art', style: 'character-button' },
  { title: 'Pixel Art', slug: 'pixel-art', style: 'pixel-button' },
  { title: 'Game Design', slug: 'game-design', style: 'game-button' },
  { title: 'Music', slug: 'music', style: 'music-button' },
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
      aria-label={`Switch to ${theme === 'dark' ? 'Light Mode' : 'Dark Mode'}`}
      onClick={toggleTheme}
    >
      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
    </button>
  )

  const renderPixelArtCard = (project) => (
    <article
      className={`pixel-art-card${project.layout === 'full-width' ? ' pixel-art-card--full-width' : ''}`}
      key={project.title}
    >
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
  )

  const renderPixelArtMedia = (project) => {
    const src = `${import.meta.env.BASE_URL}pixel-art/${project.image}`

    return (
      <button
        className="media-image-button"
        type="button"
        aria-label={`View full-screen image: ${project.alt}`}
        onClick={() => setFullscreenImage({ src, alt: project.alt })}
      >
        <img className="pixel-art-image" src={src} alt={project.alt} />
      </button>
    )
  }

  const renderPixelArtStack = (projects) => (
    <div className="pixel-art-animation-stack">
      <div className="pixel-art-stack-image">
        {renderPixelArtMedia(projects[0])}
      </div>
      <div className="pixel-art-stack-caption">
        <p>{projects[0].description}</p>
      </div>
      <div className="pixel-art-stack-image">
        {renderPixelArtMedia(projects[1])}
      </div>
      <div className="pixel-art-stack-caption pixel-art-stack-caption--bottom">
        <p>{projects[1].description}</p>
      </div>
    </div>
  )

  const renderThreeDArtCard = (project) => (
    <article
      className={`three-d-art-card${project.type === 'model' || project.fullWidth ? ' sketchfab-card' : ''}`}
      key={project.title}
    >
      {project.type === 'model' ? (
        <>
          <iframe
            title={project.title}
            src={project.embed}
            allow="autoplay; fullscreen; xr-spatial-tracking; web-share"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          {project.description && (
            <div className="pixel-art-caption">
              <p>{project.description}</p>
            </div>
          )}
        </>
      ) : (
        <>
          <button
            className="media-image-button"
            type="button"
            aria-label={`View full-screen image: ${project.alt}`}
            onClick={() =>
              setFullscreenImage({
                src: `${import.meta.env.BASE_URL}3d-art/${project.image}`,
                alt: project.alt,
              })
            }
          >
            <img
              src={`${import.meta.env.BASE_URL}3d-art/${project.image}`}
              alt={project.alt}
            />
          </button>
          <div className="pixel-art-caption">
            <p>{project.description}</p>
          </div>
        </>
      )}
    </article>
  )

  const renderThreeDArtProjects = () => {
    const items = []
    let index = 0

    while (index < threeDArtProjects.length) {
      const project = threeDArtProjects[index]
      const nextProject = threeDArtProjects[index + 1]

      if (
        project.type === 'image' &&
        !project.fullWidth &&
        nextProject?.type === 'image' &&
        !nextProject.fullWidth
      ) {
        items.push(
          <div
            className="three-d-art-balanced-row"
            key={`${project.title}-${nextProject.title}`}
            style={{
              '--first-item-ratio': `${project.aspectRatio ?? 1}fr`,
              '--second-item-ratio': `${nextProject.aspectRatio ?? 1}fr`,
            }}
          >
            {renderThreeDArtCard(project)}
            {renderThreeDArtCard(nextProject)}
          </div>,
        )
        index += 2
      } else {
        items.push(renderThreeDArtCard(project))
        index += 1
      }
    }

    return items
  }

  const renderCharacterArtImage = (project) => {
    const src = `${import.meta.env.BASE_URL}${project.image}`

    return (
      <article
        className={`character-art-card${project.fullWidth ? ' character-art-card--full-width' : ''}`}
        key={project.title}
      >
        <button
          className="media-image-button"
          type="button"
          aria-label={`View full-screen image: ${project.alt}`}
          onClick={() => setFullscreenImage({ src, alt: project.alt })}
        >
          <img src={src} alt={project.alt} />
        </button>
        <div className="pixel-art-caption">
          <p>{project.description}</p>
        </div>
      </article>
    )
  }

  const renderCharacterArtMedia = (project) => {
    const src = `${import.meta.env.BASE_URL}${project.image}`

    return (
      <button
        className="media-image-button"
        type="button"
        aria-label={`View full-screen image: ${project.alt}`}
        onClick={() => setFullscreenImage({ src, alt: project.alt })}
      >
        <img src={src} alt={project.alt} />
      </button>
    )
  }

  const renderCharacterArtProjects = () => (
    <>
      {renderCharacterArtImage(characterArtProjects.spread)}
      <article className="character-art-card sketchfab-card" key="kelsey-action-pose">
        <iframe
          title="Kelsey - Action Pose"
          src="https://sketchfab.com/models/77a395e298fc4fdbbe1cab819e1c1a55/embed"
          allow="autoplay; fullscreen; xr-spatial-tracking; web-share"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </article>
      <div className="character-art-concept-row">
        {renderCharacterArtImage(characterArtProjects.fullRender)}
        <div className="character-art-concept-stack">
          <div className="character-art-concept-image character-art-concept-image--silhouettes">
            {renderCharacterArtMedia(characterArtProjects.silhouettes)}
          </div>
          <div className="character-art-concept-caption">
            <p>{characterArtProjects.silhouettes.description}</p>
          </div>
          <div className="character-art-concept-image character-art-concept-image--views">
            {renderCharacterArtMedia(characterArtProjects.frontAndSide)}
          </div>
          <div className="character-art-concept-caption character-art-concept-caption--views">
            <p>{characterArtProjects.frontAndSide.description}</p>
          </div>
        </div>
      </div>
      <div
        className="character-art-gif-row"
        style={{
          '--first-item-ratio': `${characterArtProjects.anatomySculpt.aspectRatio}fr`,
          '--second-item-ratio': `${characterArtProjects.templeWarrior.aspectRatio}fr`,
        }}
      >
        {renderCharacterArtImage(characterArtProjects.anatomySculpt)}
        {renderCharacterArtImage(characterArtProjects.templeWarrior)}
      </div>
    </>
  )

  const renderThreeDAnimationProjects = () =>
    threeDAnimationProjects.map((project) => (
      <article
        className={`animation-portfolio-card${project.fullWidth ? ' animation-portfolio-card--full-width' : ''}${project.type === 'model' ? ' animation-portfolio-card--portrait' : ''}`}
        key={project.title}
      >
        <iframe
          title={project.title}
          width={project.type === 'model' ? 800 : undefined}
          height={project.type === 'model' ? 800 : undefined}
          src={
            project.type === 'video'
              ? `https://www.youtube.com/embed/${project.videoId}`
              : project.embed
          }
          allow={
            project.type === 'video'
              ? 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
              : 'autoplay; fullscreen; xr-spatial-tracking'
          }
          allowFullScreen
          referrerPolicy={
            project.type === 'video' ? 'strict-origin-when-cross-origin' : undefined
          }
        />
        {project.description && (
          <div className="pixel-art-caption">
            <p>{project.description}</p>
          </div>
        )}
      </article>
    ))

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
    const isThreeDArt = category.slug === 'art'
    const isMusic = category.slug === 'music'
    const isThreeDAnimation = category.slug === 'animation'
    const isCharacterArt = category.slug === 'character-art'
    page = (
      <main
        className={`collection${isPixelArt ? ' pixel-art-collection' : ''}${isThreeDArt ? ' three-d-art-collection' : ''}${isMusic ? ' music-collection' : ''}${isThreeDAnimation ? ' animation-collection' : ''}${isCharacterArt ? ' character-art-collection' : ''}`}
      >
        <h1>{category.title}</h1>
        <div
          className={`project-grid${isPixelArt ? ' pixel-art-grid' : ''}${isThreeDArt ? ' three-d-art-grid' : ''}${isMusic ? ' music-grid' : ''}${isThreeDAnimation ? ' animation-portfolio-grid' : ''}${isCharacterArt ? ' character-art-grid' : ''}`}
        >
          {isThreeDAnimation
            ? renderThreeDAnimationProjects()
            : isCharacterArt
              ? renderCharacterArtProjects()
            : isMusic
            ? musicVideos.map((video) => (
                <article className="music-video-card" key={video.id}>
                  <iframe
                    title={video.title}
                    src={`https://www.youtube.com/embed/${video.id}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </article>
              ))
            : isPixelArt
            ? (
                <>
                  {pixelArtProjects
                    .filter((project) => !project.layout)
                    .map(renderPixelArtCard)}
                  <div className="pixel-art-feature-row">
                    {pixelArtProjects
                      .filter((project) => project.layout === 'feature')
                      .map(renderPixelArtCard)}
                    {renderPixelArtStack(
                      pixelArtProjects.filter((project) => project.layout === 'stack'),
                    )}
                  </div>
                  {pixelArtProjects
                    .filter((project) => project.layout === 'full-width')
                    .map(renderPixelArtCard)}
                </>
              )
            : isThreeDArt
            ? renderThreeDArtProjects()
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
