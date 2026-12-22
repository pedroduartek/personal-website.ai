import { Link } from 'react-router'
import ProjectHistory from '../../components/ProjectHistory'
import PageSEO from '../../components/seo/PageSEO'
import { projects } from '../../content/projects'
import calendarScreen from '../../images/off_work_calendar.webp'
import piquetScreen from '../../images/off_work_piquet.webp'
import requestsScreen from '../../images/off_work_requests.webp'

const screens = [
  {
    src: calendarScreen,
    caption: 'Team calendar',
    alt: 'Team calendar with vacations and on-call turns of made-up people',
  },
  {
    src: requestsScreen,
    caption: 'Requests to approve',
    alt: 'Requests waiting for approval, with the balance and who else is away',
  },
  {
    src: piquetScreen,
    caption: 'On-call rota',
    alt: 'On-call page with who is on call now, the next turns and the turns per person',
  },
]

const projectHighlights = [
  {
    title: 'Requests with the full picture',
    description:
      'The admin sees the days left, who else is away on those dates and any on-call turn before approving or rejecting.',
  },
  {
    title: 'A fair on-call rota',
    description:
      'Empty weeks are filled with the people who had the fewest turns, avoiding back-to-back turns when possible and anyone with an approved vacation.',
  },
  {
    title: 'Balances that explain themselves',
    description:
      'Pending days already count, holidays and weekends do not, and leftover days can move to the next year with a deadline.',
  },
  {
    title: 'Several companies, one deployment',
    description:
      'Each company has its own subdomain and its own rules, and changes show up live on open screens.',
  },
]

const projectPriorities = [
  {
    title: 'Nobody approves their own days',
    description:
      'Owners and admins ask for vacations like everyone else, and someone else has to approve them.',
  },
  {
    title: 'Safe sign-in on a free plan',
    description:
      'Owners and admins must use two-step verification, sign-in attempts are limited, and the costly part of protecting the password runs in the browser.',
  },
]

export default function OffWorkProjectPage() {
  const project = projects.find((p) => p.slug === 'off-work')
  if (!project) return null
  const liveSiteUrl = project.links?.demo ?? 'https://offwork.pt'

  return (
    <>
      <PageSEO
        title={`${project.title} - Vacation Booking App`}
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
              A Look Inside
            </h2>
            <p className="mb-4">
              These screens show a made-up company with made-up people.
            </p>
            <div className="grid gap-6">
              {screens.map((screen) => (
                <figure key={screen.caption} className="m-0">
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    width={1422}
                    height={800}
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

          <ProjectHistory history={project.history} />
        </div>
      </div>
    </>
  )
}
