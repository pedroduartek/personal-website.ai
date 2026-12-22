import type { ReactNode } from 'react'
import { Link } from 'react-router'

const STATIC_ROUTES = new Set([
  '/about',
  '/experience',
  '/projects',
  '/education',
  '/conferences',
  '/skills',
  '/contact',
  '/cv',
])
const SITE = /^https?:\/\/(www\.)?pedroduartek\.com(?=\/|$)/i

// **bold**, [label](url), full URL, email, known domain without https, /path
const TOKEN =
  /\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)|(https?:\/\/[^\s<>()]+)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|(?<![\w/.@-])((?:www\.)?(?:linkedin|github|pedroduartek)\.com(?:\/[^\s<>()]*)?)|(?<![\w/.#])(\/[a-z][\w/-]*)/gi

function internalPath(url: string) {
  const path = url.replace(SITE, '').split(/[?#]/)[0].replace(/\/$/, '')
  if (!path.startsWith('/')) return null
  return STATIC_ROUTES.has(path) ||
    /^\/(projects|experience)\/[\w-]+$/.test(path)
    ? path
    : null
}

function parseInline(text: string, onNavigate: () => void): ReactNode[] {
  const nodes: ReactNode[] = []
  let last = 0

  const link = (href: string, label: string, key: number) => {
    const path = internalPath(href)
    const className = 'text-blue-600 underline dark:text-indigo-300'
    return path ? (
      <Link key={key} to={path} className={className} onClick={onNavigate}>
        {label}
      </Link>
    ) : (
      <a
        key={key}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {label}
      </a>
    )
  }

  for (const match of text.matchAll(TOKEN)) {
    const [whole, bold, label, target, url, email, domain, path] = match
    // A sentence often ends right after a link.
    const punctuation = (url ?? domain)?.match(/[.,;:!?'"*]+$/)?.[0] ?? ''
    const clean = whole.slice(0, whole.length - punctuation.length)
    let node: ReactNode = null
    if (bold) {
      node = <strong key={match.index}>{parseInline(bold, onNavigate)}</strong>
    } else if (label) {
      node =
        target.startsWith('/') && !internalPath(target)
          ? label
          : link(target, label, match.index)
    } else if (url) {
      node = link(
        clean,
        clean.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
        match.index,
      )
    } else if (email) {
      node = link(`mailto:${email}`, email, match.index)
    } else if (domain) {
      node = link(`https://${clean}`, clean, match.index)
    } else if (path && internalPath(path)) {
      node = link(path, path, match.index)
    }
    if (node === null) continue
    if (match.index > last) nodes.push(text.slice(last, match.index))
    nodes.push(node)
    last = match.index + clean.length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

/** A chat answer: plain text with links, bold and "- " lists. */
export default function ChatText({
  text,
  onNavigate,
}: {
  text: string
  onNavigate: () => void
}) {
  const blocks: { list: boolean; lines: string[] }[] = []
  for (const line of text.split('\n')) {
    const item = line.match(/^\s*[-*•]\s+(.*)/)
    const block = blocks[blocks.length - 1]
    if (block && block.list === !!item) block.lines.push(item ? item[1] : line)
    else blocks.push({ list: !!item, lines: [item ? item[1] : line] })
  }

  return blocks.map((block, index) => {
    const key = `${index}-${block.list}`
    if (block.list) {
      return (
        <ul key={key} className="my-1 list-disc space-y-0.5 pl-4">
          {block.lines.map((line, i) => (
            <li key={`${i}-${line}`}>{parseInline(line, onNavigate)}</li>
          ))}
        </ul>
      )
    }
    const content = block.lines.join('\n').trim()
    return content ? (
      <div key={key}>{parseInline(content, onNavigate)}</div>
    ) : null
  })
}
