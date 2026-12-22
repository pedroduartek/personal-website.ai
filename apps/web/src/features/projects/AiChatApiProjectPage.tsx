import { Link } from 'react-router'
import GithubButton from '../../components/GithubButton'
import ProjectHistory from '../../components/ProjectHistory'
import PageSEO from '../../components/seo/PageSEO'
import { projects } from '../../content/projects'

export default function AiChatApiProjectPage() {
  const project = projects.find((p) => p.slug === 'ai-chat-api')
  if (!project) return null
  return (
    <>
      <PageSEO
        title={`${project.title} - Serverless Conversational AI`}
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

        {/* Date */}
        <div className="mb-4 flex items-center gap-3 text-sm text-foreground-subtle">
          <time>
            {project.startDate &&
              new Date(project.startDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
              })}
            {project.endDate &&
              ` — ${new Date(project.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}`}
          </time>
        </div>

        <p className="mb-4 text-lg text-foreground-subtle md:text-xl">
          {project.description}
        </p>

        <div className="mb-8">
          <GithubButton
            href={project.links?.github}
            ariaLabel="View repository on GitHub"
          >
            View on GitHub
          </GithubButton>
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
          {/* Motivation */}
          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              Motivation
            </h2>
            <p className="mb-4">
              I wanted an assistant that answers from my real background. The
              first version was a self-hosted .NET API with Ollama on a single
              VPS. It worked, but it meant paying for and looking after a server
              just for a personal website, so I rewrote it as a Cloudflare
              Worker that runs in the free plan.
            </p>
          </section>

          {/* What It Does */}
          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              What It Does
            </h2>
            <p className="mb-4">
              Every response is grounded in facts about my career, skills,
              projects, and contact info, built from the content of this website
              on every deploy. If the model can't answer from them, it says so
              and points to the contact form instead of guessing.
            </p>

            <div className="space-y-3">
              <div className="theme-card p-4">
                <p>
                  <span className="inline-block rounded-sm border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
                    POST /chat
                  </span>{' '}
                  Accepts a message and the last ones of the conversation, adds
                  the facts to the prompt, calls Gemma 4 on Workers AI (Llama
                  3.3 is the backup), and returns a JSON answer.
                </p>
              </div>

              <div className="theme-card p-4">
                <p>
                  <span className="inline-block rounded-sm border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
                    POST /chat/stream
                  </span>{' '}
                  Same flow but streams tokens back over Server-Sent Events for
                  a real-time typing experience.
                </p>
              </div>

              <div className="theme-card p-4">
                <p>
                  <span className="inline-block rounded-sm border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
                    GET /health
                  </span>{' '}
                  Readiness check used by the website and by my production
                  monitor.
                </p>
              </div>

              <div className="theme-card p-4">
                <p>
                  <span className="inline-block rounded-sm border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
                    POST /email
                  </span>{' '}
                  Accepts structured contact-form payloads, verifies a
                  Cloudflare Turnstile token server-side, and only then relays
                  the message through SMTP.
                </p>
              </div>
            </div>
          </section>

          {/* Architecture Highlights */}
          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              Architecture Highlights
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="theme-card p-5">
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  Small by design
                </h3>
                <p className="text-sm text-foreground-muted">
                  One Worker with a module per job: chat, email, rate limits,
                  and logging. No framework, and a single runtime dependency.
                </p>
              </div>

              <div className="theme-card p-5">
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  Knowledge-base augmentation
                </h3>
                <p className="text-sm text-foreground-muted">
                  The system prompt includes facts built from the content of
                  this website, so the model receives the right context without
                  fine-tuning.
                </p>
              </div>

              <div className="theme-card p-5">
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  Streaming support
                </h3>
                <p className="text-sm text-foreground-muted">
                  The streaming endpoint re-emits model tokens as SSE events,
                  keeping memory usage low and time-to-first-token fast.
                </p>
              </div>

              <div className="theme-card p-5">
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  Resilience
                </h3>
                <p className="text-sm text-foreground-muted">
                  Exact rate limits per visitor with a Durable Object,
                  Cloudflare Turnstile on the email path, a clear message when
                  the free daily allocation runs out, and structured logs in
                  Grafana Loki.
                </p>
              </div>
            </div>
          </section>

          {/* Infrastructure */}
          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              Infrastructure
            </h2>
            <p className="mb-4">
              Runs on Cloudflare Workers, with the model on Workers AI, so there
              is no server, container, or certificate to maintain. A deploy is
              one command, which runs the type checks and tests first. The .NET
              version is still available in the repository at the dotnet-ollama
              tag.
            </p>
          </section>

          {/* Testing */}
          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">
              Testing
            </h2>
            <div className="theme-card p-6">
              <p className="text-foreground-muted">
                Tests run inside the Workers runtime and cover every endpoint,
                the answer cleanup, the rate limits, and the email delivery,
                with a fake model and a fake mail server. That keeps the suite
                fast and deterministic.
              </p>
            </div>
          </section>

          <ProjectHistory history={project.history} />
        </div>
      </div>
    </>
  )
}
