import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../hooks/useChatAvailability', () => ({
  useChatAvailability: () => true,
}))

vi.mock('../utils/apiClient', async () => {
  const actual = await vi.importActual('../utils/apiClient')

  return {
    ...actual,
    postJson: vi.fn(),
    readApiError: vi.fn(),
  }
})

import ChatWidget from '../components/ChatWidget'
import { postJson, readApiError } from '../utils/apiClient'

const originalScrollTo = Element.prototype.scrollTo

describe('ChatWidget behavior', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
    Element.prototype.scrollTo = vi.fn()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    Element.prototype.scrollTo = originalScrollTo
  })

  it('opens the drawer and lets the visitor dismiss the note', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <ChatWidget />
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('button', { name: /open chat/i }))

    expect(screen.getByText(/^Chat$/)).toBeInTheDocument()
    expect(screen.getByText(/Answers are written by AI/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /dismiss note/i }))

    await waitFor(() => {
      expect(
        screen.queryByText(/Answers are written by AI/i),
      ).not.toBeInTheDocument()
    })
  })

  function reply(...events: object[]) {
    return new Response(
      events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join(''),
      { headers: { 'content-type': 'text/event-stream' } },
    )
  }

  async function ask(question: string) {
    const user = userEvent.setup()
    if (screen.queryByRole('button', { name: /open chat/i })) {
      await user.click(screen.getByRole('button', { name: /open chat/i }))
    }
    await user.type(screen.getByPlaceholderText(/type a message/i), question)
    await user.click(screen.getByRole('button', { name: /^send$/i }))
    return user
  }

  function renderWidget() {
    return render(
      <MemoryRouter>
        <ChatWidget />
      </MemoryRouter>,
    )
  }

  it('shows answers with internal, external and email links', async () => {
    vi.mocked(postJson).mockResolvedValue(
      reply({
        done: true,
        answer:
          'He works in C#/.NET. **LinkedIn:** https://www.linkedin.com/in/pedroduartek/.\n- github.com/pedroduartek\n- pedro@example.com\n- https://www.pedroduartek.com/projects/ai-chat-api.\nSince June 2020. He likes CI/CD.',
      }),
    )
    renderWidget()
    await ask('How can I contact him?')

    expect(await screen.findByText(/He works in C#\/\.NET\./)).toBeVisible()
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual([
      'https://www.linkedin.com/in/pedroduartek/',
      'https://github.com/pedroduartek',
      'mailto:pedro@example.com',
      '/projects/ai-chat-api',
    ])
    expect(screen.getByText('LinkedIn:').tagName).toBe('STRONG')
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByText('Since June 2020. He likes CI/CD.')).toBeVisible()
  })

  it('shows the answer while it is written, then the checked one', async () => {
    const encoder = new TextEncoder()
    let stream!: ReadableStreamDefaultController<Uint8Array>
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        stream = controller
      },
    })
    vi.mocked(postJson).mockResolvedValue(new Response(body))
    renderWidget()
    await ask('Who is Pedro?')

    stream.enqueue(encoder.encode('data: {"token":"Pedro is"}\n\ndata: {"tok'))
    expect(await screen.findByText('Pedro is')).toBeVisible()
    stream.enqueue(
      encoder.encode('en":" an"}\n\ndata: {"done":true,"answer":"Final."}\n\n'),
    )
    expect(await screen.findByText('Final.')).toBeVisible()
    expect(screen.queryByText(/Pedro is/)).not.toBeInTheDocument()
  })

  it('sends the conversation, keeps it on reload and can start over', async () => {
    vi.mocked(postJson)
      .mockResolvedValueOnce(reply({ done: true, answer: 'At Enhesa.' }))
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(reply({ done: true, answer: 'At VORTAL.' }))
    vi.mocked(readApiError).mockResolvedValue('Not now.')
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const { unmount } = renderWidget()
    await ask('Where does he work?')
    await screen.findByText('At Enhesa.')
    await ask('Hm?')
    await screen.findByText('Not now.')

    unmount()
    renderWidget()
    const user = await ask('And before that?')
    await screen.findByText('At VORTAL.')
    expect(vi.mocked(postJson).mock.calls[2][1]).toEqual({
      message: 'And before that?',
      history: [
        { role: 'user', content: 'Where does he work?' },
        { role: 'assistant', content: 'At Enhesa.' },
        { role: 'user', content: 'Hm?' },
      ],
    })

    await user.click(screen.getByRole('button', { name: /new chat/i }))
    expect(screen.queryByText('At VORTAL.')).not.toBeInTheDocument()
  })

  it('asks a suggested question and closes with Escape', async () => {
    vi.mocked(postJson).mockResolvedValue(
      reply({ done: true, answer: 'Seven projects.' }),
    )
    const user = userEvent.setup()
    renderWidget()
    await user.click(screen.getByRole('button', { name: /open chat/i }))
    await user.click(
      screen.getByRole('button', { name: /which projects has he built/i }),
    )
    await screen.findByText('Seven projects.')

    await user.click(screen.getByPlaceholderText(/type a message/i))
    await user.keyboard('{Escape}')
    await waitFor(() =>
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
    )
    expect(screen.getByRole('button', { name: /open chat/i })).toHaveFocus()
  })

  it('keeps the focus on the button when closed right after opening', async () => {
    renderWidget()
    fireEvent.click(screen.getByRole('button', { name: /open chat/i }))
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    await new Promise((resolve) => setTimeout(resolve, 100))
    expect(screen.getByRole('button', { name: /open chat/i })).toHaveFocus()
  })

  it('shows parsed API errors when the backend rejects the request', async () => {
    vi.mocked(postJson).mockResolvedValue(new Response(null, { status: 429 }))
    vi.mocked(readApiError).mockResolvedValue('The chat is busy right now.')
    vi.spyOn(console, 'error').mockImplementation(() => {})
    renderWidget()
    await ask('Say hello')

    expect(
      await screen.findByText('The chat is busy right now.'),
    ).toBeInTheDocument()
  })
})
