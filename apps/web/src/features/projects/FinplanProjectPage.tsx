import { Link } from 'react-router'
import GithubButton from '../../components/GithubButton'
import ProjectHistory from '../../components/ProjectHistory'
import PageSEO from '../../components/seo/PageSEO'
import { projects } from '../../content/projects'
import analysisScreen from '../../images/finplan_analysis.webp'
import dashboardScreen from '../../images/finplan_dashboard.webp'
import projectionScreen from '../../images/finplan_projection.webp'

const screens = [
  {
    src: dashboardScreen,
    caption: 'Dashboard',
    alt: 'Finplan dashboard with net worth, accounts and goals, using made-up data',
  },
  {
    src: projectionScreen,
    caption: 'Projection',
    alt: 'Finplan projection comparing two scenarios until 2041, using made-up data',
  },
  {
    src: analysisScreen,
    caption: 'Analysis',
    alt: 'Finplan analysis with the savings rate of each month, using made-up data',
  },
]

const projectHighlights = [
  {
    title: 'A monthly close',
    description:
      'Once a month you type what came in, what went out and the balance of each account. A closed month is history: nothing changed later rewrites it.',
  },
  {
    title: 'Assumptions with a start date',
    description:
      'A budget rule says how much a category is from a given month on, and how it grows. Changing your mind adds a new rule, so the past stays as it was.',
  },
  {
    title: 'Scenarios that store only the difference',
    description:
      'A scenario inherits the base plan and keeps only what changes, so two plans can be compared on the same chart without copying anything.',
  },
  {
    title: 'Loans, goals and a year review',
    description:
      'Loans can be repaid early in each scenario to compare interest and fees, goals show the month the projection reaches them, and a closed year is compared with its plan.',
  },
]

const projectPriorities = [
  {
    title: 'Private by design',
    description:
      'The data is one JSON file that lives outside the repository. The local server answers only to the same computer, and in the cloud every request is checked against the list of allowed emails.',
  },
  {
    title: 'Hard to lose data',
    description:
      'Each save is atomic, refuses to overwrite a newer version, and keeps the previous one. Any backup can be restored from the app.',
  },
]

export default function FinplanProjectPage() {
  const project = projects.find((p) => p.slug === 'finplan')
  if (!project) return null
  const githubUrl = project.links?.github

  return (
    <>
      <PageSEO
        title={`${project.title} - Household Finance Planner`}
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
              A Look Inside
            </h2>
            <p className="mb-4">
              The interface is in Portuguese. These screens use the made-up
              household that comes with the app.
            </p>
            <div className="grid gap-6">
              {screens.map((screen) => (
                <figure key={screen.caption} className="m-0">
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    width={1440}
                    height={810}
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
