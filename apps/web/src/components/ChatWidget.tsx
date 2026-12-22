import type React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useChatAvailability } from '../hooks/useChatAvailability'
import {
  askChat,
  ChatError,
  type ChatHistoryItem,
  HISTORY_MESSAGES,
} from '../utils/chatStream'
import { OPEN_CHAT_WIDGET_EVENT } from '../utils/chatWidget'
import ChatText from './ChatText'
import ThinkingIndicator from './ThinkingIndicator'

type Message = {
  id: number
  text: string
  from: 'user' | 'bot'
  /** Not an answer, so it is not sent back as conversation history. */
  error?: boolean
}

const STORAGE_KEY = 'chat-messages'
const UNAVAILABLE =
  'Sorry, the chat service is unavailable right now. Please try again later.'
const SUGGESTIONS = [
  'What does Pedro do at Enhesa?',
  'Which projects has he built?',
  'What is his experience with Kafka?',
  'How can I contact him?',
]

function loadMessages(): Message[] {
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(stored) ? stored : []
  } catch {
    return []
  }
}

let hasPlayedChatBounceThisPage = false

// Resize constraints
const MIN_WIDTH = 320
const MIN_HEIGHT = 300
const MAX_WIDTH = 800
const MAX_HEIGHT = 800
const DEFAULT_WIDTH = 380
const DEFAULT_HEIGHT = 500

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [hasEntered, setHasEntered] = useState(false)
  const [playBounce, setPlayBounce] = useState(false)
  const [animationDone, setAnimationDone] = useState(false)
  // keep drawer mounted during exit animation
  const [renderDrawer, setRenderDrawer] = useState(open)
  const apiHealthy = useChatAvailability()
  const [messages, setMessages] = useState<Message[]>(loadMessages)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const returnFocus = useRef(false)
  const conversation = useRef(0)
  const [partial, setPartial] = useState('')
  const [awaitingReply, setAwaitingReply] = useState(false)
  const [showNote, setShowNote] = useState(true)

  // --- Resize state (desktop only) ---
  const [chatSize, setChatSize] = useState({
    w: DEFAULT_WIDTH,
    h: DEFAULT_HEIGHT,
  })
  const resizing = useRef<{
    edge: string
    startX: number
    startY: number
    startW: number
    startH: number
  } | null>(null)

  const isDesktop = useCallback(() => window.innerWidth >= 768, [])

  const onResizeStart = useCallback(
    (edge: string) => (e: React.MouseEvent) => {
      if (!isDesktop()) return
      e.preventDefault()
      resizing.current = {
        edge,
        startX: e.clientX,
        startY: e.clientY,
        startW: chatSize.w,
        startH: chatSize.h,
      }

      const onMouseMove = (ev: MouseEvent) => {
        if (!resizing.current) return
        const { edge, startX, startY, startW, startH } = resizing.current
        let newW = startW
        let newH = startH
        if (edge.includes('left')) {
          newW = Math.min(
            MAX_WIDTH,
            Math.max(MIN_WIDTH, startW - (ev.clientX - startX)),
          )
        }
        if (edge.includes('top')) {
          newH = Math.min(
            MAX_HEIGHT,
            Math.max(MIN_HEIGHT, startH - (ev.clientY - startY)),
          )
        }
        setChatSize({ w: newW, h: newH })
      }

      const onMouseUp = () => {
        resizing.current = null
        document.removeEventListener('mousemove', onMouseMove)
        document.removeEventListener('mouseup', onMouseUp)
        document.body.style.cursor = ''
        document.body.style.userSelect = ''
      }

      document.addEventListener('mousemove', onMouseMove)
      document.addEventListener('mouseup', onMouseUp)
      document.body.style.userSelect = 'none'
    },
    [chatSize, isDesktop],
  )

  function addMessage(message: Omit<Message, 'id'>) {
    setMessages((all) => [
      ...all,
      { ...message, id: (all.at(-1)?.id ?? 0) + 1 },
    ])
  }

  async function send(question = input) {
    const text = question.trim()
    if (awaitingReply || !text) return
    const history: ChatHistoryItem[] = messages
      .filter((m) => !m.error)
      .slice(-HISTORY_MESSAGES)
      .map((m) => ({
        role: m.from === 'user' ? 'user' : 'assistant',
        content: m.text,
      }))
    const current = conversation.current
    addMessage({ text, from: 'user' })
    setInput('')
    setAwaitingReply(true)
    try {
      const reply = await askChat(text, history, (written) => {
        if (current === conversation.current) setPartial(written)
      })
      if (current !== conversation.current) return
      addMessage({ text: reply, from: 'bot' })
    } catch (err: unknown) {
      console.error('ChatWidget error:', err)
      if (current !== conversation.current) return
      addMessage({
        text: err instanceof ChatError ? err.message : UNAVAILABLE,
        from: 'bot',
        error: true,
      })
    }
    setPartial('')
    setAwaitingReply(false)
  }

  function startOver() {
    conversation.current++
    setMessages([])
    setPartial('')
    setAwaitingReply(false)
    inputRef.current?.focus()
  }

  function close() {
    returnFocus.current = true
    setOpen(false)
  }

  // The button is only on the page again once the chat is closed.
  useEffect(() => {
    if (open || !returnFocus.current) return
    returnFocus.current = false
    buttonRef.current?.focus()
  }, [open])

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)))
    } catch {
      // Storage can be blocked. The chat still works, without surviving a reload.
    }
  }, [messages])

  const scrollToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
    const el = containerRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior })
  }, [])

  // Focus input when opening
  useEffect(() => {
    // Only autofocus on desktop; on mobile let the user tap the input explicitly
    if (!open || !isDesktop()) return
    const timer = setTimeout(() => inputRef.current?.focus(), 50)
    return () => clearTimeout(timer)
  }, [open, isDesktop])

  // Keep drawer mounted briefly when closing to allow exit animation
  useEffect(() => {
    if (open) {
      setRenderDrawer(true)
      return
    }
    // when closing, wait for the exit transition to finish
    const t = setTimeout(() => setRenderDrawer(false), 260)
    return () => clearTimeout(t)
  }, [open])

  // Always follow the latest visible state, including the thinking indicator.
  useEffect(() => {
    if (messages.length === 0 && !awaitingReply) return
    scrollToBottom(partial ? 'auto' : 'smooth')
  }, [messages, awaitingReply, partial, scrollToBottom])

  // Trigger the entrance animation after a short delay once API is healthy
  useEffect(() => {
    if (apiHealthy !== true) return
    const timer = setTimeout(() => setHasEntered(true), 500)
    return () => clearTimeout(timer)
  }, [apiHealthy])

  useEffect(() => {
    if (!hasEntered || hasPlayedChatBounceThisPage) return
    setPlayBounce(true)
  }, [hasEntered])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const openWidget = () => {
      setHasEntered(true)
      setAnimationDone(true)
      setPlayBounce(false)
      hasPlayedChatBounceThisPage = true
      setOpen(true)
    }

    window.addEventListener(OPEN_CHAT_WIDGET_EVENT, openWidget)

    return () => {
      window.removeEventListener(OPEN_CHAT_WIDGET_EVENT, openWidget)
    }
  }, [])

  // Don't render anything until health check passes
  if (apiHealthy !== true) return null

  return (
    <>
      {/* Floating Button (only when closed) */}
      {!open && (
        <button
          ref={buttonRef}
          type="button"
          aria-label="Open chat"
          onClick={() => setOpen(true)}
          onAnimationEnd={() => {
            setAnimationDone(true)
            if (playBounce) {
              hasPlayedChatBounceThisPage = true
              setPlayBounce(false)
            }
          }}
          className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-chat text-white shadow-lg ${
            !hasEntered
              ? 'translate-y-[calc(-100vh-60px)] opacity-0'
              : playBounce
                ? 'animate-drop-bounce'
                : 'translate-y-0 opacity-100'
          } ${
            animationDone
              ? 'transition-all duration-200 hover:scale-110 hover:shadow-xl hover:shadow-chat/30'
              : ''
          }`}
        >
          <svg
            className="h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12Z" />
            <path d="M9 12h.01M13 12h.01M17 12h.01" />
          </svg>
        </button>
      )}

      {/* Chat Drawer */}
      {renderDrawer && (
        <div
          role="dialog"
          aria-label="Chat"
          onKeyDown={(e) => {
            if (e.key === 'Escape') close()
          }}
          className={`fixed right-3 bottom-3 z-50 flex max-w-full md:right-6 md:bottom-6 origin-bottom-right transform-gpu flex-col overflow-hidden rounded-lg border-[3px] border-chat bg-surface-strong shadow-xl transition-[pointer-events] duration-[1ms] ease-linear ${
            open
              ? 'pointer-events-auto animate-drawer-in'
              : 'pointer-events-none animate-drawer-out'
          }`}
          style={{
            ...(isDesktop()
              ? {
                  width: chatSize.w,
                  height: chatSize.h,
                  maxHeight: 'calc(100dvh - 3rem)',
                }
              : {
                  width: 'calc(100% - 1.5rem)',
                  height: 'min(75dvh, 600px)',
                }),
          }}
        >
          {/* Resize handles — desktop only */}
          {isDesktop() && (
            <>
              {/* Top-left corner */}
              <div
                onMouseDown={onResizeStart('top-left')}
                className="absolute -top-1 -left-1 z-10 h-4 w-4 cursor-nwse-resize"
              />
              {/* Top edge */}
              <div
                onMouseDown={onResizeStart('top')}
                className="absolute -top-1 left-3 right-0 z-10 h-2 cursor-ns-resize"
              />
              {/* Left edge */}
              <div
                onMouseDown={onResizeStart('left')}
                className="absolute top-3 -left-1 bottom-0 z-10 w-2 cursor-ew-resize"
              />
            </>
          )}
          <div className="flex items-center justify-between border-b border-border px-3 py-2">
            <div className="text-sm font-medium text-foreground">Chat</div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={startOver}
                className="mr-2 ml-auto rounded-sm p-1 text-xs text-foreground-muted hover:text-foreground"
              >
                New chat
              </button>
            )}
            <button
              type="button"
              onClick={close}
              className="rounded-sm p-1 text-foreground-muted hover:text-foreground"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>
          {showNote && (
            <div className="relative border-t border-yellow-700/20 bg-yellow-700/10 px-3 py-2 pr-10 text-xs text-amber-800 dark:text-yellow-100">
              <strong className="font-medium">Note: </strong>
              Answers are written by AI from the content of this website and may
              be wrong. Questions are logged.
              <button
                type="button"
                aria-label="Dismiss note"
                onClick={() => setShowNote(false)}
                className="absolute right-2 top-2 rounded-sm p-1 text-amber-700 hover:text-amber-900 dark:text-yellow-200 dark:hover:text-white"
              >
                ✕
              </button>
            </div>
          )}
          <div className="relative flex min-h-0 flex-1 basis-0 flex-col gap-2 overflow-hidden p-3">
            <div
              ref={containerRef}
              role="log"
              aria-busy={awaitingReply}
              className="flex-1 overflow-auto overflow-x-hidden custom-scrollbar pr-[5px]"
            >
              <div className="flex flex-col gap-2">
                {messages.length === 0 && (
                  <div className="text-sm text-foreground-subtle">
                    I'm Pedro's AI assistant. Ask me anything about his
                    experience, skills, projects, or background.
                    <div className="mt-3 flex flex-col items-start gap-2">
                      {SUGGESTIONS.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => send(question)}
                          className="rounded-full border border-border px-3 py-1.5 text-left text-foreground-muted transition hover:border-chat hover:text-foreground"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`max-w-[85%] rounded-lg p-2 text-sm wrap-break-word whitespace-pre-wrap ${
                      m.from === 'user'
                        ? 'ml-auto bg-indigo-700 text-white'
                        : 'bg-surface-muted text-foreground-muted'
                    }`}
                  >
                    {m.from === 'bot' ? (
                      <ChatText
                        text={m.text}
                        onNavigate={() => setOpen(false)}
                      />
                    ) : (
                      m.text
                    )}
                  </div>
                ))}
                {partial && (
                  <div className="max-w-[85%] rounded-lg bg-surface-muted p-2 text-sm wrap-break-word whitespace-pre-wrap text-foreground-muted">
                    <ChatText
                      text={partial}
                      onNavigate={() => setOpen(false)}
                    />
                  </div>
                )}
                {awaitingReply && !partial && (
                  <output
                    aria-live="polite"
                    className="max-w-[80%] self-start rounded-lg bg-surface-muted p-2 text-sm text-foreground-subtle w-fit"
                  >
                    <ThinkingIndicator
                      label="AI is thinking..."
                      className="inline-block font-medium tracking-[0.01em]"
                    />
                  </output>
                )}
              </div>
            </div>

            <div className="mt-2 flex gap-2">
              <div className="relative w-full">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value.slice(0, 500))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      send()
                    }
                  }}
                  maxLength={500}
                  placeholder={
                    awaitingReply ? 'Waiting for reply...' : 'Type a message...'
                  }
                  disabled={awaitingReply}
                  className={`theme-input rounded-sm px-3 py-2 ${awaitingReply ? 'opacity-70' : ''}`}
                />
                {input.length > 400 && (
                  <span
                    className={`absolute right-2 -top-5 text-xs ${input.length >= 500 ? 'text-red-500 dark:text-red-400' : 'text-foreground-subtle'}`}
                  >
                    {input.length}/500
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => send()}
                disabled={awaitingReply}
                className={`rounded bg-chat px-3 py-2 text-sm font-medium text-white transition ${
                  awaitingReply
                    ? 'cursor-not-allowed opacity-70'
                    : 'hover:brightness-110'
                }`}
              >
                {awaitingReply ? (
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    role="img"
                  >
                    <title>Loading</title>
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  'Send'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
