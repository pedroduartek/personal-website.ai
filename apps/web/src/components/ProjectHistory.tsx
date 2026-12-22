import type { MediaAsset, ProjectMilestone } from '../content/types'

type Comparison = { before: MediaAsset; after: MediaAsset }

type ProjectHistoryProps = {
  history?: ProjectMilestone[]
  comparison?: Comparison
}

export default function ProjectHistory({
  history,
  comparison,
}: ProjectHistoryProps) {
  if (!history?.length) return null

  return (
    <section className="mb-12">
      <h2 className="mb-4 text-2xl font-semibold text-foreground">
        How It Changed
      </h2>
      <ol className="list-none space-y-6 border-l border-border pl-6">
        {history.map((milestone) => (
          <li key={milestone.title}>
            <time
              dateTime={milestone.date}
              className="text-sm text-foreground-subtle"
            >
              {new Date(`${milestone.date}-01T00:00:00`).toLocaleDateString(
                'en-US',
                { year: 'numeric', month: 'long' },
              )}
            </time>
            <h3 className="mt-1 mb-1 text-lg font-semibold text-foreground">
              {milestone.title}
            </h3>
            <p className="text-foreground-muted">{milestone.description}</p>
          </li>
        ))}
      </ol>
      {comparison && (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            { label: 'Before', image: comparison.before },
            { label: 'Now', image: comparison.after },
          ].map(({ label, image }) => (
            <figure key={label} className="m-0">
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className="mx-auto max-h-[32rem] w-auto max-w-full rounded-xl border border-border"
              />
              <figcaption className="mt-2 text-center text-sm text-foreground-subtle">
                {label}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}
