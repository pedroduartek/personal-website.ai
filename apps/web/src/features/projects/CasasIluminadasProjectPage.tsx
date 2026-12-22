import { Link } from 'react-router'
import GithubButton from '../../components/GithubButton'
import ProjectHistory from '../../components/ProjectHistory'
import PageSEO from '../../components/seo/PageSEO'
import { projects } from '../../content/projects'
import houseScreen from '../../images/casas_iluminadas_casa.webp'
import homeScreen from '../../images/casas_iluminadas_home.webp'
import firstHomeScreen from '../../images/casas_iluminadas_home_first.webp'
import homeTop from '../../images/casas_iluminadas_home_top.webp'
import listScreen from '../../images/casas_iluminadas_lista.webp'
import mapScreen from '../../images/casas_iluminadas_mapa.webp'

const phoneScreens = [
  {
    src: homeScreen,
    caption: 'Homepage',
    alt: 'Casas Iluminadas homepage on a phone with the top-rated houses',
  },
  {
    src: mapScreen,
    caption: 'Map',
    alt: 'Casas Iluminadas map on a phone with house pins near the visitor',
  },
  {
    src: listScreen,
    caption: 'Houses nearby',
    alt: 'Casas Iluminadas list of houses nearby with a radius filter',
  },
  {
    src: houseScreen,
    caption: 'House page',
    alt: 'Casas Iluminadas house page with photos, rating and directions',
  },
]

const projectHighlights = [
  {
    title: 'Made for a phone at night',
    description:
      'A full-screen map that opens on your location, a list sorted by distance or rating within a chosen radius, and one tap to open the route in the phone’s own maps app. The look switches between Christmas and Halloween with the season.',
  },
  {
    title: 'A camera inside the site',
    description:
      'Photos and clips of up to 5 seconds are taken without leaving the page. Gallery clips are re-recorded in the browser through a canvas, which drops sound and location data, and the server refuses any clip that still has an audio track.',
  },
  {
    title: 'Open to anyone, hard to abuse',
    description:
      'No accounts, so every write is guarded instead: Turnstile verified on the server, per-network rate limits, a spam filter for links, phone numbers and ads, repeated-comment blocking, community reports, and a moderation board with an approval mode.',
  },
  {
    title: 'A contest every season',
    description:
      'Ratings close on Christmas Eve or Halloween night, with a countdown on the homepage. The best rated house wins, the ranking is published, and every house gets a picture of its place to share.',
  },
  {
    title: 'Pins that grow with the votes',
    description:
      'Each house is a Christmas tree or a pumpkin on the map, with 10 decoration levels that go up with its ratings, comments and shares.',
  },
  {
    title: 'Private by default',
    description:
      'Photos are re-encoded on the phone and the server strips every metadata segment before storing them. Raw IPs and device ids are never stored, only salted hashes. There are no cookies, and visits are counted with Cloudflare Web Analytics, which does not identify anyone.',
  },
]

const projectPriorities = [
  {
    title: 'Free to run, with no surprise bill',
    description:
      'The whole site runs on Cloudflare’s free tier. Hard ceilings on storage and daily uploads refuse new media before anything is written, well before the limits, so a viral night or an attack can never turn into an invoice.',
  },
  {
    title: 'Shareable links that sell the house',
    description:
      'Each house link gets its own preview, built in the Worker with HTMLRewriter, with the house photo, rating and address, so a link dropped in a group chat already shows why it is worth the drive.',
  },
]

export default function CasasIluminadasProjectPage() {
  const project = projects.find((p) => p.slug === 'casas-iluminadas')
  if (!project) return null
  const githubUrl = project.links?.github
  const liveSiteUrl = project.links?.demo

  return (
    <>
      <PageSEO
        title={`${project.title} - Community Map of Decorated Houses`}
        description={project.description}
        url={
          typeof window !== 'undefined'
            ? window.location.href
            : `https://www.pedroduartek.com/projects/${project.slug}`
        }
      />

      <div className="container mx-auto px-4 py-8 animate-slide-down md:py-16">
        <Link
          to="/projects"
          className="theme-button-secondary mb-6 inline-flex items-center gap-2"
        >
          <span>←</span> Back to projects
        </Link>

        <h1 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
          {project.title}
        </h1>

        <div className="mb-4 flex items-center gap-3 text-sm text-foreground-subtle">
          <time>
            {project.startDate &&
              new Date(project.startDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
              })}
          </time>
        </div>

        <p className="mb-4 text-lg text-foreground-subtle md:text-xl">
          {project.description}
        </p>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <a
            href={liveSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mr-5 inline-flex items-center gap-2 rounded-lg border border-brand-700 bg-brand px-4 py-2 text-center text-white font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg focus:outline-hidden focus:ring-2 focus:ring-brand/50 transform origin-left scale-110"
            aria-label="Visit live site"
          >
            Visit live site
          </a>
          {githubUrl && (
            <GithubButton
              href={githubUrl}
              ariaLabel="View repository on GitHub"
            >
              View on GitHub
            </GithubButton>
          )}
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800 dark:bg-blue-900 dark:text-blue-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="theme-prose">
          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              Why This Project Exists
            </h2>
            <p className="mb-4">{project.problem}</p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              How I Built It
            </h2>
            <p className="mb-4">{project.approach}</p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              On a Phone
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {phoneScreens.map((screen) => (
                <figure key={screen.caption} className="m-0">
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    width={786}
                    height={1704}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full rounded-2xl border border-border"
                  />
                  <figcaption className="mt-2 text-center text-sm text-foreground-muted">
                    {screen.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              What It Includes
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {projectHighlights.map((card) => (
                <div key={card.title} className="theme-card p-5">
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {card.title}
                  </h3>
                  <p className="text-sm text-foreground-muted">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              What Mattered Most
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {projectPriorities.map((card) => (
                <div key={card.title} className="theme-card p-5">
                  <h3 className="mb-2 text-lg font-semibold text-foreground">
                    {card.title}
                  </h3>
                  <p className="text-sm text-foreground-muted">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              An Interesting Problem: The Browser’s Own Dark Mode
            </h2>
            <p className="mb-4">
              The site already has a dark design, yet on one Samsung phone the
              colors came out washed and wrong while an identical phone looked
              right. The difference was a browser setting: Samsung Internet’s
              dark mode repaints pages it believes are light, and it guessed
              wrong.
            </p>
            <p className="mb-4">
              Declaring the page as dark only, with the color-scheme meta tag
              and CSS property, tells the browser there is nothing to invert, so
              every visitor sees the same colors whatever their browser
              settings.
            </p>
          </section>

          <ProjectHistory
            history={project.history}
            comparison={{
              before: {
                src: firstHomeScreen,
                alt: 'First homepage, still called Casas de Natal',
              },
              after: {
                src: homeTop,
                alt: 'Casas Iluminadas homepage today',
              },
            }}
          />
        </div>
      </div>
    </>
  )
}
