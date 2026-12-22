import { CHAT_STREAM_API_URL, postJson, readApiError } from './apiClient'

export type ChatHistoryItem = { role: 'user' | 'assistant'; content: string }

/** How many of the last messages the chat API uses. */
export const HISTORY_MESSAGES = 6

/** An error whose message can be shown to the visitor. */
export class ChatError extends Error {}

const UNAVAILABLE =
  'Sorry, the chat service is unavailable right now. Please try again later.'
const BUSY = 'The chat is busy right now. Please wait a minute and try again.'
const SILENCE_MS = 30_000

function readWithTimeout<T>(read: Promise<T>) {
  let timer: ReturnType<typeof setTimeout>
  const silence = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new ChatError(UNAVAILABLE)), SILENCE_MS)
  })
  return Promise.race([read, silence]).finally(() => clearTimeout(timer))
}

/**
 * Asks the chat API. `onText` gets the text written so far, and the returned
 * answer is the final one, already checked by the API.
 */
export async function askChat(
  message: string,
  history: ChatHistoryItem[],
  onText: (text: string) => void,
): Promise<string> {
  const response = await postJson(CHAT_STREAM_API_URL, { message, history }, 2)
  if (!response.ok) {
    throw new ChatError(
      await readApiError(
        response,
        response.status === 429 ? BUSY : UNAVAILABLE,
      ),
    )
  }
  if (!response.body) throw new ChatError(UNAVAILABLE)

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let text = ''
  while (true) {
    const { done, value } = await readWithTimeout(reader.read())
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const events = buffer.split('\n\n')
    buffer = events.pop() ?? ''
    for (const event of events) {
      if (!event.startsWith('data: ')) continue
      const data = JSON.parse(event.slice('data: '.length)) as {
        token?: string
        done?: boolean
        answer?: string
      }
      if (data.done && data.answer) return data.answer
      if (data.token) {
        text += data.token
        onText(text)
      }
    }
  }
  // The connection ended before the final answer.
  throw new ChatError(UNAVAILABLE)
}
