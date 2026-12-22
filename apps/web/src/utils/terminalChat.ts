import type { ChatHistoryItem } from './chatStream'

const STORAGE_KEY = 'terminal-chat'
const MAX_MESSAGES = 40

type TerminalLine = { text: string; type: 'in' | 'out' }

export type TerminalChat = { history: ChatHistoryItem[]; chatMode: boolean }

/** The terminal chat of this tab. Other commands and email drafts are never stored. */
export function loadTerminalChat(): TerminalChat {
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null')
    if (Array.isArray(stored?.history) && stored.history.length > 0) {
      return { history: stored.history, chatMode: stored.chatMode === true }
    }
  } catch {
    // Storage can be blocked. The chat then starts empty.
  }
  return { history: [], chatMode: false }
}

export function saveTerminalChat({ history, chatMode }: TerminalChat) {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ history: history.slice(-MAX_MESSAGES), chatMode }),
    )
  } catch {
    // The chat still works, without surviving a reload.
  }
}

/** The stored chat as terminal lines, so the visitor sees what is remembered. */
export function terminalChatLines({ history, chatMode }: TerminalChat) {
  const lines = history.flatMap<TerminalLine>(({ role, content }) =>
    role === 'user'
      ? [{ text: `> ${content}`, type: 'in' }]
      : content.split('\n').map((text) => ({ text, type: 'out' })),
  )
  if (chatMode) {
    lines.push({
      text: 'Chat mode — type your message. Type `exit` to leave.',
      type: 'out',
    })
  }
  return lines.map((line, index) => ({ ...line, id: index + 1 }))
}
